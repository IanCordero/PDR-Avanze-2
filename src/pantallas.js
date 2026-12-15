import React, { createContext, useContext, useState } from 'react';
import { Image, Linking, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import {
  Boton, CampoTexto, EstadoPantalla, LogoGrande, LogoUsfq, MensajeEstado, Nooby, PuntoMapa,
  TarjetaActividad, TarjetaAliado, TarjetaAnuncio, TarjetaReto, Texto,
} from './componentes';
import { configurado, demo } from './firebase';
import { esHoraValida, horarioOrdenado, lugarPorId, lugares, useDatos, validarRegistro } from './datos';

const mapaCampus = require('../assets/mapa-campus.jpg');

// El encabezado (logo y perfil) va dentro del desplazamiento: se esconde al bajar y reaparece al subir.
export const ContextoEncabezado = createContext(null);
import { borde, colores, espacio, medidas, toque } from './tema';

export function Pantalla({ titulo, children }) {
  const encabezado = useContext(ContextoEncabezado);
  return (
    <ScrollView
      style={s.scroll}
      contentContainerStyle={s.contenido}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
    >
      {encabezado}
      <Texto tipo="titulo" accessibilityRole="header">{titulo}</Texto>
      {children}
    </ScrollView>
  );
}

export function Splash() {
  return (
    <View style={s.splash}>
      <LogoGrande ancho={medidas.logoSplash} />
      <Nooby pose="hola" tamano={medidas.noobyGrande} />
      <LogoUsfq ancho={96} />
    </View>
  );
}

function Privacidad({ volver }) {
  return (
    <Pantalla titulo="Privacidad">
      {configurado ? (
        <>
          <Texto>Tu nombre, teléfono y correo se guardan en el servidor del evento para saber cuántas personas usan la app. No se muestran a otros usuarios.</Texto>
          <Texto>Las aperturas de las fichas de auspiciantes se cuentan de forma agregada para los informes de visibilidad.</Texto>
          <Texto>La app no solicita ni rastrea tu ubicación.</Texto>
        </>
      ) : (
        <>
          <Texto>Tu nombre, teléfono y correo se usan para mostrar tu perfil en esta prueba. Se mantienen en la memoria de este dispositivo mientras la app está abierta.</Texto>
          <Texto>Al cerrar sesión se borra tu perfil. Las aperturas de fichas se cuentan de forma agregada en memoria y se reinician al reiniciar la app.</Texto>
          <Texto>Esta prueba no solicita tu ubicación ni envía estos datos a un servidor.</Texto>
        </>
      )}
      <Boton texto="Volver al registro" variante="secundario" alPresionar={volver} />
    </Pantalla>
  );
}

export function Registro() {
  const { ingresar } = useDatos();
  const [crear, setCrear] = useState(demo);
  const [modoAdmin, setModoAdmin] = useState(false);
  const [privacidad, setPrivacidad] = useState(false);
  const [registro, setRegistro] = useState({ nombre: '', telefono: '', correo: '', clave: '' });
  const [acceso, setAcceso] = useState({ correo: '', clave: '' });
  const [errores, setErrores] = useState({});
  const [errorAcceso, setErrorAcceso] = useState('');
  const [entrando, setEntrando] = useState(false);
  const { nombre, telefono, correo } = registro;

  function cambiarCampo(campo, valor) {
    setRegistro((anterior) => ({ ...anterior, [campo]: valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
  }

  function cambiarAcceso(campo, valor) {
    setAcceso((anterior) => ({ ...anterior, [campo]: valor }));
    setErrorAcceso('');
  }

  async function entrar() {
    if (entrando) return;
    setErrorAcceso('');
    const datos = modoAdmin ? acceso : registro;
    if (crear && !modoAdmin) {
      const pendientes = validarRegistro(datos);
      if (!demo && datos.clave.length < 6) pendientes.clave = 'Usa por lo menos 6 caracteres.';
      setErrores(pendientes);
      if (Object.keys(pendientes).length) return;
    }
    setEntrando(true);
    try {
      await ingresar(datos, modoAdmin ? 'admin' : crear ? 'registro' : 'login');
    } catch (error) {
      setErrorAcceso(error.message === 'perfil' ? 'Completa tu registro con el mismo correo y contraseña.'
        : error.code === 'auth/weak-password' ? 'Elige una contraseña más segura.'
        : 'No se pudo acceder. Revisa la conexión, tus credenciales y el tipo de acceso e intenta de nuevo.');
    } finally {
      setEntrando(false);
    }
  }

  function cambiarModo() {
    if (entrando) return;
    setModoAdmin(!modoAdmin);
    cambiarCampo('clave', '');
    setAcceso({ correo: '', clave: '' });
    setErrorAcceso('');
    setErrores({});
  }

  if (!configurado && !demo) return <Pantalla titulo="Interact2Hack">
    <LogoGrande ancho={medidas.logoRegistro} />
    <MensajeEstado tipo="error" mensaje="Falta configurar Firebase. Consulta docs/FIREBASE.md y reinicia la app." />
  </Pantalla>;
  if (privacidad) return <Privacidad volver={() => setPrivacidad(false)} />;

  return (
    <KeyboardAvoidingView style={s.scroll} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.contenido} keyboardShouldPersistTaps="handled">
        <View style={s.centrado}>
          <Pressable onLongPress={cambiarModo} delayLongPress={1500} accessibilityLabel="Interact2Hack">
            <LogoGrande ancho={medidas.logoRegistro} />
          </Pressable>
          <Nooby pose="hola" tamano={medidas.noobyMedio} />
        </View>
        <View style={s.grupo}>
          <Texto tipo="titulo" accessibilityRole="header">{modoAdmin ? 'Acceso de administración' : 'Entra al evento'}</Texto>
          <Texto color={colores.tintaSuave}>
            {demo ? 'Prueba local sin servidor. Usa datos ficticios.' : modoAdmin ? 'Usa la cuenta de la organización.' : crear ? 'Crea tu cuenta de participante.' : 'Ingresa con tu correo y contraseña.'}
          </Texto>
        </View>
        {modoAdmin && demo ? null : modoAdmin ? (
          <View style={s.formulario}>
            <CampoTexto etiqueta="Correo" valor={acceso.correo} alCambiar={(v) => cambiarAcceso('correo', v)}
              autoCapitalize="none" autoCorrect={false} keyboardType="email-address" />
            <CampoTexto etiqueta="Contraseña" valor={acceso.clave} alCambiar={(v) => cambiarAcceso('clave', v)}
              secureTextEntry autoCapitalize="none" autoCorrect={false} />
            {errorAcceso ? <MensajeEstado tipo="error" mensaje={errorAcceso} /> : null}
          </View>
        ) : (
          <View style={s.formulario}>
            {crear && <>
            <CampoTexto etiqueta="Nombre" valor={nombre} alCambiar={(v) => cambiarCampo('nombre', v)}
              error={errores.nombre} autoComplete="name" />
            <CampoTexto etiqueta="Teléfono" valor={telefono} alCambiar={(v) => cambiarCampo('telefono', v)}
              error={errores.telefono} keyboardType="phone-pad" autoComplete="tel" />
            </>}
            <CampoTexto etiqueta="Correo" valor={correo} alCambiar={(v) => cambiarCampo('correo', v)}
              error={errores.correo} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" />
            {!demo && <CampoTexto etiqueta="Contraseña" valor={registro.clave} alCambiar={v => cambiarCampo('clave', v)}
              secureTextEntry autoCapitalize="none" autoCorrect={false} error={errores.clave} />}
            {errorAcceso ? <MensajeEstado tipo="error" mensaje={errorAcceso} /> : null}
          </View>
        )}
        <View style={s.grupo}>
          <Boton texto={crear && !modoAdmin && !demo ? 'Registrarme' : 'Entrar'} alPresionar={entrar} cargando={entrando} />
          {!modoAdmin && !demo && !entrando && <Boton texto={crear ? 'Ya tengo cuenta' : 'Crear cuenta'} variante="texto"
            alPresionar={() => { setCrear(!crear); cambiarCampo('clave', ''); setErrores({}); setErrorAcceso(''); }} />}
          {modoAdmin && <Boton texto="Volver al registro" variante="texto" alPresionar={cambiarModo} />}
          {!modoAdmin && <Boton texto="Consultar privacidad" variante="texto" alPresionar={() => setPrivacidad(true)} />}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Agenda() {
  const { agenda, ahoraId, cargando } = useDatos();
  const ordenada = horarioOrdenado(agenda);
  const indiceActual = ordenada.findIndex(({ id }) => id === ahoraId);
  const actual = ordenada[indiceActual];
  const siguientes = ordenada.slice(indiceActual + 1);
  const pasadas = ordenada.slice(0, Math.max(0, indiceActual));
  return (
    <Pantalla titulo="Agenda">
      {cargando ? <EstadoPantalla tipo="cargando" mensaje="Cargando la agenda…" /> : agenda.length === 0 ? (
        <EstadoPantalla tipo="vacio" mensaje="Todavía no hay actividades en la agenda." />
      ) : (
        <>
          {actual && <TarjetaActividad {...actual} estado="ahora" />}
          {siguientes.length > 0 && <View style={s.grupo}>
            {actual && <Texto tipo="subtitulo" accessibilityRole="header">Lo que sigue</Texto>}
            {siguientes.map((actividad) => <TarjetaActividad key={actividad.id} {...actividad} estado="proxima" />)}
          </View>}
          {pasadas.length > 0 && <View style={s.grupo}>
            <Texto tipo="subtitulo" accessibilityRole="header">Actividades pasadas</Texto>
            {pasadas.map((actividad) => <TarjetaActividad key={actividad.id} {...actividad} estado="pasada" />)}
          </View>}
        </>
      )}
    </Pantalla>
  );
}

export function Retos() {
  const { retos, cargando } = useDatos();
  return (
    <Pantalla titulo="Retos">
      {cargando ? <EstadoPantalla tipo="cargando" mensaje="Cargando los retos…" /> : retos.length === 0 ? (
        <EstadoPantalla tipo="vacio" pose="arcade" mensaje="Todavía no hay retos publicados." />
      ) : (
        <View style={s.grupo}>
          {retos.map((reto) => (
            <TarjetaReto key={reto.id} {...reto} descripcion={reto.revelado ? reto.detalle : undefined} />
          ))}
          <View style={s.centrado}><Nooby pose="arcade" tamano={medidas.noobyMedio} /></View>
        </View>
      )}
    </Pantalla>
  );
}

export function Mapa() {
  const { agenda, ahoraId, avisos } = useDatos();
  const [elegido, setElegido] = useState(null);
  const [fallo, setFallo] = useState(false);
  const [ampliado, setAmpliado] = useState(false);
  const { width } = useWindowDimensions();
  const anchoPlano = Math.min(width - 36, 604) * (ampliado ? 2 : 1);
  const actual = agenda.find(({ id }) => id === ahoraId);
  const estadoLugar = (id) => {
    if (avisos.some(({ urgente, lugarId }) => urgente && lugarId === id)) return 'aviso';
    if (actual?.lugarId === id) return 'ahora';
    return 'normal';
  };
  const lugar = lugarPorId(elegido ?? actual?.lugarId ?? null);
  const actividades = lugar ? horarioOrdenado(agenda.filter(({ lugarId }) => lugarId === lugar.id)) : [];
  const avisosLugar = lugar ? avisos.filter(({ lugarId }) => lugarId === lugar.id) : [];
  return (
    <Pantalla titulo="Mapa">
      <View style={s.grupo}>
        <Texto color={colores.tintaSuave} tipo="nota">
          Solo se marcan los espacios del evento. Cambian de color con la agenda y los avisos de la organización.
        </Texto>
        {fallo ? <MensajeEstado tipo="error" mensaje="No se pudo cargar el plano. Selecciona un lugar en la lista." /> : <>
        <Boton texto={ampliado ? "Ver mapa completo" : "Ampliar mapa"} variante="secundario" alPresionar={() => setAmpliado(!ampliado)} />
        <ScrollView horizontal scrollEnabled={ampliado} style={{ borderWidth: 2, borderColor: colores.bordeControl }}>
        <View style={{ width: anchoPlano, height: anchoPlano * 896 / 1365, backgroundColor: colores.tinta }}>
          <Image
            onError={() => setFallo(true)} source={mapaCampus} style={{ width: anchoPlano, height: anchoPlano * 896 / 1365 }} resizeMode="contain"
            accessible accessibilityRole="image" accessibilityLabel="Mapa del campus"
          />
          {lugares.map((l) => <PuntoMapa
            key={l.id} lugar={l} estado={estadoLugar(l.id)} seleccionado={lugar?.id === l.id} alElegir={() => setElegido(l.id)}
          />)}
        </View>
        </ScrollView>
        </>}
        <Texto tipo="nota" color={colores.tintaSuave}>Morado: espacio · Verde: actividad en curso · Ámbar: aviso urgente</Texto>
      </View>
      <View style={s.grupo}>
        {lugares.map(({ id, numero, nombre }) => {
          const activa = id === lugar?.id;
          const estado = estadoLugar(id);
          return (
            <Pressable
              key={id} accessibilityRole="button" accessibilityLabel={`${numero}. ${nombre}`}
              accessibilityState={{ selected: activa }} onPress={() => setElegido(id)}
              style={[s.leyenda, activa && s.leyendaSeleccionada]}
            >
              <Texto tipo="etiqueta" color={colores.primario}>{numero}</Texto>
              <View style={s.flexible}>
                <Texto>{nombre}</Texto>
                {actual?.lugarId === id && <Texto tipo="etiqueta" color={colores.acento}>● AHORA: {actual.titulo}</Texto>}
                {estado === 'aviso' && <Texto tipo="etiqueta" color={colores.aviso}>! Aviso urgente</Texto>}
              </View>
              {activa && <Texto tipo="etiqueta">✓</Texto>}
            </Pressable>
          );
        })}
      </View>
      {lugar && (
        <View style={s.bloque}>
          <Texto tipo="subtitulo" accessibilityRole="header">{lugar.nombre}</Texto>
          {actividades.length === 0 && avisosLugar.length === 0 && (
            <Texto color={colores.tintaSuave}>No hay actividades ni avisos en este espacio por ahora.</Texto>
          )}
          {actividades.map((a) => <TarjetaActividad key={a.id} {...a} estado={a.id === ahoraId ? 'ahora' : 'proxima'} />)}
          {avisosLugar.map((a) => <TarjetaAnuncio key={a.id} {...a} principal />)}
        </View>
      )}
    </Pantalla>
  );
}

export function Avisos() {
  const { avisos, cargando } = useDatos();
  const ordenados = [...avisos].sort((a, b) => Number(b.urgente) - Number(a.urgente));
  return (
    <Pantalla titulo="Avisos">
      {cargando ? <EstadoPantalla tipo="cargando" mensaje="Cargando los avisos…" /> : avisos.length === 0 ? (
        <EstadoPantalla tipo="vacio" pose="fuego" mensaje="Todavía no hay anuncios. Vuelve pronto para ver novedades." />
      ) : (
        <View style={s.grupo}>
          {ordenados.map((aviso, i) => (
            <TarjetaAnuncio key={aviso.id} {...aviso} lugar={lugarPorId(aviso.lugarId)?.nombre} principal={i === 0} />
          ))}
        </View>
      )}
    </Pantalla>
  );
}

export function Aliados({ ficha, abrirFicha, volver }) {
  const { marcas, mentores, cargando } = useDatos();
  if (cargando) return <EstadoPantalla tipo="cargando" mensaje="Cargando aliados…" />;
  if (ficha) {
    return (
      <Pantalla titulo={ficha.nombre}>
        <TarjetaAliado {...ficha} />
        {ficha.web && <Boton texto="Visitar sitio oficial" alPresionar={() => Linking.openURL(ficha.web).catch(() => {})} />}
        <Boton texto="Volver a aliados" variante="secundario" alPresionar={volver} />
      </Pantalla>
    );
  }
  return (
    <Pantalla titulo="Aliados">
      <View style={s.grupo}>
        <Texto tipo="subtitulo" accessibilityRole="header">Conoce nuestros auspiciantes</Texto>
        {!marcas.length && <EstadoPantalla tipo="vacio" mensaje="Aún no hay auspiciantes publicados." />}
        {marcas.map((marca) => <TarjetaAliado key={marca.id} {...marca} alAbrir={() => abrirFicha(marca)} />)}
      </View>
      <View style={s.grupo}>
        <Texto tipo="subtitulo" accessibilityRole="header">Mentores</Texto>
        {mentores.length === 0 && <Texto color={colores.tintaSuave}>Los perfiles de mentoría de 2027 aún no se han anunciado.</Texto>}
        {mentores.map((mentor) => <TarjetaAliado key={mentor.id} {...mentor} />)}
      </View>
    </Pantalla>
  );
}

export function Perfil({ volver }) {
  const { sesion, salir } = useDatos();
  return (
    <Pantalla titulo="Perfil">
      <View style={s.bloque}>
        {[
          { etiqueta: 'Nombre', valor: sesion.nombre },
          { etiqueta: 'Teléfono', valor: sesion.telefono },
          { etiqueta: 'Correo', valor: sesion.correo },
        ].filter(({ valor }) => valor).map(({ etiqueta, valor }) => (
          <View key={etiqueta} style={s.grupo}>
            <Texto tipo="etiqueta" color={colores.tintaSuave}>{etiqueta}</Texto>
            <Texto>{valor}</Texto>
          </View>
        ))}
      </View>
      <Boton texto="Cerrar sesión" variante="texto" alPresionar={salir} />
      <Boton texto="Volver" variante="secundario" alPresionar={volver} />
    </Pantalla>
  );
}

function FormularioAdmin({ campos, inicial, accion, alEnviar, extra, validarExtra }) {
  const [valores, setValores] = useState(inicial);
  const [errores, setErrores] = useState({});

  function cambiar(id, valor) {
    setValores((anterior) => ({ ...anterior, [id]: valor }));
    setErrores((anterior) => ({ ...anterior, [id]: undefined }));
  }

  async function enviar() {
    const limpios = Object.fromEntries(campos.map(({ id }) => [id, valores[id].trim()]));
    const pendientes = { ...(validarExtra ? validarExtra(valores) : {}) };
    for (const campo of campos) {
      const valor = limpios[campo.id];
      if (!valor || (campo.validar && !campo.validar(valor))) pendientes[campo.id] = campo.error;
    }
    setErrores(pendientes);
    if (Object.keys(pendientes).length > 0) return;
    const resultado = await alEnviar({ ...valores, ...limpios });
    if (resultado !== false) setValores(inicial);
  }

  return (
    <View style={s.formulario}>
      {campos.map(({ id, etiqueta, ayuda, multiline }) => <CampoTexto
        key={id} etiqueta={etiqueta} valor={valores[id]} alCambiar={(v) => cambiar(id, v)}
        error={errores[id]} ayuda={ayuda} multiline={multiline}
      />)}
      {extra?.(valores, cambiar, errores)}
      <Boton texto={accion} alPresionar={enviar} />
    </View>
  );
}

const inicialAviso = { titulo: '', mensaje: '', urgente: false, lugarId: '' };
const inicialActividad = { fecha: '2027-02-19', hora: '', titulo: '', lugarId: '' };
const inicialReto = { categoria: '', titulo: '', detalle: '' };
const campoTitulo = { id: 'titulo', etiqueta: 'Título', error: 'Falta el título. Escribe un título.' };

function SelectorUrgencia({ urgente, alCambiar }) {
  return (
    <Pressable
      accessibilityRole="switch" accessibilityLabel="Aviso urgente"
      accessibilityState={{ checked: urgente }}
      style={[s.leyenda, urgente && s.leyendaSeleccionada]} onPress={() => alCambiar(!urgente)}
    >
      <Texto style={s.flexible}>Urgente</Texto>
      <Texto tipo="etiqueta">{urgente ? '✓ Sí' : 'No'}</Texto>
    </Pressable>
  );
}

function SelectorLugar({ valor, alCambiar, error, opcional = false }) {
  const opciones = opcional ? [{ id: '', numero: '', nombre: 'Sin punto en el mapa' }, ...lugares] : lugares;
  return (
    <View style={s.grupo}>
      <Texto tipo="etiqueta">{opcional ? 'Punto del mapa (opcional)' : 'Punto del mapa'}</Texto>
      {opciones.map(({ id, numero, nombre }) => (
        <Pressable
          key={id || 'ninguno'} accessibilityRole="radio" accessibilityLabel={nombre}
          accessibilityState={{ checked: valor === id }}
          style={[s.leyenda, valor === id && s.leyendaSeleccionada]} onPress={() => alCambiar(id)}
        >
          {numero ? <Texto tipo="etiqueta" color={colores.primario}>{numero}</Texto> : null}
          <Texto style={s.flexible}>{nombre}</Texto>
          {valor === id && <Texto tipo="etiqueta">✓</Texto>}
        </Pressable>
      ))}
      {error ? <Texto tipo="nota" color={colores.error} accessibilityRole="alert">✕ {error}</Texto> : null}
    </View>
  );
}

function AvisosAdmin() {
  const { publicar } = useDatos();
  const [confirmacion, setConfirmacion] = useState('');
  return (
    <View style={s.bloque}>
      <Texto tipo="subtitulo" accessibilityRole="header">Publicar avisos</Texto>
      <FormularioAdmin
        inicial={inicialAviso}
        campos={[campoTitulo, {
          id: 'mensaje', etiqueta: 'Mensaje', multiline: true, error: 'Falta el mensaje. Escribe el aviso.',
        }]}
        accion="Publicar aviso"
        extra={(valores, cambiar) => (
          <>
            <SelectorUrgencia urgente={valores.urgente} alCambiar={(v) => cambiar('urgente', v)} />
            <SelectorLugar opcional valor={valores.lugarId} alCambiar={(v) => cambiar('lugarId', v)} />
          </>
        )}
        alEnviar={async (aviso) => {
          if (await publicar(aviso) === false) return false;
          setConfirmacion(`Aviso publicado: ${aviso.titulo}.`);
        }}
      />
      {confirmacion ? <MensajeEstado tipo="exito" mensaje={confirmacion} /> : null}
    </View>
  );
}

function AgendaAdmin() {
  const { agenda, ahoraId, agregarActividad, borrarActividad, marcarAhora } = useDatos();
  const [confirmacion, setConfirmacion] = useState('');
  return (
    <View style={s.bloque}>
      <Texto tipo="subtitulo" accessibilityRole="header">Editar agenda</Texto>
      <FormularioAdmin
        inicial={inicialActividad}
        campos={[
          { id: 'fecha', etiqueta: 'Fecha', ayuda: '2027-02-19, 2027-02-20 o 2027-02-21', validar: v => /^2027-02-(19|20|21)$/.test(v), error: 'Selecciona una fecha del evento.' },
          { id: 'hora', etiqueta: 'Hora', ayuda: 'Formato de 24 horas, por ejemplo 09:30.', validar: esHoraValida,
            error: 'La hora no es válida. Escribe una hora entre 00:00 y 23:59.' },
          campoTitulo,
        ]}
        validarExtra={({ lugarId }) => (lugarId ? {} : { lugarId: 'Falta el punto del mapa. Elige dónde será la actividad.' })}
        extra={(valores, cambiar, errores) => (
          <SelectorLugar valor={valores.lugarId} alCambiar={(v) => cambiar('lugarId', v)} error={errores.lugarId} />
        )}
        accion="Agregar actividad"
        alEnviar={async (actividad) => {
          if (await agregarActividad({ ...actividad, lugar: lugarPorId(actividad.lugarId).nombre }) === false) return false;
          setConfirmacion(`Actividad agregada: ${actividad.titulo}.`);
        }}
      />
      {confirmacion ? <MensajeEstado tipo="exito" mensaje={confirmacion} /> : null}
      {horarioOrdenado(agenda).map(({ id, fecha, hora, titulo, lugar }) => (
        <View key={id} style={s.filaAdmin}>
          <Texto tipo="etiqueta" color={colores.tintaSuave}>{fecha || "Sin fecha"} · {hora || "Sin hora"} · {lugar}</Texto>
          <Texto>{titulo}</Texto>
          {id === ahoraId ? <Texto tipo="etiqueta">● AHORA</Texto> : <Boton
            texto="Marcar como ahora" etiquetaAccesible={`Marcar como ahora: ${titulo}`} variante="secundario"
            alPresionar={async () => { if (await marcarAhora(id) === false) return; setConfirmacion(`Actividad en curso: ${titulo}.`); }}
          />}
          <Boton
            texto="Borrar actividad" etiquetaAccesible={`Borrar actividad: ${titulo}`} variante="texto"
            alPresionar={async () => { if (await borrarActividad(id) === false) return; setConfirmacion(`Actividad borrada: ${titulo}.`); }}
          />
        </View>
      ))}
    </View>
  );
}

function RetosAdmin() {
  const { retos, agregarReto, cambiarReto, guardarDetalle } = useDatos();
  const [borradores, setBorradores] = useState({});
  const [confirmacion, setConfirmacion] = useState('');
  return (
    <View style={s.bloque}>
      <Texto tipo="subtitulo" accessibilityRole="header">Gestionar retos</Texto>
      <FormularioAdmin
        inicial={inicialReto}
        campos={[
          { id: 'categoria', etiqueta: 'Categoría', error: 'Falta la categoría. Escribe a qué tema corresponde.' },
          campoTitulo,
          { id: 'detalle', etiqueta: 'Detalle', multiline: true, error: 'Falta el detalle. Escribe las instrucciones del reto.' },
        ]}
        accion="Agregar reto"
        alEnviar={async (reto) => {
          if (await agregarReto(reto) === false) return false;
          setConfirmacion(`Reto agregado: ${reto.titulo}. El detalle está oculto.`);
        }}
      />
      {confirmacion ? <MensajeEstado tipo="exito" mensaje={confirmacion} /> : null}
      {retos.map(({ id, categoria, titulo, detalle, revelado }) => (
        <View key={id} style={s.filaAdmin}>
          <Texto tipo="etiqueta" color={colores.tintaSuave}>{categoria}</Texto>
          <Texto>{titulo}</Texto>
          <CampoTexto etiqueta="Instrucciones privadas" multiline valor={borradores[id] ?? detalle ?? ""} alCambiar={v => setBorradores(prev => ({ ...prev, [id]: v }))} />
          <Boton texto="Guardar instrucciones" variante="secundario" alPresionar={async () => { if (await guardarDetalle(id, borradores[id] ?? detalle ?? "")) setConfirmacion("Instrucciones guardadas."); }} />
          <Texto tipo="etiqueta">{revelado ? '✓ Detalle visible' : '● Detalle oculto'}</Texto>
          <Boton
            texto={revelado ? 'Ocultar detalle' : 'Revelar detalle'}
            etiquetaAccesible={`${revelado ? 'Ocultar' : 'Revelar'} detalle: ${titulo}`}
            variante="secundario"
            deshabilitado={!revelado && !detalle?.trim()}
            alPresionar={async () => {
              if (await cambiarReto(id, !revelado) === false) return;
              setConfirmacion(`Detalle ${revelado ? 'oculto' : 'revelado'}: ${titulo}.`);
            }}
          />
        </View>
      ))}
    </View>
  );
}

export function Admin() {
  const { sesion, errorEscritura, errorRed, agenda, retos, cargando, cargarEjemplo } = useDatos();
  if (sesion?.rol !== 'admin') return null;
  const vacio = !errorRed && !cargando && agenda.length === 0 && retos.length === 0;
  return (
    <Pantalla titulo="Administración">
      <Texto tipo="nota" color={colores.tintaSuave}>
        {configurado
          ? 'Los cambios se publican al instante: todos los usuarios los ven en su teléfono, en la agenda, los avisos y el mapa.'
          : 'Los cambios de esta prueba se aplican en este dispositivo y se reinician al reiniciar la app.'}
      </Texto>
      {errorEscritura ? (
        <MensajeEstado tipo="error" mensaje="No se pudo guardar el último cambio. Revisa tu conexión y que la sesión de administración siga activa." />
      ) : null}
      {configurado && vacio ? <Boton texto="Cargar agenda y retos oficiales" variante="secundario" alPresionar={cargarEjemplo} /> : null}
      <AvisosAdmin />
      <AgendaAdmin />
      <RetosAdmin />
    </Pantalla>
  );
}

const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colores.fondo },
  contenido: {
    gap: espacio.xl, paddingHorizontal: espacio.l, paddingVertical: espacio.l,
    width: '100%', maxWidth: medidas.anchoContenido, alignSelf: 'center',
  },
  splash: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    gap: espacio.xxl, paddingHorizontal: espacio.l,
  },
  grupo: { gap: espacio.s },
  formulario: { gap: espacio.m },
  flexible: { flex: 1 },
  bloque: {
    borderWidth: borde.normal, borderColor: colores.borde, backgroundColor: colores.superficie,
    padding: espacio.m, gap: espacio.l,
  },
  filaAdmin: { borderTopWidth: borde.normal, borderColor: colores.borde, paddingTop: espacio.m, gap: espacio.s },
  plano: {
    width: '100%', aspectRatio: 1200 / 630, backgroundColor: colores.tinta, overflow: 'hidden',
    borderWidth: borde.normal, borderColor: colores.bordeControl,
  },
  centrado: { alignItems: 'center', gap: espacio.l },
  zona: { position: 'absolute', backgroundColor: colores.seleccion, borderColor: colores.bordeControl, borderWidth: borde.normal },
  camino: { position: 'absolute', borderColor: colores.borde, borderWidth: borde.normal },
  leyenda: {
    minHeight: toque.minimo, paddingVertical: espacio.s, paddingHorizontal: espacio.m, gap: espacio.m,
    backgroundColor: colores.superficie, borderColor: colores.bordeControl, borderWidth: borde.normal,
    flexDirection: 'row', alignItems: 'center',
  },
  leyendaSeleccionada: { backgroundColor: colores.seleccion, borderColor: colores.primario },
});
