import React, { createContext, useContext, useReducer, useRef } from 'react';

// Credenciales de demostración. Reemplazar este acceso con Firebase Auth y
// permisos de escritura verificados por el servidor antes de publicar.
const adminDemo = { correo: 'admin@interact2hack.com', clave: 'i2h-2027' };

export const lugares = [
  { id: 'casa', numero: 1, nombre: 'Casa Blanca', x: '19%', y: '19%' },
  { id: 'azul', numero: 2, nombre: 'Salón Azul', x: '72%', y: '24%' },
  { id: 'patio', numero: 3, nombre: 'Patio interno del Davinci', x: '46%', y: '48%' },
  { id: 'calderon', numero: 4, nombre: 'Calderón de la Barca', x: '19%', y: '76%' },
  { id: 'shakespeare', numero: 5, nombre: 'Shakespeare', x: '75%', y: '76%' },
];

export const marcas = [
  { id: 'ntt', nombre: 'NTT Data', detalle: 'Compañía de servicios de tecnología y consultoría.' },
  { id: 'cursor', nombre: 'Cursor', detalle: 'Editor de código con herramientas de asistencia mediante inteligencia artificial.' },
  { id: 'super', nombre: 'Super', detalle: 'Auspiciante de Interact2Hack 2027.' },
];

export const mentores = [
  { id: 'mentor-ux', nombre: 'Mentoría de diseño', especialidad: 'Prototipado y experiencia de usuario', zona: 'Casa Blanca' },
  { id: 'mentor-dev', nombre: 'Mentoría de desarrollo', especialidad: 'Desarrollo y pruebas', zona: 'Salón Azul' },
];

export const estadoInicial = {
  sesion: null,
  agenda: [
    { id: 'apertura', hora: '09:00', titulo: 'Apertura del hackatón', lugar: 'Salón Azul' },
    { id: 'retos', hora: '09:30', titulo: 'Presentación de los retos', lugar: 'Salón Azul' },
    { id: 'mentoria', hora: '11:00', titulo: 'Mentorías de equipo', lugar: 'Casa Blanca' },
    { id: 'pausa', hora: '12:30', titulo: 'Pausa de almuerzo', lugar: 'Patio interno del Davinci' },
  ],
  ahoraId: 'retos',
  retos: [
    { id: 'juegos', categoria: 'Videojuegos', titulo: 'Experiencias jugables', detalle: 'Diseña y prueba una mecánica de juego original.', revelado: false },
    { id: 'diseno', categoria: 'Diseño', titulo: 'Diseño de experiencias', detalle: 'Prototipa una experiencia para un problema cotidiano.', revelado: false },
    { id: 'dev', categoria: 'Desarrollo', titulo: 'Soluciones digitales', detalle: 'Construye un prototipo funcional y explica cómo se usa.', revelado: false },
  ],
  avisos: [
    { id: 'bienvenida', titulo: 'Bienvenido a Interact2Hack', mensaje: 'Consulta la agenda para ver qué sigue y ubica cada sala en el mapa.', urgente: false, hora: '09:00' },
    { id: 'apertura-aviso', titulo: 'Presentación en el Salón Azul', mensaje: 'Ve al Salón Azul para la presentación de los retos.', urgente: true, hora: '09:20' },
  ],
  vistas: {},
};

export function validarRegistro({ nombre, telefono, correo }) {
  const errores = {};
  if (!nombre.trim()) errores.nombre = 'Falta tu nombre. Escribe cómo te llamas.';
  if (!/^\+?[0-9 ()-]+$/.test(telefono.trim()) || !/^\d{7,15}$/.test(telefono.replace(/\D/g, ''))) {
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
  return [...agenda].sort((a, b) => a.hora.localeCompare(b.hora));
}

export function reducirDatos(estado, accion) {
  if (accion.tipo === 'sesion') return { ...estado, sesion: accion.sesion };
  if (accion.tipo === 'vista') {
    return { ...estado, vistas: { ...estado.vistas, [accion.id]: (estado.vistas[accion.id] ?? 0) + 1 } };
  }
  if (estado.sesion?.rol !== 'admin') return estado;

  // Con Firebase, las listas se obtendrán mediante suscripciones y las
  // mutaciones administrativas requerirán autorización en el backend.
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
  const [estado, enviar] = useReducer(reducirDatos, estadoInicial);
  const siguienteId = useRef(0);

  function crearId() {
    siguienteId.current += 1;
    return `local-${siguienteId.current}`;
  }

  function ingresar({ nombre, telefono, correo }) {
    enviar({
      tipo: 'sesion',
      sesion: { rol: 'publico', nombre: nombre.trim(), telefono: telefono.trim(), correo: correo.trim() },
    });
  }

  function ingresarAdmin(correo, clave) {
    if (correo.trim().toLowerCase() !== adminDemo.correo || clave !== adminDemo.clave) return false;
    enviar({ tipo: 'sesion', sesion: { rol: 'admin', nombre: 'Administración', correo: adminDemo.correo } });
    return true;
  }

  function publicar(aviso) {
    const ahora = new Date();
    const hora = [ahora.getHours(), ahora.getMinutes()].map((n) => String(n).padStart(2, '0')).join(':');
    enviar({ tipo: 'publicar', aviso: { ...aviso, hora, id: crearId() } });
  }

  const acciones = {
    ingresar,
    ingresarAdmin,
    salir: () => enviar({ tipo: 'sesion', sesion: null }),
    publicar,
    agregarActividad: (actividad) => enviar({ tipo: 'agregarActividad', actividad: { ...actividad, id: crearId() } }),
    borrarActividad: (id) => enviar({ tipo: 'borrarActividad', id }),
    marcarAhora: (id) => enviar({ tipo: 'marcarAhora', id }),
    agregarReto: (reto) => enviar({ tipo: 'agregarReto', reto: { ...reto, id: crearId(), revelado: false } }),
    cambiarReto: (id, revelado) => enviar({ tipo: 'cambiarReto', id, revelado }),
    registrarVista: (id) => enviar({ tipo: 'vista', id }),
  };

  return <ContextoDatos.Provider value={{ ...estado, ...acciones }}>{children}</ContextoDatos.Provider>;
}

export function useDatos() {
  return useContext(ContextoDatos);
}
