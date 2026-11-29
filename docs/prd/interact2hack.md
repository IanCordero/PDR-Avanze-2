# PRD · App Interact2Hack

- **Versión:** 1.0 · 27 de noviembre de 2026
- **Equipo:** Joel Castillo e Ian Cordero
- **Fuente:** [respuestas del cliente](../cliente/respuestas.md). Cada decisión cita la pregunta de la que sale (P1, P2…).

## 1. Resumen

Interact2Hack es un hackatón universitario con unos 300 participantes inscritos. La app reúne en el teléfono lo que cualquier persona necesita saber del evento: qué pasa y cuándo (agenda), qué temáticas tienen los retos, cómo moverse por el campus (mapa), quiénes auspician y quiénes pueden ayudar (auspiciantes y mentores) y qué avisó la organización (anuncios). Está abierta a todo el público, incluso antes del evento, y es mayormente informativa. Además es un experimento de métricas: el cliente quiere medir el interés real de los usuarios en tener una app móvil para futuros eventos (P2, P5, P12).

## 2. El evento

| Dato | Valor | Fuente |
| --- | --- | --- |
| Edición | 2027 (según el brief de recursos del cliente) | S1 |
| Fechas y duración | No confirmadas | A1 |
| Asistentes | 300 participantes inscritos; la app es abierta a cualquier persona | P2 |
| Lugar | El campus, con estos escenarios: Casa Blanca, Salón Azul, Patio interno del Davinci, Calderón de la Barca y Shakespeare | P16 |
| Conectividad | No se habló del estado de la red; el modo sin conexión es deseable, no obligatorio | P18, A2 |
| Lista de inscritos | No está disponible hasta poco antes del evento | P1 |

## 3. Usuarios y roles

| Rol | Qué hace en la app | Fuente |
| --- | --- | --- |
| Usuario público | Se registra, consulta agenda, retos, mapa, auspiciantes, mentores y anuncios. Es el único rol dentro de la app móvil | P2, P13 |
| Administración | Una única cuenta con credenciales fijas compartidas; gestiona agenda, retos, perfiles de mentores y avisos desde un panel web sencillo, fuera de la app | P14 |

Participantes, jueces, mentores y auspiciantes no tienen registro diferenciado: los perfiles de jueces, mentores y auspiciantes se cargan de origen (P13).

## 4. Secciones de la app

| Sección | Qué hace | Qué muestra | Quién actualiza el contenido |
| --- | --- | --- | --- |
| Splash | Abre la app con la mascota | Nooby con gran presencia gráfica | Fijo |
| Registro | Da acceso a cualquier persona, sin validar contra una lista de inscritos | Formulario: nombre, teléfono y correo | El usuario al registrarse |
| Agenda | Dice qué actividades hay y a qué hora | Actividades con sus horarios | Administración |
| Retos | Presenta los retos | Temáticas generales (por ejemplo videojuegos, diseño, desarrollo); el detalle completo no se muestra desde el inicio | Administración |
| Mapa | Orienta en el campus, también a visitantes externos | Los 5 escenarios principales; diseño libre, con propuesta interactiva o de realidad aumentada como exploración | Fijo |
| Auspiciantes y mentores | Muestra quién apoya el evento y quién puede ayudar | Sección "Conoce nuestros auspiciantes", con un espacio por marca para video o texto descriptivo. Mentores con su perfil y una vía de contacto (por definir, A4). Jueces con foto, nombre y credenciales o lugar de trabajo (A5) | Administración (mentores); fijo de origen (auspiciantes y jueces) |
| Anuncios | Comunica avisos en tiempo real | Lista de avisos con texto e imagen | Administración |
| Perfil | Identifica a quien se registró | Los datos del registro (S2) | El usuario |

## 5. Reglas de negocio (decisiones del cliente)

| # | Decisión | Fuente |
| --- | --- | --- |
| D1 | Cualquier persona puede descargar la app y registrarse, sea o no participante inscrito. La app no valida contra una lista de inscritos | P1, P2 |
| D2 | Antes del evento, la app permite consultar la agenda con sus horarios y las temáticas generales de los retos | P3 |
| D3 | El registro pide nombre, teléfono y correo electrónico; ningún otro dato | P4 |
| D4 | La app no rastrea la geolocalización del usuario | P4 |
| D5 | La app no controla pagos ni inscripciones; eso se maneja por separado | P5, P8 |
| D6 | Las funciones imprescindibles son consultar la agenda, explorar los retos y orientarse con el mapa | P12 |
| D7 | La app no recibe entregas de proyectos ni gestiona la formación de equipos | P12 |
| D8 | Solo existe un tipo de usuario público; no hay registros distintos para jueces, mentores ni auspiciantes | P13 |
| D9 | Existe una única cuenta de administración, con credenciales fijas compartidas | P14 |
| D10 | La administración gestiona agenda, retos, perfiles de mentores y avisos | P14 |
| D11 | Los avisos se publican y se ven en tiempo real, sin programar horarios | P15 |
| D12 | Todo aviso llega a todos los usuarios por igual; no se segmenta por reto ni por perfil | P15 |
| D13 | Un aviso contiene como máximo texto e imagen; no admite video | P15 |
| D14 | De cada juez se muestran foto, nombre y credenciales o lugar de trabajo; nunca teléfono ni correo | P6 |
| D15 | Los mentores están disponibles para ser contactados desde la app o a través de ella; el mecanismo está por definir | P7, A4 |
| D16 | Los auspiciantes de esta edición son NTT Data, Cursor y Super. DeUna no aparece | P9 |
| D17 | Existe una sección "Conoce nuestros auspiciantes" y cada marca tiene su pantalla o espacio para video o información descriptiva | P10 |
| D18 | La app registra métricas de visibilidad de los auspiciantes para entregarles informes después del evento | P10 |
| D19 | El mapa incluye Casa Blanca, Salón Azul, Patio interno del Davinci, Calderón de la Barca y Shakespeare | P16 |
| D20 | Nooby tiene gran presencia gráfica en la app. Se pueden adaptar poses o modelos 3D propios si se respetan la esencia, los rasgos y los colores del personaje original | P17 |
| D21 | La app incluye una política de privacidad de datos | P11 |

## 6. Alcance del MVP

El cliente definió como imprescindibles solo la agenda, los retos y el mapa (P12). El resto de la clasificación es propuesta del equipo y se confirma antes del Avance 3.

| Prioridad | Qué incluye | Origen |
| --- | --- | --- |
| Imprescindible | Agenda (D2), retos con sus temáticas (D2), mapa (D19) | Cliente, P12 |
| Imprescindible | Splash con Nooby (D20), registro (D1, D3), anuncios (D11 a D13), auspiciantes (D16 a D18), política de privacidad (D21) | Propuesta del equipo |
| Puede esperar | Contacto con mentores (D15), jueces (D14), perfil, panel web de administración (D9, D10), modo sin conexión, mapa interactivo o con realidad aumentada | Propuesta del equipo; P7, P14, P16, P18 |
| Fuera de alcance | Entrega de proyectos, formación de equipos, geolocalización, roles diferenciados, control de pagos e inscripciones, avisos con video, segmentación o programación de avisos, datos de contacto privados de los jueces | P4, P5, P6, P8, P12, P13, P15 |

## 7. Requisitos no funcionales

- **Plataformas:** iOS (App Store) y Android (P11).
- **Idioma:** español (S3).
- **Sin conexión:** deseable, no obligatorio (P18).
- **Accesibilidad (criterios del curso):** texto legible, contraste de al menos 4,5:1, controles de al menos 44 de alto y estados comunicados con texto, no solo con color.
- **Privacidad:** solo se guardan los datos de D3; sin geolocalización (D4); política de privacidad obligatoria (D21). La retención de datos después del evento está pendiente (A8).
- **Restricción técnica del curso:** React Native con Expo y Firebase.

## 8. Métricas de éxito

El cliente planteó la app como un experimento de métricas: medir la efectividad y el interés real de los usuarios en tener una app móvil en futuros eventos (P5), y entregar a los auspiciantes informes de visibilidad (P10). No dio metas numéricas (A7). Propuesta del equipo para medirlo:

| Métrica | Meta | Fuente |
| --- | --- | --- |
| Personas que se registran en la app | Por definir | P5, S4 |
| Uso de cada sección (agenda, retos, mapa, anuncios) | Por definir | P5, S4 |
| Visualizaciones de la pantalla de cada auspiciante | Por definir | P10 |

## 9. Supuestos y puntos abiertos

**Supuestos del equipo** (no los dijo el cliente; se confirman antes del Avance 3):

- S1. La edición es la de 2027, según el brief de recursos del cliente.
- S2. El perfil muestra el nombre, el teléfono y el correo del registro, y no más.
- S3. La app está solo en español.
- S4. Las métricas de uso que se miden son las de la sección 8.
- S5. Si el panel web no se construye en el curso, el contenido lo carga el equipo por otro medio.

**Puntos abiertos:**

| # | Pregunta | A quién | Fuente |
| --- | --- | --- | --- |
| A1 | ¿Cuáles son las fechas, la duración y el horario del evento? | Cliente | P3 |
| A2 | ¿Cómo es la conexión a internet en el campus durante el evento? | Cliente | P18 |
| A3 | ¿Cuándo se revela el detalle de los retos y cómo se ve entonces en la app? | Cliente | P3 |
| A4 | ¿Cómo se contacta a los mentores (por zona, WhatsApp o llamada, chat interno) y qué datos suyos se muestran? | Cliente | P7 |
| A5 | ¿En qué sección aparecen los jueces? | Cliente | P6 |
| A6 | ¿Hace falta registrarse para ver la agenda, los retos y el mapa, o es opcional? ¿Con qué método se inicia sesión (correo, Gmail)? | Cliente | P2, P4 |
| A7 | ¿Qué metas y qué métricas de visibilidad de auspiciantes espera el cliente? ¿Qué mide exactamente el experimento? | Cliente | P5, P10 |
| A8 | ¿Qué pasa con los datos personales después del evento? | Organización | P11 |
| A9 | ¿El panel web de administración lo construye el equipo en este proyecto? | Docente | P14 |
| A10 | ¿Cuál es el nombre exacto de la mascota? En la transcripción del audio aparece distinto de "Nooby" | Cliente | P17 |
