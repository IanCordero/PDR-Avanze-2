export const colores = {
  fondo: '#050307',
  superficie: '#16101F',
  seleccion: '#281A3D',
  borde: '#3A3048',
  bordeControl: '#8A7FA0',
  tinta: '#FFFFFF',
  tintaSuave: '#B8B2C4',
  primario: '#A46CFB',
  sobrePrimario: '#0B0612',
  acento: '#5CF000',
  exito: '#4ADE80',
  exitoFondo: '#0F2A1A',
  aviso: '#FFB020',
  avisoFondo: '#2B2008',
  error: '#FF6B6B',
  errorFondo: '#2B1214',
};

export const espacio = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 };
export const radio = { ninguno: 0, circulo: 999 };
export const borde = { normal: 2, urgente: 6 };
export const toque = { minimo: 44 };
export const medidas = {
  logoMinimo: 120,
  logoSplash: 216,
  logoRegistro: 240,
  nooby: 96,
  noobyMedio: 120,
  noobyGrande: 168,
  punto: 24,
  mapa: 276,
  fichaMarca: 56,
  anchoContenido: 640,
};
export const tiempos = { splash: 2000 };

export const familias = {
  titulo: 'BigShouldersDisplay_900Black',
  display: 'BigShouldersDisplay_700Bold',
  cuerpo: 'Sora_400Regular',
  etiqueta: 'Sora_600SemiBold',
};

export const texto = {
  titulo: { fontFamily: familias.titulo, fontSize: 32, lineHeight: 32, textTransform: 'uppercase' },
  hora: { fontFamily: familias.display, fontSize: 26, lineHeight: 26, fontVariant: ['tabular-nums'] },
  subtitulo: { fontFamily: familias.display, fontSize: 22, lineHeight: 24, textTransform: 'uppercase' },
  cuerpo: { fontFamily: familias.cuerpo, fontSize: 16, lineHeight: 24 },
  etiqueta: { fontFamily: familias.etiqueta, fontSize: 12, lineHeight: 16 },
  nota: { fontFamily: familias.cuerpo, fontSize: 14, lineHeight: 20 },
};
