// Expo carga .env antes de leer este archivo. En EAS los valores llegan del entorno preview.
module.exports = ({ config }) => {
  if (process.env.EAS_BUILD === 'true') {
    const faltantes = ['API_KEY', 'PROJECT_ID', 'APP_ID'].filter(
      key => !process.env['EXPO_PUBLIC_FIREBASE_' + key]
    );
    if (faltantes.length) throw new Error('Falta configurar Firebase en EAS: ' + faltantes.join(', '));
  }
  return config;
};
