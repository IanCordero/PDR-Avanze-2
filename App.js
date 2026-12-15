import React, { useEffect, useState } from 'react';
import { BackHandler, StatusBar, StyleSheet, View } from 'react-native';
import { useFonts } from 'expo-font';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AvisoConexion, BarraPestanas, BotonPerfil, EstadoPantalla, Logo } from './src/componentes';
import { DatosProvider, useDatos } from './src/datos';
import { Admin, Agenda, Aliados, Avisos, ContextoEncabezado, Mapa, Perfil, Registro, Retos, Splash } from './src/pantallas';
import { colores, tiempos } from './src/tema';
import NoobyChat from './src/NoobyChat';

const fuentes = {
  BigShouldersDisplay_900Black: require('@expo-google-fonts/big-shoulders-display/BigShouldersDisplay_900Black.ttf'),
  BigShouldersDisplay_700Bold: require('@expo-google-fonts/big-shoulders-display/BigShouldersDisplay_700Bold.ttf'),
  Sora_400Regular: require('@expo-google-fonts/sora/400Regular/Sora_400Regular.ttf'),
  Sora_600SemiBold: require('@expo-google-fonts/sora/600SemiBold/Sora_600SemiBold.ttf'),
};

const pestanasPublicas = [
  { id: 'agenda', nombre: 'Agenda' },
  { id: 'retos', nombre: 'Retos' },
  { id: 'mapa', nombre: 'Mapa' },
  { id: 'avisos', nombre: 'Avisos' },
  { id: 'aliados', nombre: 'Aliados' },
];
const pantallas = { agenda: Agenda, retos: Retos, mapa: Mapa, avisos: Avisos, admin: Admin };

function Navegacion() {
  const { sesion } = useDatos();
  return sesion ? <Aplicacion /> : <Registro />;
}

function Aplicacion() {
  const { sesion, agenda, ahoraId, avisos, registrarVista, errorRed } = useDatos();
  const [pestana, setPestana] = useState('agenda');
  const [perfil, setPerfil] = useState(false);
  const [ficha, setFicha] = useState(null);
  const iniciales = sesion.nombre.split(/\s+/).slice(0, 2).map((parte) => Array.from(parte)[0]).join('').toUpperCase();
  const pestanas = sesion.rol === 'admin'
    ? [...pestanasPublicas, { id: 'admin', nombre: 'Admin' }]
    : pestanasPublicas;
  const activa = perfil ? null : pestana;
  const hayUrgente = avisos.some(({ urgente }) => urgente);
  const acentoEnContenido = (activa === 'agenda' && agenda.some(({ id }) => id === ahoraId))
    || (activa === 'avisos' && hayUrgente);

  useEffect(() => {
    if (!perfil && !ficha) return undefined;
    const evento = BackHandler.addEventListener('hardwareBackPress', () => {
      if (perfil) setPerfil(false);
      else setFicha(null);
      return true;
    });
    return () => evento.remove();
  }, [perfil, ficha]);

  function elegir(id) {
    setPerfil(false);
    setFicha(null);
    setPestana(id);
  }

  function abrirFicha(marca) {
    registrarVista(marca.id);
    setFicha(marca);
  }

  const Seccion = pantallas[pestana];
  let contenido;
  if (perfil) {
    contenido = <Perfil volver={() => setPerfil(false)} />;
  } else if (pestana === 'aliados') {
    contenido = <Aliados key={ficha?.id ?? 'aliados'} ficha={ficha} abrirFicha={abrirFicha} volver={() => setFicha(null)} />;
  } else {
    contenido = <Seccion />;
  }

  const encabezado = (
    <View style={s.encabezado}>
      <Logo />
      <BotonPerfil iniciales={iniciales} alPresionar={() => setPerfil(true)} />
    </View>
  );

  return (
    <>
      {errorRed ? <AvisoConexion /> : null}
      <ContextoEncabezado.Provider value={encabezado}>{contenido}</ContextoEncabezado.Provider>
      {!perfil && pestana !== 'admin' && <NoobyChat />}
      <BarraPestanas pestanas={pestanas} activa={activa} alElegir={elegir} acentoEnContenido={acentoEnContenido} />
    </>
  );
}

function Inicio() {
  const [fuentesListas, errorFuente] = useFonts(fuentes);
  const [tiempoCumplido, setTiempoCumplido] = useState(false);

  useEffect(() => {
    const temporizador = setTimeout(() => setTiempoCumplido(true), tiempos.splash);
    return () => clearTimeout(temporizador);
  }, []);

  if (!tiempoCumplido) return <Splash />;
  if (!fuentesListas && !errorFuente) {
    return <EstadoPantalla tipo="cargando" mensaje="Cargando la app…" />;
  }
  // Los textos usan la fuente del sistema si la carga local de las fuentes falla.
  return <Navegacion />;
}

export default function App() {
  return (
    <SafeAreaProvider style={s.fondo}>
      <SafeAreaView style={s.fondo}>
        <StatusBar barStyle="light-content" />
        <DatosProvider>
          <Inicio />
        </DatosProvider>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.fondo },
  encabezado: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
});
