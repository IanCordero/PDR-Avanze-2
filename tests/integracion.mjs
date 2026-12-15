import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, doc, setDoc, getDoc, onSnapshot, setLogLevel } from 'firebase/firestore';
import { autenticar } from '../src/cuentas.js';
import { responderNooby } from '../src/noobyRespuestas.js';

const projectId = 'demo-interact2hack';
setLogLevel('silent');
function cliente(id) {
  const app = initializeApp({ projectId, apiKey: 'demo' }, id);
  const auth = getAuth(app);
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  return { app, auth, db };
}
const a = cliente('admin'), p = cliente('participante');
const cuenta = { correo: 'admin@example.org', clave: 'solo-emulador' };
const perfil = { ...cuenta, correo: 'p@example.org', nombre: 'Prueba', telefono: '0999999999' };
async function publicar(ruta, datos, campo) {
  const recibido = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error(ruta)), 8000);
    const off = onSnapshot(doc(p.db, ruta), snap => {
      if (snap.exists() && snap.data()[campo] === datos[campo]) {
        clearTimeout(timer);
        off();
        resolve(snap.data());
      }
    }, reject);
  });
  await setDoc(doc(a.db, ruta), datos);
  return recibido;
}
try {
  const { user } = await createUserWithEmailAndPassword(a.auth, cuenta.correo, cuenta.clave);
  const r = await fetch('http://127.0.0.1:8080/v1/projects/'+projectId+'/databases/(default)/documents/admins/'+user.uid,
    { method:'PATCH', headers: { Authorization:'Bearer owner', 'Content-Type':'application/json' },
      body: JSON.stringify({ fields: { activo: { booleanValue: true } } }) });
  assert.ok(r.ok, await r.text());
  await signOut(a.auth);
  assert.equal((await autenticar(a.auth,a.db,cuenta,'admin')).rol,'admin');
  const sesion = await autenticar(p.auth,p.db,perfil,'registro');
  await signOut(p.auth);
  await assert.rejects(autenticar(p.auth,p.db,{...perfil,clave:'incorrecta'},'login'));
  await assert.rejects(autenticar(p.auth,p.db,perfil,'admin'));
  assert.deepEqual(await autenticar(p.auth,p.db,perfil,'login'),sesion);
  assert.equal((await getDoc(doc(p.db,'registros',sesion.uid))).data().clave,undefined);
  for (const ruta of ['agenda/a','avisos/a','retos/a','config/estado','admins/'+sesion.uid])
    await assert.rejects(setDoc(doc(p.db,ruta),{activo:true}),{code:'permission-denied'});
  for (const ruta of ['registros/'+sesion.uid,'retosPrivados/a']) {
    await assert.rejects(getDoc(doc(ruta.startsWith('registros') ? a.db : p.db,ruta)),{code:'permission-denied'});
  }
  console.log('OK cuentas, sesión, privacidad y roles');
  const actividad = await publicar('agenda/a',{titulo:'Taller',hora:'12:00',fecha:'2027-02-19'},'titulo');
  const estado = await publicar('config/estado',{ahoraId:'a'},'ahoraId');
  assert.match(responderNooby('ahora',{agenda:[{id:'a',...actividad}],...estado}),/Taller/);
  const aviso = await publicar('avisos/a',{urgente:true,titulo:'Cambio',mensaje:'Salón Azul'},'titulo');
  assert.match(responderNooby('avisos urgentes',{avisos:[aviso]}),/Salón Azul/);
  const reto = {titulo:'Juego',categoria:'Videojuegos',orden:0};
  await setDoc(doc(a.db,'retosPrivados/a'),{detalle:'Secreto'});
  for (const revelado of [false,true,false]) {
    const datos = await publicar('retos/a',{...reto,revelado,detalle:revelado?'Secreto':''},'revelado');
    assert.equal(responderNooby('retos',{retos:[datos]}).includes('Secreto'),revelado);
  }
  await assert.rejects(setDoc(doc(a.db,'retos/a'),{...reto,revelado:false,detalle:'Secreto'}),{code:'permission-denied'});
  await assert.rejects(setDoc(doc(a.db,'retos/a'),{...reto,revelado:true,detalle:'  '}),{code:'permission-denied'});
  console.log('OK sincronización, actividad actual, avisos, retos y Nooby');
} finally {
  await Promise.all([deleteApp(a.app),deleteApp(p.app)]);
}
