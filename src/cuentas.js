import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDocFromServer, serverTimestamp, setDoc } from 'firebase/firestore';

export async function autenticar(auth, db, datos, modo) {
  const { correo, clave, nombre, telefono } = datos;
  try {
    const email = correo.trim().toLowerCase();
    const crear = modo === 'registro';
    let cuenta;
    try {
      cuenta = await (crear ? createUserWithEmailAndPassword : signInWithEmailAndPassword)(auth, email, clave);
    } catch (error) {
      // Permite completar un perfil si se interrumpió el alta después de crear la cuenta.
      if (!crear || error.code !== 'auth/email-already-in-use') throw error;
      cuenta = await signInWithEmailAndPassword(auth, email, clave);
    }
    const { uid } = cuenta.user;
    const admin = await getDocFromServer(doc(db, 'admins', uid));
    if (admin.data()?.activo === true) {
      if (modo !== 'admin') throw Error('acceso');
      return { uid, rol: 'admin', nombre: 'Administración', correo: email };
    }
    if (modo === 'admin') throw Error('acceso');
    const ref = doc(db, 'registros', uid);
    let perfil = (await getDocFromServer(ref)).data();
    if (!perfil) {
      if (!crear) throw Error('perfil');
      perfil = { nombre: nombre.trim(), telefono: telefono.trim(), correo: cuenta.user.email };
      await setDoc(ref, { ...perfil, creado: serverTimestamp() });
    }
    return { uid, rol: 'publico', nombre: perfil.nombre, telefono: perfil.telefono, correo: perfil.correo };
  } catch (error) {
    await signOut(auth).catch(() => {});
    throw error;
  }
}
