const normalizar = (s = '') => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const fecha = (s) => s ? s.split('-').reverse().join('/') : 'Fecha por confirmar';
const actividad = (a) => `${fecha(a.fecha)} · ${a.hora || 'Horario por confirmar'} — ${a.titulo} · ${a.lugar || 'Lugar por confirmar'}`;
const lista = (items, formato, vacio) => items.length ? items.map(formato).join('\n\n') : vacio;

export function responderNooby(pregunta, datos) {
  const q = normalizar(pregunta);
  const { agenda = [], retos = [], avisos = [], lugares = [], marcas = [], mentores = [], ahoraId, cargando, errorRed } = datos;
  const orden = [...agenda].sort((a,b) => `${a.fecha || ''} ${a.hora || ''}`.localeCompare(`${b.fecha || ''} ${b.hora || ''}`));
  const actual = orden.find(a => a.id === ahoraId);
  const coincidencias = lugares.filter(l => q.includes(normalizar(l.nombre)) || (l.id === 'azul' && /salon azul/.test(q)) || (l.id === 'patio' && /da vinci|davinci|patio/.test(q)) || (l.id === 'calderon' && /calderon/.test(q)) || (l.id === 'shakespeare' && /shakespeare/.test(q)));
  let respuesta;
  if (/aviso|anuncio|alerta|urgente|noticia|novedad/.test(q)) {
    const filtrados = avisos.filter(a => (!/urgente/.test(q) || a.urgente) && (!coincidencias.length || coincidencias.some(l => l.id === a.lugarId)));
    respuesta = lista(filtrados, a => `${a.urgente ? '¡URGENTE! ' : ''}${a.titulo}\n${a.mensaje}${a.lugarId ? '\nLugar: ' + (lugares.find(l => l.id === a.lugarId)?.nombre || 'Por confirmar') : ''}`, 'No hay avisos publicados que coincidan con tu consulta.');
  } else if (/reto|desafio|videojuego|marketing|diseno|desarrollo/.test(q) && !/agenda|horario|cuando|donde|ubicacion/.test(q)) {
    const especificos = retos.filter(r => q.includes(normalizar(r.categoria)) || (normalizar(r.categoria).includes('diseno') && /diseno|ux|ui/.test(q)));
    respuesta = lista(especificos.length ? especificos : retos, r => `${r.categoria} — ${r.titulo}${r.revelado === true && r.detalle ? '\n' + r.detalle : '\nLas instrucciones todavía no se han publicado.'}`, 'Todavía no hay retos publicados.');
  } else if (/mentor/.test(q) && !/agenda|horario|cuando/.test(q)) {
    respuesta = lista(mentores, m => `${m.nombre}${m.especialidad ? ' — ' + m.especialidad : ''}${m.detalle ? '\n' + m.detalle : ''}${m.zona ? '\n' + m.zona : ''}`, 'Los perfiles de mentoría aún no se han anunciado.');
  } else if (/aliado|auspic|patrocin|sponsor|ntt|supabase/.test(q)) {
    const especificos = marcas.filter(m => q.includes(normalizar(m.nombre)) || (m.id === 'ntt' && /ntt/.test(q)));
    respuesta = lista(especificos.length ? especificos : marcas, m => `${m.nombre} — ${m.detalle || ''}${m.web ? '\n' + m.web : ''}`, 'Aún no hay aliados publicados.');
  } else if (coincidencias.length) {
    respuesta = coincidencias.map(l => `${l.nombre} — punto ${l.numero} del mapa.\n${lista(orden.filter(a => a.lugarId === l.id), actividad, 'No hay actividades asignadas a este espacio por ahora.')}`).join('\n\n');
  } else if (/mapa|ubicacion|donde|lugar|espacio|sala/.test(q) && !/agenda|horario|reto|premiacion/.test(q)) {
    respuesta = 'Puedes consultar estos espacios en la pestaña Mapa:\n\n' + lista(lugares, l => `${l.numero}. ${l.nombre}`, 'No hay espacios disponibles.');
  } else if (/ahora|en curso|siguiente|proxima|que sigue/.test(q)) {
    const siguiente = actual ? orden[orden.indexOf(actual)+1] : null;
    respuesta = /siguiente|proxima|que sigue/.test(q) ? (siguiente ? actividad(siguiente) : 'No hay una próxima actividad identificada. Consulta la agenda publicada.') : (actual ? actividad(actual) : 'La organización no ha marcado ninguna actividad en curso.');
  } else if (/agenda|horario|cuando|fecha|dia|viernes|sabado|domingo|apertura|premiacion|entrega|pitch|master talk|evento/.test(q)) {
    const dia = /\b19\b|viernes/.test(q) ? '19' : /\b20\b|sabado/.test(q) ? '20' : /\b21\b|domingo/.test(q) ? '21' : null;
    let filtrados = dia ? orden.filter(a => a.fecha?.endsWith('-'+dia)) : orden;
    const temas = ['apertura','premiacion','entrega','pitch','mentor','reto','master talk'];
    const tema = temas.find(t => q.includes(t));
    if (tema) filtrados = filtrados.filter(a => normalizar(a.titulo).includes(tema));
    respuesta = lista(filtrados, actividad, 'Todavía no hay actividades publicadas que coincidan con tu consulta.');
  } else if (/^(hola|buenas|hey|gracias|ayuda|que puedes hacer)( |$)/.test(q)) {
    return '¡Hola! Soy Nooby. Pregúntame por la agenda, los retos, los espacios del mapa, los avisos, los aliados o los mentores.';
  } else {
    return 'No tengo esa información en los datos del evento. Prueba preguntándome por un horario, un reto, un espacio, un aviso o un aliado. Si necesitas otra información, consulta a la organización.';
  }
  return (cargando ? 'Los datos todavía se están cargando.\n\n' : errorRed ? 'No puedo confirmar que estos datos estén actualizados.\n\n' : '') + respuesta;
}
