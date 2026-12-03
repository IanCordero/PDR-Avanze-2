import React from 'react';
import { ActivityIndicator, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { borde, colores, espacio, medidas, radio, texto, toque } from './tema';

const logo = require('../assets/logo-i2h.png');
const recursosMascota = require.context('../assets', false, /^\.\/nooby\.png$/);
const nooby = recursosMascota.keys().length ? recursosMascota('./nooby.png') : null;

export function Texto({ tipo = 'cuerpo', color = colores.tinta, style, ...props }) {
  return <Text style={[texto[tipo], { color }, style]} {...props} />;
}

export function Logo({ ancho = medidas.logoMinimo }) {
  return (
    <Image
      source={logo}
      resizeMode="contain"
      style={{ width: ancho, aspectRatio: 560 / 264 }}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Interact2Hack"
    />
  );
}

export function Nooby() {
  if (nooby) {
    return (
      <Image
        source={nooby}
        resizeMode="contain"
        style={s.mascota}
        accessible
        accessibilityRole="image"
        accessibilityLabel="Nooby"
      />
    );
  }
  return <View style={[s.mascota, s.marcadorMascota]}><Texto tipo="etiqueta">Nooby</Texto></View>;
}

export function Boton({
  texto: rotulo, alPresionar, variante = 'primario', deshabilitado = false, cargando = false, etiquetaAccesible,
}) {
  const primario = variante === 'primario';
  const inactivo = deshabilitado || cargando;
  const color = primario ? colores.sobrePrimario : colores.primario;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={etiquetaAccesible ?? rotulo}
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      disabled={inactivo}
      onPress={alPresionar}
      style={({ pressed }) => [s.boton, s[variante], pressed && s.pulsado, inactivo && s.inactivo]}
    >
      {cargando ? <ActivityIndicator color={color} /> : <Texto tipo="etiqueta" color={color} style={s.centro}>{rotulo}</Texto>}
    </Pressable>
  );
}

export function CampoTexto({ etiqueta, valor, alCambiar, error, ayuda, multiline = false, ...props }) {
  return (
    <View style={s.campo}>
      <Texto tipo="etiqueta">{etiqueta}</Texto>
      <TextInput
        {...props}
        accessibilityLabel={etiqueta}
        accessibilityHint={error || ayuda}
        value={valor}
        onChangeText={alCambiar}
        multiline={multiline}
        style={[texto.cuerpo, s.entrada, multiline && s.entradaLarga, error && s.entradaError]}
        placeholderTextColor={colores.tintaSuave}
        selectionColor={colores.primario}
        keyboardAppearance="dark"
        underlineColorAndroid="transparent"
      />
      {ayuda && !error && <Texto tipo="nota" color={colores.tintaSuave}>{ayuda}</Texto>}
      {error && <Texto tipo="nota" color={colores.error} accessibilityRole="alert">✕ {error}</Texto>}
    </View>
  );
}

export function BarraPestanas({ pestanas, activa, alElegir, acentoEnContenido }) {
  return (
    <View style={s.barra} accessibilityRole="tablist">
      {pestanas.map(({ id, nombre }) => {
        const seleccionada = id === activa;
        return (
          <Pressable
            key={id}
            accessibilityRole="tab"
            accessibilityLabel={nombre}
            accessibilityState={{ selected: seleccionada }}
            onPress={() => alElegir(id)}
            style={s.pestana}
          >
            <View style={[s.puntoPestana, seleccionada && {
              backgroundColor: acentoEnContenido ? colores.tinta : colores.acento,
            }]} />
            <Texto
              tipo="etiqueta"
              color={seleccionada ? colores.tinta : colores.tintaSuave}
              style={s.centro}
            >
              {nombre}
            </Texto>
          </Pressable>
        );
      })}
    </View>
  );
}

export function BotonPerfil({ iniciales, alPresionar }) {
  return (
    <Pressable
      style={s.perfil}
      accessibilityRole="button"
      accessibilityLabel="Abrir perfil"
      onPress={alPresionar}
    >
      <Texto tipo="etiqueta">{iniciales}</Texto>
    </Pressable>
  );
}

export function TarjetaActividad({ hora, titulo, lugar, estado }) {
  const ahora = estado === 'ahora';
  const pasada = estado === 'pasada';
  const color = pasada ? colores.tintaSuave : colores.tinta;
  return (
    <View style={[s.tarjeta, s.actividad, ahora && s.ahora]}>
      <Texto tipo="hora" color={color}>{hora}</Texto>
      <View style={s.detalleActividad}>
        {ahora && <Texto tipo="etiqueta" color={colores.sobrePrimario} style={[s.marca, s.marcaLima]}>● AHORA</Texto>}
        {pasada && <Texto tipo="etiqueta" color={colores.tintaSuave}>ACTIVIDAD PASADA</Texto>}
        <Texto tipo="subtitulo" color={color}>{titulo}</Texto>
        <Texto tipo="nota" color={colores.tintaSuave}>{lugar}</Texto>
      </View>
    </View>
  );
}

export function TarjetaReto({ categoria, titulo, descripcion }) {
  return (
    <View style={s.tarjeta}>
      <Texto tipo="etiqueta" color={colores.primario}>{categoria}</Texto>
      <Texto tipo="subtitulo">{titulo}</Texto>
      {descripcion ? <Texto>{descripcion}</Texto> : (
        <Texto tipo="nota" color={colores.tintaSuave}>Los detalles se revelan en el evento.</Texto>
      )}
    </View>
  );
}

export function TarjetaAnuncio({ titulo, mensaje, hora, urgente, principal, imagen }) {
  return (
    <View style={[
      s.tarjeta, urgente && s.urgente,
      urgente && { borderLeftColor: principal ? colores.acento : colores.aviso },
    ]}>
      <View style={s.metaAviso}>
        {urgente && <Texto
          tipo="etiqueta"
          color={principal ? colores.sobrePrimario : colores.aviso}
          style={[s.marca, principal ? s.marcaLima : s.marcaAviso]}
        >! URGENTE</Texto>}
        <Texto tipo="nota" color={colores.tintaSuave}>{hora}</Texto>
      </View>
      <Texto tipo="subtitulo">{titulo}</Texto>
      <Texto>{mensaje}</Texto>
      {imagen && <Image source={imagen} style={s.imagenAviso} resizeMode="contain" accessibilityIgnoresInvertColors />}
    </View>
  );
}

export function TarjetaAliado({ nombre, detalle, especialidad, zona, imagen, alAbrir }) {
  const marca = !especialidad;
  return (
    <View style={s.tarjeta}>
      {imagen && <Image source={imagen} resizeMode="contain" style={marca ? s.logoAliado : s.fotoMentor} />}
      <Texto tipo="subtitulo">{nombre}</Texto>
      {detalle && <Texto>{detalle}</Texto>}
      {especialidad && <Texto>{especialidad}</Texto>}
      {zona && <Texto tipo="nota" color={colores.tintaSuave}>{zona}</Texto>}
      {alAbrir && <Boton
        texto="Ver ficha"
        etiquetaAccesible={`Ver ficha de ${nombre}`}
        variante="secundario"
        alPresionar={alAbrir}
      />}
    </View>
  );
}

export function PuntoMapa({ lugar, seleccionado, alElegir }) {
  return (
    <Pressable
      style={[s.puntoMapa, { left: lugar.x, top: lugar.y }]}
      accessibilityRole="button"
      accessibilityLabel={`Punto ${lugar.numero}. ${lugar.nombre}`}
      accessibilityState={{ selected: seleccionado }}
      onPress={alElegir}
    >
      <View style={[s.numeroMapa, seleccionado && s.numeroSeleccionado]}>
        <Texto tipo="etiqueta" color={colores.sobrePrimario}>{lugar.numero}</Texto>
      </View>
    </Pressable>
  );
}

export function MensajeEstado({ tipo, mensaje }) {
  const detalle = {
    exito: ['✓', colores.exito, colores.exitoFondo],
    error: ['✕', colores.error, colores.errorFondo],
    aviso: ['!', colores.aviso, colores.avisoFondo],
  }[tipo];
  const [simbolo, color, backgroundColor] = detalle;
  return (
    <Texto tipo="nota" accessibilityRole="alert" accessibilityLiveRegion="polite" color={color} style={[s.mensaje, { backgroundColor }]}>
      {simbolo} {mensaje}
    </Texto>
  );
}

export function AvisoConexion({ hora }) {
  return <MensajeEstado tipo="aviso" mensaje={hora ? `Sin conexión · datos de las ${hora}` : 'Sin conexión. Revisa tu red.'} />;
}

export function EstadoPantalla({ tipo, mensaje, accion }) {
  return (
    <View style={s.estadoPantalla}>
      {tipo === 'vacio' && <Nooby />}
      {tipo === 'cargando' && (
        <View style={s.cargando} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <View style={s.bloqueCarga} />
          <View style={s.bloqueCarga} />
          <View style={s.bloqueCarga} />
        </View>
      )}
      {tipo === 'error' ? <MensajeEstado tipo="error" mensaje={mensaje} /> : (
        <Texto color={colores.tintaSuave} style={s.centro} accessibilityLiveRegion="polite">{mensaje}</Texto>
      )}
      {accion && <Boton texto="Reintentar" alPresionar={accion} />}
    </View>
  );
}

const s = StyleSheet.create({
  centro: { textAlign: 'center' },
  mascota: { width: medidas.nooby, height: medidas.nooby },
  marcadorMascota: {
    alignItems: 'center', justifyContent: 'center',
    borderColor: colores.bordeControl, borderWidth: borde.normal, borderStyle: 'dashed',
  },
  boton: {
    minHeight: toque.minimo, minWidth: toque.minimo, borderRadius: radio.ninguno,
    borderWidth: borde.normal, borderColor: 'transparent', justifyContent: 'center',
    alignItems: 'center', paddingHorizontal: espacio.m, paddingVertical: espacio.s,
  },
  primario: { backgroundColor: colores.primario },
  secundario: { borderColor: colores.primario },
  texto: {},
  pulsado: { borderColor: colores.tinta },
  inactivo: { opacity: 0.55 },
  campo: { gap: espacio.xs },
  entrada: {
    minHeight: toque.minimo, borderWidth: borde.normal, borderColor: colores.bordeControl,
    borderRadius: radio.ninguno, backgroundColor: colores.superficie, color: colores.tinta,
    paddingHorizontal: espacio.m, paddingVertical: espacio.s,
  },
  entradaLarga: { minHeight: toque.minimo * 2, textAlignVertical: 'top' },
  entradaError: { borderColor: colores.error },
  barra: {
    flexDirection: 'row', borderTopWidth: borde.normal, borderColor: colores.borde,
    backgroundColor: colores.superficie,
  },
  pestana: {
    flex: 1, minHeight: toque.minimo, minWidth: toque.minimo, alignItems: 'center',
    justifyContent: 'center', paddingVertical: espacio.s, gap: espacio.xs,
  },
  puntoPestana: { width: espacio.s, height: espacio.s, borderRadius: radio.circulo },
  perfil: {
    minWidth: toque.minimo, minHeight: toque.minimo, padding: espacio.xs, borderRadius: radio.circulo,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colores.seleccion,
    borderColor: colores.bordeControl, borderWidth: borde.normal,
  },
  tarjeta: {
    gap: espacio.xs, padding: espacio.m, borderRadius: radio.ninguno, borderWidth: borde.normal,
    borderColor: colores.borde, backgroundColor: colores.superficie,
  },
  actividad: { flexDirection: 'row', alignItems: 'flex-start', gap: espacio.m },
  detalleActividad: { flex: 1, gap: espacio.xs },
  ahora: { borderColor: colores.acento, backgroundColor: colores.seleccion },
  urgente: { borderLeftWidth: borde.urgente },
  metaAviso: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: espacio.s },
  marca: { alignSelf: 'flex-start', paddingHorizontal: espacio.xs, paddingVertical: espacio.xs },
  marcaLima: { backgroundColor: colores.acento },
  marcaAviso: { backgroundColor: colores.avisoFondo },
  imagenAviso: { width: '100%', aspectRatio: 16 / 9, marginTop: espacio.s },
  logoAliado: { height: medidas.fichaMarca, backgroundColor: colores.tinta, marginBottom: espacio.s },
  fotoMentor: { height: medidas.fichaMarca, width: medidas.fichaMarca, marginBottom: espacio.s },
  puntoMapa: {
    position: 'absolute', width: toque.minimo, height: toque.minimo,
    transform: [{ translateX: -toque.minimo / 2 }, { translateY: -toque.minimo / 2 }],
    alignItems: 'center', justifyContent: 'center',
  },
  numeroMapa: {
    width: medidas.punto, height: medidas.punto, borderRadius: radio.circulo,
    alignItems: 'center', justifyContent: 'center', backgroundColor: colores.primario,
    borderWidth: borde.normal, borderColor: 'transparent',
  },
  numeroSeleccionado: { borderColor: colores.tinta },
  mensaje: { padding: espacio.m },
  estadoPantalla: { alignItems: 'center', gap: espacio.l, paddingVertical: espacio.xl },
  cargando: { width: '100%', gap: espacio.s },
  bloqueCarga: { minHeight: toque.minimo, backgroundColor: colores.superficie },
});
