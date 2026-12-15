import React, { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { signOut } from 'firebase/auth';
import {
  addDoc, collection, doc, runTransaction, increment, onSnapshot, orderBy, query, serverTimestamp, setDoc, writeBatch,
} from 'firebase/firestore';
import { auth, configurado, db, demo } from './firebase';

import { autenticar } from './cuentas';

// Coordenadas del plano original facilitado por el usuario (1365 × 896).
export const lugares = [
  { id: 'casa', numero: 1, nombre: 'Casa Blanca', punto: 11, px: 544, py: 95 },
  { id: 'azul', numero: 2, nombre: 'Salón Azul', punto: 22, px: 364, py: 114 },
  { id: 'patio', numero: 3, nombre: 'Patio interno del Da Vinci', punto: 27, px: 247, py: 75 },
  { id: 'calderon', numero: 4, nombre: 'Teatro Calderón de la Barca', punto: 19, px: 156, py: 239 },
  { id: 'shakespeare', numero: 5, nombre: 'Teatro Shakespeare', punto: 36, px: 1093, py: 240 },
].map(l => ({ ...l, x: `${l.px / 1365 * 100}%`, y: `${l.py / 896 * 100}%` }));

export const lugarPorId = (id) => lugares.find((lugar) => lugar.id === id) ?? null;

export const marcas = [
  { id: 'ntt', nombre: 'NTT DATA', detalle: 'Empresa de consultoría y servicios tecnológicos. Marca presentadora de Interact2Hack 2027.', web: 'https://www.nttdata.com/' },
  { id: 'supabase', nombre: 'Supabase', detalle: 'Plataforma de desarrollo con base de datos PostgreSQL, autenticación y servicios en tiempo real. Marca presentadora de Interact2Hack 2027.', web: 'https://supabase.com/' },
];
export const mentores = [];
export const estadoInicial = {
  sesion: null, marcas, mentores,
  agenda: [
    { id: 'dia19', fecha: '2027-02-19', hora: '', titulo: 'Apertura, retos y formación de equipos', lugar: 'Por confirmar', lugarId: null },
    { id: 'dia20', fecha: '2027-02-20', hora: '', titulo: 'Desarrollo, mentorías, master talks y noche de código', lugar: 'Por confirmar', lugarId: null },
    { id: 'dia21', fecha: '2027-02-21', hora: '', titulo: 'Entrega, pitch final y premiación', lugar: 'Por confirmar', lugarId: null },
  ],
  ahoraId: null,
  retos: [
    { id: 'juegos', categoria: 'Videojuegos', titulo: 'Juego funcional', resumen: 'Crea una experiencia jugable en tres días.', detalle: '', revelado: false },
    { id: 'diseno', categoria: 'Diseño UX-UI', titulo: 'Experiencia digital', resumen: 'Investiga, prototipa y valida con usuarios.', detalle: '', revelado: false },
    { id: 'dev', categoria: 'Desarrollo', titulo: 'Prototipo funcional', resumen: 'Desarrolla una solución web o móvil.', detalle: '', revelado: false },
    { id: 'marketing', categoria: 'Marketing', titulo: 'Estrategia y campaña', resumen: 'Planifica el lanzamiento de un producto digital.', detalle: '', revelado: false },
  ],
  avisos: [], vistas: {},
};

const horaActual = () => [new Date().getHours(), new Date().getMinutes()].map((n) => String(n).padStart(2, '0')).join(':');

// Con Firebase configurado, las listas arrancan vacías y se llenan en tiempo real desde el servidor.
const inicial = configurado
  ? { ...estadoInicial, marcas: [], mentores: [], agenda: [], avisos: [], retos: [], ahoraId: null, cargando: true, errorRed: false, errorEscritura: false }
  : { ...estadoInicial, cargando: false, errorRed: false, errorEscritura: false };

export function validarRegistro({ nombre, telefono, correo }) {
  const errores = {};
  if (nombre.trim().length > 120) errores.nombre = "Máximo 120 caracteres.";
  if (!nombre.trim()) errores.nombre = 'Falta tu nombre. Escribe cómo te llamas.';
  if (telefono.trim().length > 30 || !/^\+?[0-9 ()-]+$/.test(telefono.trim()) || !/^\d{7,15}$/.test(telefono.replace(/\D/g, ''))) {
    errores.telefono = 'El teléfono no es válido. Escribe entre 7 y 15 dígitos.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
    errores.correo = 'El correo no es válido. Usa un formato como nombre@ejemplo.com.';
  }
  return errores;
}

export function esHoraValida(hora) {
  return /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(hora);
}

export function horarioOrdenado(agenda) {
  return [...agenda].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || '') || (a.hora || '').localeCompare(b.hora || ''));
}

export function reducirDatos(estado, accion) {
  if (accion.tipo === 'sesion') return { ...estado, sesion: accion.sesion };
  if (accion.tipo === 'vista') {
    return { ...estado, vistas: { ...estado.vistas, [accion.id]: (estado.vistas[accion.id] ?? 0) + 1 } };
  }
  if (accion.tipo === 'sincronizar') return { ...estado, ...accion.datos };
  if (estado.sesion?.rol !== 'admin') return estado;

  // Cambios en memoria solo para la demostración local.
  switch (accion.tipo) {
    case 'publicar':
      return { ...estado, avisos: [accion.aviso, ...estado.avisos] };
    case 'agregarActividad':
      return { ...estado, agenda: [...estado.agenda, accion.actividad] };
    case 'borrarActividad':
      return {
        ...estado,
        agenda: estado.agenda.filter(({ id }) => id !== accion.id),
        ahoraId: estado.ahoraId === accion.id ? null : estado.ahoraId,
      };
    case 'marcarAhora':
      return { ...estado, ahoraId: accion.id };
    case 'agregarReto':
      return { ...estado, retos: [...estado.retos, accion.reto] };
    case 'editarDetalle':
      return { ...estado, retos: estado.retos.map(r => r.id === accion.id ? { ...r, detalle: accion.detalle } : r) };
    case 'cambiarReto':
      return {
        ...estado,
        retos: estado.retos.map((reto) => reto.id === accion.id ? { ...reto, revelado: accion.revelado } : reto),
      };
    default:
      return estado;
  }
}

const ContextoDatos = createContext(null);

export function DatosProvider({ children }) {
  const [estado, enviar] = useReducer(reducirDatos, inicial);
  const siguienteId = useRef(0);

  function crearId() {
    siguienteId.current += 1;
    return `local-${siguienteId.current}`;
  }

  const uid = estado.sesion?.uid;
  useEffect(() => {
    if (!uid) return;
    const fuentes = {
      agenda: collection(db, 'agenda'),
      avisos: query(collection(db, 'avisos'), orderBy('creado', 'desc')),
      retos: query(collection(db, 'retos'), orderBy('orden')),
      marcas: collection(db, 'marcas'),
      mentores: collection(db, 'mentores'),
      ahoraId: doc(db, 'config', 'estado'),
    };
    const pendientes = new Set(Object.keys(fuentes));
    const fallos = new Set();
    let activo = true;
    function actualizar(clave, snap) {
      if (!activo) return;
      pendientes.delete(clave);
      if (!snap || snap.metadata.fromCache) fallos.add(clave);
      else fallos.delete(clave);
      const valor = clave === 'ahoraId' ? snap?.data()?.ahoraId ?? null
        : snap?.docs.map(d => ({ ...d.data(), id: d.id })) ?? [];
      enviar({ tipo: 'sincronizar', datos: {
        [clave]: valor, cargando: pendientes.size > 0, errorRed: fallos.size > 0,
      } });
    }
    const quitar = Object.entries(fuentes).map(([clave, ref]) =>
      onSnapshot(ref, { includeMetadataChanges: true }, s => actualizar(clave, s), () => actualizar(clave)));
    return () => { activo = false; quitar.forEach(fn => fn()); };
  }, [uid]);

  function escribir(promesa) {
    enviar({ tipo: 'sincronizar', datos: { errorEscritura: false } });
    return promesa.then(() => true).catch(() => { enviar({ tipo: 'sincronizar', datos: { errorEscritura: true } }); return false; });
  }

  async function ingresar(datos, modo) {
    if (demo) {
      enviar({ tipo: 'sesion', sesion: modo === 'admin'
        ? { rol: 'admin', nombre: 'Demo', correo: 'demo@example.org' }
        : { rol: 'publico', nombre: datos.nombre, telefono: datos.telefono, correo: datos.correo } });
      return;
    }
    if (!configurado) throw Error('config');
    const sesion = await autenticar(auth, db, datos, modo);
    enviar({ tipo: 'sesion', sesion });
  }

  const [privados, setPrivados] = React.useState({});
  useEffect(() => {
    if (!configurado || estado.sesion?.rol !== 'admin') { setPrivados({}); return undefined; }
    const revocar = () => {
      setPrivados({});
      enviar({ tipo: 'sincronizar', datos: inicial });
      signOut(auth).catch(() => {});
    };
    const rol = onSnapshot(doc(db, 'admins', uid), d => {
      if (!d.metadata.fromCache && !d.data()?.activo) revocar();
    }, revocar);
    const datos = onSnapshot(collection(db, 'retosPrivados'), snap =>
      setPrivados(Object.fromEntries(snap.docs.map(d => [d.id, d.data().detalle]))), revocar);
    return () => { rol(); datos(); };
  }, [uid, estado.sesion?.rol]);
  const acciones = {
    ingresar,
    salir: async () => {
      if (configurado) await signOut(auth);
      setPrivados({});
      enviar(configurado ? { tipo: 'sincronizar', datos: inicial } : { tipo: 'sesion', sesion: null });
    },
    publicar: (aviso) => {
      if (!configurado) {
        enviar({ tipo: 'publicar', aviso: { ...aviso, lugarId: aviso.lugarId || null, hora: horaActual(), id: crearId() } });
        return;
      }
      return escribir(addDoc(collection(db, 'avisos'), {
        titulo: aviso.titulo, mensaje: aviso.mensaje, urgente: !!aviso.urgente,
        lugarId: aviso.lugarId || null, hora: horaActual(), creado: serverTimestamp(),
      }));
    },
    agregarActividad: (actividad) => {
      if (!configurado) return enviar({ tipo: 'agregarActividad', actividad: { ...actividad, id: crearId() } });
      const { fecha, hora, titulo, lugar, lugarId } = actividad;
      return escribir(addDoc(collection(db, 'agenda'), { fecha, hora, titulo, lugar, lugarId }));
    },
    borrarActividad: (id) => {
      if (!configurado) return enviar({ tipo: 'borrarActividad', id });
      return escribir(runTransaction(db, async tx => {
        const ref = doc(db, 'config', 'estado');
        if ((await tx.get(ref)).data()?.ahoraId === id) tx.set(ref, { ahoraId: null }, { merge: true });
        tx.delete(doc(db, 'agenda', id));
      }));
    },
    marcarAhora: (id) => {
      if (!configurado) return enviar({ tipo: 'marcarAhora', id });
      return escribir(setDoc(doc(db, 'config', 'estado'), { ahoraId: id }, { merge: true }));
    },
    agregarReto: (reto) => {
      if (!configurado) return enviar({ tipo: 'agregarReto', reto: { ...reto, id: crearId(), revelado: false } });
      const { categoria, titulo, detalle } = reto;
      const ref = doc(collection(db, 'retos'));
      const lote = writeBatch(db);
      lote.set(ref, { categoria, titulo, revelado: false, orden: Date.now() });
      lote.set(doc(db, 'retosPrivados', ref.id), { detalle });
      return escribir(lote.commit());
    },
    cambiarReto: async (id, revelado) => {
      if (!configurado) { if (revelado && !estado.retos.find(r => r.id === id)?.detalle?.trim()) return false; return enviar({ tipo: 'cambiarReto', id, revelado }); }
      return escribir(runTransaction(db, async tx => {
        const detalle = revelado ? (await tx.get(doc(db, 'retosPrivados', id))).data()?.detalle : '';
        if (revelado && !detalle?.trim()) throw Error('Falta el detalle');
        tx.update(doc(db, 'retos', id), { revelado, detalle });
      }));
    },
    guardarDetalle: async (id, detalle) => {
      if (!detalle.trim() || estado.sesion?.rol !== 'admin') return false;
      if (!configurado) { enviar({ tipo: 'editarDetalle', id, detalle }); return true; }
      return escribir(runTransaction(db, async tx => {
        const ref = doc(db, 'retos', id);
        const reto = (await tx.get(ref)).data();
        if (reto.revelado) tx.update(ref, { detalle });
        tx.set(doc(db, 'retosPrivados', id), { detalle });
      }));
    },
    registrarVista: (id) => {
      if (!configurado) return enviar({ tipo: 'vista', id });
      return setDoc(doc(db, 'vistas', id), { total: increment(1) }, { merge: true }).catch(() => {});
    },
    cargarEjemplo: () => escribir(runTransaction(db, async tx => {
      const ref = doc(db, 'config', 'estado');
      if ((await tx.get(ref)).data()?.inicializado) throw Error('Ya inicializado');
      for (const { id, ...marca } of marcas) tx.set(doc(db, 'marcas', id), marca, { merge: true });
      for (const { id, ...actividad } of estadoInicial.agenda) tx.set(doc(db, 'agenda', id), actividad);
      estadoInicial.retos.forEach(({ id, detalle, ...reto }, orden) =>
        tx.set(doc(db, 'retos', id), { ...reto, orden }));
      tx.set(ref, { inicializado: true, ahoraId: null });
    })),
  };

  return <ContextoDatos.Provider value={{ ...estado, ...acciones, retosPublicos: estado.retos, retos: estado.sesion?.rol === 'admin' ? estado.retos.map(r => ({ ...r, detalle: privados[r.id] ?? r.detalle })) : estado.retos }}>{children}</ContextoDatos.Provider>;
}

export function useDatos() {
  return useContext(ContextoDatos);
}
