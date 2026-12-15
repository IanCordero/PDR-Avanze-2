# Interact2Hack · De cero al primer APK

## 1. Crear Firebase

1. Abre [Firebase Console](https://console.firebase.google.com/) con la cuenta Google responsable del evento. Crea un proyecto llamado Interact2Hack 2027. El ID único lo asigna Firebase. Google Analytics es opcional.
2. En la vista general, pulsa **Agregar app → Web** (icono de código). Regístrala como Interact2Hack Expo. Deja Hosting desactivado. Esta app de Android usa el SDK JavaScript, por eso se elige Web.
3. Guarda el bloque firebaseConfig que aparece. También se encuentra en Configuración del proyecto → General → Tus apps → Web → Configuración.
4. En Compilación → Authentication → Comenzar → Método de acceso activa **Correo electrónico y contraseña**. No hace falta acceso anónimo.
5. En Firestore Database crea la base **(default)** en modo Producción, edición Standard. Revisa la región antes de confirmar. Para este proyecto usa una base nueva y vacía.
6. En Firestore → Reglas reemplaza el borrador de la base nueva por todo el contenido de [firestore.rules](../firestore.rules) y pulsa **Publicar**. Si reutilizas un proyecto, revisa las reglas existentes antes de sustituirlas.

## 2. Conectar tu administrador

1. En Authentication → Usuarios → Agregar usuario, crea una cuenta con un correo que controles y una contraseña única. Copia el **UID de usuario** de esa fila. Usa la cuenta creada por ti, nunca autorices un registro desconocido solo por su correo.
2. En Firestore → Datos → Iniciar colección escribe **admins**.
3. En **ID del documento** pega el UID exacto. Evita el ID automático. Agrega el campo **activo**, de tipo **boolean**, con valor **true** y guarda.
4. La ruta resultante es admins/TU_UID. Ninguna contraseña va en Firestore ni en el código. Cambia activo a false para retirar el permiso.

## 3. Configurar Visual Studio Code en Windows

Abre la carpeta que contiene package.json con Node 24 instalado. En PowerShell ejecuta una sola vez en la copia nueva

```powershell
npm ci
Copy-Item .env.example .env
```

Completa .env con los valores de la app Web, sin comas ni llaves.

| Variable | Valor de firebaseConfig |
| --- | --- |
| EXPO_PUBLIC_FIREBASE_API_KEY | apiKey |
| EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN | authDomain |
| EXPO_PUBLIC_FIREBASE_PROJECT_ID | projectId |
| EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET | storageBucket |
| EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID | messagingSenderId |
| EXPO_PUBLIC_FIREBASE_APP_ID | appId |

Estas variables son públicas dentro de la aplicación. No incluyas credenciales administrativas, archivos de cuenta de servicio ni contraseñas. Git ignora .env.

Para una prueba rápida ejecuta `npx expo start -c` y abre el QR con Expo Go compatible con SDK 58. También puedes ir directamente al paso 5. Solo para desarrollo local, sin valores de Firebase, EXPO_PUBLIC_DEMO=true permite probar con datos ficticios en memoria.

## 4. Primer ingreso y prueba en dos dispositivos

- En el teléfono del administrador mantén presionado el logo del registro durante **1,5 segundos**. Ingresa con la cuenta creada en Authentication. En Admin pulsa **Cargar agenda y retos oficiales** una sola vez en la base vacía. También se cargan los auspiciantes del ZIP. Revisa los datos antes de abrir el evento.
- En el segundo teléfono pulsa **Crear cuenta** con otro correo. Cierra sesión y vuelve a entrar. Debe reaparecer el perfil sin la pestaña Admin. La sesión termina al cerrar el proceso. Si se interrumpió la creación del perfil, completa el registro de nuevo con el mismo correo y contraseña.
- Publica un aviso urgente para Salón Azul y una actividad para el 19 de febrero de 2027 a las 10:00. Márcala en curso. Comprueba Agenda, Avisos y Mapa. Amplía el mapa, toca el marcador y luego su fila. Pregunta a Nooby «¿Qué está pasando ahora?» y «Avisos urgentes».
- Guarda instrucciones ficticias, pregunta por los retos, revela y vuelve a ocultar. Comprueba que las instrucciones aparecen solo durante la publicación. Ocultar no elimina copias que alguien haya guardado.
- Si falla el acceso revisa el proyecto, el proveedor, las reglas publicadas y el UID. Si falla la conexión, espera a recuperar la red y comprueba las publicaciones antes de repetirlas. La sincronización ocurre dentro de la app, sin notificaciones push.

## 5. Generar el APK sin Expo Go

En la terminal del proyecto ejecuta

```powershell
npx eas-cli@latest login
npx eas-cli@latest init
```

Vincula el proyecto correcto o crea uno en la cuenta de Expo. En [Expo](https://expo.dev/) abre el proyecto → Environment variables. Agrega las seis variables anteriores con sus mismos nombres y valores para el entorno **preview** como texto público. El archivo .env local queda fuera de Git. Después ejecuta

```powershell
npx eas-cli@latest build --platform android --profile preview
```

Para una app nueva permite generar el keystore de Android y conserva el acceso a esa cuenta para firmar actualizaciones. Si ya tienes una firma usa la misma. Descarga el .apk del enlace de la compilación terminada, ábrelo en Android y autoriza la instalación desde esa fuente solo si confías en el archivo. El APK no se instala en iPhone. Un cambio de proyecto o de variables requiere recompilar. Las publicaciones de Firestore se sincronizan sin recompilar.

## Pruebas automatizadas

Con Node 24, Java 21 y las dependencias instaladas, ejecuta en la raíz

```powershell
npx firebase-tools@15.40.0 emulators:exec --only auth,firestore --project demo-interact2hack "node tests/integracion.mjs"
npx expo export --platform android
```

La primera prueba usa dos clientes aislados, cuentas ficticias y las reglas locales. La segunda empaqueta JavaScript y recursos. Ambas pasaron en desarrollo. Sigue pendiente la verificación física en Android, la conexión al proyecto real y la compilación firmada.
