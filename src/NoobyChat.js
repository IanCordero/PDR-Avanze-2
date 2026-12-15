import React, { useRef, useState } from 'react';
import { Image, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Boton, Texto } from './componentes';
import { lugares, useDatos } from './datos';
import { responderNooby } from './noobyRespuestas';
import { colores, texto } from './tema';

const fuego = require('../assets/nooby-fuego.png');
const saludo = { rol: 'nooby', texto: '¡Hola! Soy Nooby 🔥. Estoy aquí para ayudarte durante Interact2Hack. ¿Qué quieres saber?' };
const sugerencias = ['Agenda', '¿Qué está pasando ahora?', 'Retos', 'Mapa', 'Avisos urgentes', 'Aliados', 'Mentores'];

export default function NoobyChat() {
  const datos = useDatos();
  const [abierto, setAbierto] = useState(false);
  const [mensajes, setMensajes] = useState([saludo]);
  const [entrada, setEntrada] = useState('');
  const scroll = useRef(null);
  const contexto = {
    agenda: datos.agenda, ahoraId: datos.ahoraId, avisos: datos.avisos,
    retos: datos.retosPublicos, lugares, marcas: datos.marcas, mentores: datos.mentores,
    cargando: datos.cargando, errorRed: datos.errorRed,
  };
  function enviar(valor) {
    const pregunta = valor.trim();
    if (!pregunta) return;
    setMensajes(prev => [...prev, { rol: 'usuario', texto: pregunta }, { rol: 'nooby', pregunta }]);
    setEntrada('');
  }
  return (
    <>
      <View style={s.franja}>
        <Pressable onPress={() => setAbierto(true)} accessibilityRole="button" accessibilityLabel="Abrir chat de ayuda con Nooby" style={s.lanzador}>
          <Texto tipo="etiqueta" color={colores.tintaSuave}>¿Necesitas ayuda?</Texto>
          <Image source={fuego} style={s.icono} resizeMode="contain" />
        </Pressable>
      </View>
      <Modal visible={abierto} animationType="slide" onRequestClose={() => setAbierto(false)}>
        <SafeAreaView style={s.fondo}>
          <KeyboardAvoidingView style={s.fondo} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <View style={s.cabecera}>
              <Image source={fuego} style={s.avatar} resizeMode="contain" />
              <View style={s.flex}>
                <Texto tipo="subtitulo">Nooby</Texto>
                <Texto tipo="etiqueta" color={colores.acento}>Asistente del evento</Texto>
              </View>
              <Pressable style={s.cerrar} onPress={() => setAbierto(false)} accessibilityRole="button" accessibilityLabel="Cerrar chat"><Texto tipo="subtitulo">×</Texto></Pressable>
            </View>
            <ScrollView ref={scroll} style={s.flex} contentContainerStyle={s.conversacion} keyboardShouldPersistTaps="handled" onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
              {mensajes.map((m,i) => <View key={i} style={[s.burbuja, m.rol === 'usuario' ? s.usuario : s.nooby]}><Texto tipo="nota" color={m.rol === 'usuario' ? colores.sobrePrimario : colores.tinta}>{m.pregunta ? responderNooby(m.pregunta, contexto) : m.texto}</Texto></View>)}
            </ScrollView>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" style={s.sugerencias} contentContainerStyle={s.chips}>
              {sugerencias.map(p => <Pressable key={p} style={s.chip} onPress={() => enviar(p)} accessibilityRole="button"><Texto tipo="etiqueta" color={colores.primario}>{p}</Texto></Pressable>)}
            </ScrollView>
            <View style={s.composer}>
              <TextInput value={entrada} onChangeText={setEntrada} placeholder="Pregúntale a Nooby…" placeholderTextColor={colores.tintaSuave} style={s.entrada} maxLength={350} returnKeyType="send" onSubmitEditing={() => enviar(entrada)} accessibilityLabel="Tu pregunta" />
              <Boton texto="Enviar" deshabilitado={!entrada.trim()} alPresionar={() => enviar(entrada)} />
            </View>
            <Texto tipo="etiqueta" color={colores.tintaSuave} style={s.nota}>Respuestas basadas en la información disponible del evento.</Texto>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </>
  );
}

const s = StyleSheet.create({
  franja: { alignItems: 'flex-end', paddingHorizontal: 12, backgroundColor: colores.fondo },
  lanzador: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingLeft: 10 },
  icono: { width: 44, height: 44 }, avatar: { width: 52, height: 52 },
  fondo: { flex: 1, backgroundColor: colores.fondo }, flex: { flex: 1 },
  cabecera: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderBottomWidth: 2, borderColor: colores.primario, backgroundColor: colores.superficie },
  cerrar: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  conversacion: { padding: 16, gap: 12 },
  burbuja: { maxWidth: '90%', padding: 12, borderWidth: 1 },
  nooby: { alignSelf: 'flex-start', backgroundColor: colores.superficie, borderColor: colores.borde },
  usuario: { alignSelf: 'flex-end', backgroundColor: colores.primario, borderColor: colores.primario },
  sugerencias: { flexGrow: 0, flexShrink: 0 }, chips: { gap: 8, padding: 12 },
  chip: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12, borderWidth: 1, borderColor: colores.primario },
  composer: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, gap: 8 },
  entrada: { ...texto.nota, flex: 1, minHeight: 44, color: colores.tinta, backgroundColor: colores.superficie, paddingHorizontal: 12, borderWidth: 1, borderColor: colores.bordeControl },
  nota: { padding: 12, textAlign: 'center' },
});
