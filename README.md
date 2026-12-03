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

## Ejecutar en Expo Go

Usa Node.js 22.13+ (rama 22) o Node.js 24 LTS y una versión de Expo Go compatible con SDK 58. En la carpeta del repositorio, ejecuta:

```bash
npm ci
npx expo start
```

Conecta el teléfono y la computadora a la misma red y escanea el QR. Si la red local bloquea el acceso, inicia con `npx expo start --tunnel`.

Para verificar que Metro puede empaquetar la app para ambas plataformas:

```bash
npx expo export --platform all
```

## Probar el flujo

1. Regístrate con datos de prueba y recorre Agenda, Retos, Mapa, Avisos y Aliados. Toca las iniciales para consultar el perfil.
2. Cierra sesión y abre «Acceso de administración». Entra con `admin@interact2hack.com` y `i2h-2027`. Son credenciales locales de demostración.
3. Publica un aviso, agrega una actividad y márcala como «Ahora», y revela un reto. Consulta Avisos, Agenda y Retos en el mismo dispositivo para ver los cambios.

## Decisiones del prototipo

- Admin vive temporalmente dentro de la app. El acceso local y los cambios en memoria se reemplazarán con autenticación y datos en Firebase. Los avisos se reflejan de inmediato dentro de la app en el dispositivo de prueba. El envío push queda para la integración posterior.
- El mapa es esquemático. Los cinco puntos y su leyenda se seleccionan desde cualquiera de las dos vistas del lugar. Horarios, retos y mentorías son de ejemplo.
- Se usa el logo original. Como falta el arte oficial de Nooby, se muestra un marcador punteado. Coloca el PNG original en `assets/nooby.png` para cargarlo. Las fichas de auspiciantes usan texto hasta contar con sus materiales y registran sus aperturas en memoria.
- El punto de la pestaña activa usa lima salvo cuando Agenda o Avisos ya muestran la señal principal en contenido. En ese caso el punto es blanco. Avisos reserva el lima para el urgente más reciente y mantiene la etiqueta «! URGENTE» en toda tarjeta urgente.
- El prototipo incluye un aviso de privacidad que describe el comportamiento actual de los datos en memoria. La política para publicación debe cubrir la integración final.

## Uso de IA

- Las respuestas del cliente, grabadas en tres audios, se transcribieron y resumieron con ayuda de IA.
- Con Claude (Anthropic) ordenamos esas respuestas en `respuestas.md` y redactamos los borradores del PRD, del brief, del brand board y de `DESIGN.md`. Claude también extrajo el logo del brandboard del cliente.
- El PRD solo recoge lo que dijo el cliente; lo que no dijo está marcado como supuesto o como punto abierto.
- El equipo revisó y aprobó cada valor antes del commit.

- ChatGPT implementó y comprobó el prototipo de Expo del Avance 3 a partir del PRD, el brand board y `DESIGN.md`.
