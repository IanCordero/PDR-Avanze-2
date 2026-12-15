# Interact2Hack · App móvil

Proyecto final, Avance 3. Prototipo móvil de Interact2Hack 2027 en Expo, basado en el PRD y el sistema de diseño del Avance 2.

## Integrantes

- Joel Castillo
- Ian Cordero

## Qué contiene el repositorio

| Archivo | Para qué sirve |
| --- | --- |
| `docs/cliente/respuestas.md` | Las respuestas del cliente (P1 a P19), fuente del PRD |
| `docs/prd/interact2hack.md` | PRD: qué se construye, para quién y con qué reglas |
| `docs/diseno/BRIEF.md` | Brief de diseño: personalidad, usuarios y referencias |
| `docs/diseno/referencias/` | Referencias visuales |
| `docs/diseno/brand-board.html` | Sistema de diseño para personas |
| `docs/diseno/marca/` | Recursos originales de marca disponibles |
| `DESIGN.md` | Sistema de diseño |
| `App.js` y `src/` | Entrada, navegación, tema, datos, componentes y pantallas de la app |

## Cómo abrir el brand board

Abre `docs/diseno/brand-board.html` con doble clic en cualquier navegador. Carga el logo, Nooby y las referencias desde las carpetas `marca/` y `referencias/`, así que hay que mantener la estructura de carpetas. Las fuentes (Big Shoulders Display y Sora) vienen de Google Fonts; sin internet se ve con tipografías de respaldo.

## Conexión y compilación

Lee [la guía de Firebase y Android](docs/FIREBASE.md) para crear el proyecto, habilitar las cuentas, asignar el administrador y generar el APK. Las [especificaciones originales](docs/SPECS.md) describen el alcance esperado.

Nooby usa reglas locales y los datos publicados en Firestore. Al cambiar el contenido se vuelven a calcular las respuestas visibles. La conversación se mantiene en memoria. El panel administrativo se abre manteniendo presionado el logo durante 1,5 segundos.

## Uso de IA

El equipo usó IA para transcripción, documentación, diseño y desarrollo del prototipo. ChatGPT ayudó con la integración de Firebase y las pruebas locales.
