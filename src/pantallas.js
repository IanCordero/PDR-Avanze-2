import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import {
  Boton, CampoTexto, EstadoPantalla, Logo, MensajeEstado, Nooby, PuntoMapa,
  TarjetaActividad, TarjetaAliado, TarjetaAnuncio, TarjetaReto, Texto,
} from './componentes';
import { esHoraValida, horarioOrdenado, lugares, marcas, mentores, useDatos, validarRegistro } from './datos';
import { borde, colores, espacio, medidas, toque } from './tema';

export function Pantalla({ titulo, children }) {
  return (
    <ScrollView
      style={s.scroll}
      contentContainerStyle={s.contenido}
      automaticallyAdjustKeyboardInsets
      keyboardShouldPersistTaps="handled"
    >
      <Texto tipo="titulo" accessibilityRole="header">{titulo}</Texto>
      {children}
    </ScrollView>
  );
}

export function Splash() {
  return (
    <View style={s.splash}>
      <Logo ancho={medidas.logoSplash} />
      <Nooby />
    </View>
  );
}

function Privacidad({ volver }) {
  return (
    <Pantalla titulo="Privacidad">
      <Texto>Tu nombre, teléfono y correo se usan para mostrar tu perfil en esta prueba. Se mantienen en la memoria de este dispositivo mientras la app está abierta.</Texto>
      <Texto>Al cerrar sesión se borra tu perfil. Las aperturas de fichas se cuentan de forma agregada en memoria y se reinician al reiniciar la app.</Texto>
      <Texto>Esta prueba no solicita tu ubicación ni envía estos datos a un servidor.</Texto>
      <Boton texto="Volver al registro" variante="secundario" alPresionar={volver} />
    </Pantalla>
  );
}

export function Registro() {
  const { ingresar, ingresarAdmin } = useDatos();
  const [modoAdmin, setModoAdmin] = useState(false);
  const [privacidad, setPrivacidad] = useState(false);
  const [registro, setRegistro] = useState({ nombre: '', telefono: '', correo: '' });
  const [acceso, setAcceso] = useState({ correo: '', clave: '' });
  const [errores, setErrores] = useState({});
  const [errorAcceso, setErrorAcceso] = useState('');
  const { nombre, telefono, correo } = registro;

  function cambiarCampo(campo, valor) {
    setRegistro((anterior) => ({ ...anterior, [campo]: valor }));
    setErrores((anterior) => ({ ...anterior, [campo]: undefined }));
  }

  function cambiarAcceso(campo, valor) {
    setAcceso((anterior) => ({ ...anterior, [campo]: valor }));
    setErrorAcceso('');
  }

  function entrar() {
    if (modoAdmin) {
      if (!ingresarAdmin(acceso.correo, acceso.clave)) {
        setErrorAcceso('No pudimos iniciar sesión. Revisa el correo y la contraseña de prueba.');
      }
      return;
    }
    const pendientes = validarRegistro(registro);
    setErrores(pendientes);
    if (Object.keys(pendientes).length === 0) ingresar(registro);
  }

  function cambiarModo() {
    setModoAdmin(!modoAdmin);
    setAcceso({ correo: '', clave: '' });
    setErrorAcceso('');
    setErrores({});
  }

  if (privacidad) return <Privacidad volver={() => setPrivacidad(false)} />;

  return (
    <KeyboardAvoidingView style={s.scroll} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={s.contenido} keyboardShouldPersistTaps="handled">
        <Logo ancho={medidas.logoRegistro} />
        <View style={s.grupo}>
          <Texto tipo="titulo" accessibilityRole="header">{modoAdmin ? 'Acceso de administración' : 'Entra al evento'}</Texto>
          <Texto color={colores.tintaSuave}>
            {modoAdmin ? 'Usa la cuenta de prueba de la organización.' : 'Regístrate para consultar los horarios, retos y avisos.'}
          </Texto>
        </View>
        {modoAdmin ? (
          <View style={s.formulario}>
            <CampoTexto etiqueta="Correo" valor={acceso.correo} alCambiar={(v) => cambiarAcceso('correo', v)}
              autoCapitalize="none" autoCorrect={false} keyboardType="email-address" />
            <CampoTexto etiqueta="Contraseña" valor={acceso.clave} alCambiar={(v) => cambiarAcceso('clave', v)}
              secureTextEntry autoCapitalize="none" autoCorrect={false} />
            {errorAcceso ? <MensajeEstado tipo="error" mensaje={errorAcceso} /> : null}
          </View>
        ) : (
          <View style={s.formulario}>
            <CampoTexto etiqueta="Nombre" valor={nombre} alCambiar={(v) => cambiarCampo('nombre', v)}
              error={errores.nombre} autoComplete="name" />
            <CampoTexto etiqueta="Teléfono" valor={telefono} alCambiar={(v) => cambiarCampo('telefono', v)}
              error={errores.telefono} keyboardType="phone-pad" autoComplete="tel" />
            <CampoTexto etiqueta="Correo" valor={correo} alCambiar={(v) => cambiarCampo('correo', v)}
              error={errores.correo} autoCapitalize="none" autoCorrect={false} keyboardType="email-address" autoComplete="email" />
          </View>
        )}
        <View style={s.grupo}>
          <Boton texto="Entrar" alPresionar={entrar} />
          <Boton
            texto={modoAdmin ? 'Volver al registro' : 'Acceso de administración'}
            variante="texto" alPresionar={cambiarModo}
          />
          {!modoAdmin && <Boton texto="Consultar privacidad" variante="texto" alPresionar={() => setPrivacidad(true)} />}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export function Agenda() {
  const { agenda, ahoraId } = useDatos();
  const ordenada = horarioOrdenado(agenda);
  const indiceActual = ordenada.findIndex(({ id }) => id === ahoraId);
  const actual = ordenada[indiceActual];
  const siguientes = ordenada.slice(indiceActual + 1);
  const pasadas = ordenada.slice(0, Math.max(0, indiceActual));
  return (
    <Pantalla titulo="Agenda">
      {agenda.length === 0 ? <EstadoPantalla tipo="vacio" mensaje="Todavía no hay actividades en la agenda." /> : (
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
  const { retos } = useDatos();
  return (
    <Pantalla titulo="Retos">
      {retos.length === 0 ? <EstadoPantalla tipo="vacio" mensaje="Todavía no hay retos publicados." /> : (
        <View style={s.grupo}>
          {retos.map((reto) => (
            <TarjetaReto key={reto.id} {...reto} descripcion={reto.revelado ? reto.detalle : undefined} />
          ))}
        </View>
      )}
    </Pantalla>
  );
}

const zonasPlano = [
  { left: '5%', top: '8%', width: '28%', height: '24%' },
  { left: '57%', top: '11%', width: '36%', height: '26%' },
  { left: '34%', top: '37%', width: '25%', height: '24%' },
  { left: '5%', top: '64%', width: '28%', height: '26%' },
  { left: '59%', top: '65%', width: '34%', height: '26%' },
];
const caminosPlano = [
  { left: '11%', top: '31%', width: '80%', height: '37%' },
  { left: '46%', top: '30%', width: '4%', height: '38%' },
];

export function Mapa() {
  const [seleccion, setSeleccion] = useState(null);
  return (
    <Pantalla titulo="Mapa">
      <View style={s.grupo}>
        <Texto color={colores.tintaSuave} tipo="nota">Consulta los espacios en este plano esquemático de prueba.</Texto>
        <View style={s.plano}>
          <View style={StyleSheet.absoluteFill} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            {caminosPlano.map((trazo, indice) => <View key={indice} style={[s.camino, trazo]} />)}
            {zonasPlano.map((zona, indice) => <View key={indice} style={[s.zona, zona]} />)}
          </View>
          {lugares.map((lugar) => <PuntoMapa
            key={lugar.id} lugar={lugar} seleccionado={seleccion === lugar.id} alElegir={() => setSeleccion(lugar.id)}
          />)}
        </View>
      </View>
      <View style={s.grupo}>
        {lugares.map(({ id, numero, nombre }) => {
          const activa = id === seleccion;
          return (
            <Pressable
              key={id} accessibilityRole="button" accessibilityLabel={`${numero}. ${nombre}`}
              accessibilityState={{ selected: activa }} onPress={() => setSeleccion(id)}
              style={[s.leyenda, activa && s.leyendaSeleccionada]}
            >
              <Texto tipo="etiqueta" color={colores.primario}>{numero}</Texto>
              <Texto style={s.flexible}>{nombre}</Texto>
              {activa && <Texto tipo="etiqueta">✓</Texto>}
            </Pressable>
          );
        })}
      </View>
    </Pantalla>
  );
}

export function Avisos() {
  const { avisos } = useDatos();
  const ordenados = [...avisos].sort((a, b) => Number(b.urgente) - Number(a.urgente));
  return (
    <Pantalla titulo="Avisos">
      {avisos.length === 0 ? <EstadoPantalla tipo="vacio" mensaje="Todavía no hay anuncios. Vuelve pronto para ver novedades." /> : (
        <View style={s.grupo}>
          {ordenados.map((aviso, i) => <TarjetaAnuncio key={aviso.id} {...aviso} principal={i === 0} />)}
        </View>
      )}
    </Pantalla>
  );
}

export function Aliados({ ficha, abrirFicha, volver }) {
  if (ficha) {
    return (
      <Pantalla titulo={ficha.nombre}>
        <TarjetaAliado {...ficha} />
        <Boton texto="Volver a aliados" variante="secundario" alPresionar={volver} />
      </Pantalla>
    );
  }
  return (
    <Pantalla titulo="Aliados">
      <View style={s.grupo}>
        <Texto tipo="subtitulo" accessibilityRole="header">Conoce nuestros auspiciantes</Texto>
        {marcas.map((marca) => <TarjetaAliado key={marca.id} nombre={marca.nombre} alAbrir={() => abrirFicha(marca)} />)}
      </View>
      <View style={s.grupo}>
        <Texto tipo="subtitulo" accessibilityRole="header">Mentores de ejemplo</Texto>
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

function FormularioAdmin({ campos, inicial, accion, alEnviar, extra }) {
  const [valores, setValores] = useState(inicial);
  const [errores, setErrores] = useState({});

  function cambiar(id, valor) {
    setValores((anterior) => ({ ...anterior, [id]: valor }));
    setErrores((anterior) => ({ ...anterior, [id]: undefined }));
  }

  function enviar() {
    const limpios = Object.fromEntries(campos.map(({ id }) => [id, valores[id].trim()]));
    const pendientes = {};
    for (const campo of campos) {
      const valor = limpios[campo.id];
      if (!valor || (campo.validar && !campo.validar(valor))) pendientes[campo.id] = campo.error;
    }
    setErrores(pendientes);
    if (Object.keys(pendientes).length > 0) return;
    alEnviar({ ...valores, ...limpios });
    setValores(inicial);
  }

  return (
    <View style={s.formulario}>
      {campos.map(({ id, etiqueta, ayuda, multiline }) => <CampoTexto
        key={id} etiqueta={etiqueta} valor={valores[id]} alCambiar={(v) => cambiar(id, v)}
        error={errores[id]} ayuda={ayuda} multiline={multiline}
      />)}
      {extra?.(valores, cambiar)}
      <Boton texto={accion} alPresionar={enviar} />
    </View>
  );
}

const inicialAviso = { titulo: '', mensaje: '', urgente: false };
const inicialActividad = { hora: '', titulo: '', lugar: '' };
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
        extra={(valores, cambiar) => <SelectorUrgencia urgente={valores.urgente} alCambiar={(v) => cambiar('urgente', v)} />}
        alEnviar={(aviso) => {
          publicar(aviso);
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
          { id: 'hora', etiqueta: 'Hora', ayuda: 'Formato de 24 horas, por ejemplo 09:30.', validar: esHoraValida,
            error: 'La hora no es válida. Escribe una hora entre 00:00 y 23:59.' },
          campoTitulo,
          { id: 'lugar', etiqueta: 'Lugar', error: 'Falta el lugar. Escribe dónde será la actividad.' },
        ]}
        accion="Agregar actividad"
        alEnviar={(actividad) => {
          agregarActividad(actividad);
          setConfirmacion(`Actividad agregada: ${actividad.titulo}.`);
        }}
      />
      {confirmacion ? <MensajeEstado tipo="exito" mensaje={confirmacion} /> : null}
      {horarioOrdenado(agenda).map(({ id, hora, titulo, lugar }) => (
        <View key={id} style={s.filaAdmin}>
          <Texto tipo="etiqueta" color={colores.tintaSuave}>{hora} · {lugar}</Texto>
          <Texto>{titulo}</Texto>
          {id === ahoraId ? <Texto tipo="etiqueta">● AHORA</Texto> : <Boton
            texto="Marcar como ahora" etiquetaAccesible={`Marcar como ahora: ${titulo}`} variante="secundario"
            alPresionar={() => { marcarAhora(id); setConfirmacion(`Actividad en curso: ${titulo}.`); }}
          />}
          <Boton
            texto="Borrar actividad" etiquetaAccesible={`Borrar actividad: ${titulo}`} variante="texto"
            alPresionar={() => { borrarActividad(id); setConfirmacion(`Actividad borrada: ${titulo}.`); }}
          />
        </View>
      ))}
    </View>
  );
}

function RetosAdmin() {
  const { retos, agregarReto, cambiarReto } = useDatos();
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
        alEnviar={(reto) => {
          agregarReto(reto);
          setConfirmacion(`Reto agregado: ${reto.titulo}. El detalle está oculto.`);
        }}
      />
      {confirmacion ? <MensajeEstado tipo="exito" mensaje={confirmacion} /> : null}
      {retos.map(({ id, categoria, titulo, detalle, revelado }) => (
        <View key={id} style={s.filaAdmin}>
          <Texto tipo="etiqueta" color={colores.tintaSuave}>{categoria}</Texto>
          <Texto>{titulo}</Texto>
          <Texto tipo="nota" color={colores.tintaSuave}>{detalle}</Texto>
          <Texto tipo="etiqueta">{revelado ? '✓ Detalle visible' : '● Detalle oculto'}</Texto>
          <Boton
            texto={revelado ? 'Ocultar detalle' : 'Revelar detalle'}
            etiquetaAccesible={`${revelado ? 'Ocultar' : 'Revelar'} detalle: ${titulo}`}
            variante="secundario"
            alPresionar={() => {
              cambiarReto(id, !revelado);
              setConfirmacion(`Detalle ${revelado ? 'oculto' : 'revelado'}: ${titulo}.`);
            }}
          />
        </View>
      ))}
    </View>
  );
}

export function Admin() {
  const { sesion } = useDatos();
  if (sesion?.rol !== 'admin') return null;
  return (
    <Pantalla titulo="Administración">
      <Texto tipo="nota" color={colores.tintaSuave}>Los cambios de esta prueba se aplican en este dispositivo y se reinician al reiniciar la app.</Texto>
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
    height: medidas.mapa, backgroundColor: colores.superficie,
    borderWidth: borde.normal, borderColor: colores.bordeControl,
  },
  zona: { position: 'absolute', backgroundColor: colores.seleccion, borderColor: colores.bordeControl, borderWidth: borde.normal },
  camino: { position: 'absolute', borderColor: colores.borde, borderWidth: borde.normal },
  leyenda: {
    minHeight: toque.minimo, paddingVertical: espacio.s, paddingHorizontal: espacio.m, gap: espacio.m,
    backgroundColor: colores.superficie, borderColor: colores.bordeControl, borderWidth: borde.normal,
    flexDirection: 'row', alignItems: 'center',
  },
  leyendaSeleccionada: { backgroundColor: colores.seleccion, borderColor: colores.primario },
});
