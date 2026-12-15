# Especificaciones funcionales · Interact2Hack 2027

**Equipo:** Joel Castillo e Ian Cordero

**Alcance:** versión objetivo conectada a Firebase Authentication y Cloud Firestore.

Este documento consolida 15 historias. Los resultados indicados son esperados, no certificaciones de pruebas ejecutadas. Las decisiones adicionales del equipo requieren quedar registradas en el PRD. Documento elaborado retrospectivamente; no acredita precedencia sobre el código.


---

## SPEC-01 · Splash con Nooby

- **Historia:** HU-01
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D20 / P17
- **Prioridad:** Imprescindible

### Historia de usuario

Como visitante, quiero reconocer el evento al abrir la aplicación para identificar su identidad visual.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

App.js: Inicio; src/pantallas.js: Splash; src/componentes.js: LogoGrande, Nooby.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-01.1 | Se muestra el logo y Nooby centrados sin deformaciones. | Abrir Expo Go desde cero; capturar splash. | Se muestra el logo y Nooby centrados sin deformaciones. |
| CA-01.2 | El splash conduce al acceso cuando termina la carga. | Esperar transición y comprobar que aparece el formulario. | El splash conduce al acceso cuando termina la carga. |
| CA-01.3 | Se mantiene el fondo y tipografías del DESIGN.md. | Comparar con brandboard y comprobar fallback si falla la fuente. | Se mantiene el fondo y tipografías del DESIGN.md. |

---

## SPEC-02 · Registro e inicio de sesión

- **Historia:** HU-02
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D1, D3, D8 / P1, P2, P4, P13; A6; consigna final
- **Prioridad:** Imprescindible

### Historia de usuario

Como visitante, quiero registrarme y volver a iniciar sesión sin depender de una lista de inscritos.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Registro; src/datos.js: validarRegistro, ingresar; src/firebase.js; firestore.rules.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-02.1 | Solicitar nombre, teléfono y correo como datos de perfil; no validar pagos ni lista de inscritos. | Registrar una cuenta de prueba sin inscripción previa. | Solicitar nombre, teléfono y correo como datos de perfil; no validar pagos ni lista de inscritos. |
| CA-02.2 | Validar campos vacíos, correo inválido y teléfono inválido. | Enviar formulario con cada caso y comprobar mensaje junto al campo. | Validar campos vacíos, correo inválido y teléfono inválido. |
| CA-02.3 | Crear e iniciar sesión con Firebase Authentication mediante el método acordado en A6; si se usa contraseña, tratarla como credencial, no como campo de Firestore. | Crear cuenta, cerrar sesión, entrar de nuevo y verificar UID y perfil originales. | Crear e iniciar sesión con Firebase Authentication mediante el método acordado en A6; si se usa contraseña, tratarla como credencial, no como campo de Firestore. |
| CA-02.4 | Una credencial inválida o fallo de red no concede acceso. | Probar contraseña incorrecta o método inválido y desconectar red. | Una credencial inválida o fallo de red no concede acceso. |
| CA-02.5 | No exponer registros de terceros. | Con una cuenta pública intentar leer otro perfil mediante emulador de reglas; debe denegarse. | No exponer registros de terceros. |

---

## SPEC-03 · Navegación principal

- **Historia:** HU-03
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D6, D8 / P12, P13; DESIGN.md §4; consigna final
- **Prioridad:** Imprescindible

### Historia de usuario

Como usuario, quiero acceder a las secciones del evento sin perderme.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

App.js: Aplicacion; src/componentes.js: BarraPestanas, BotonPerfil.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-03.1 | Agenda, Retos, Mapa, Auspiciantes y mentores, Anuncios y Perfil son accesibles; Splash y Registro completan las ocho secciones del PRD. | Recorrer las ocho secciones y comprobar que ninguna queda inaccesible. | Agenda, Retos, Mapa, Auspiciantes y mentores, Anuncios y Perfil son accesibles; Splash y Registro completan las ocho secciones del PRD. |
| CA-03.2 | La navegación cumple el número y organización exigidos en la consigna, sin confundir secciones de acceso con pestañas internas. | Contrastar con DESIGN.md y confirmar con docente si exige ocho destinos navegables; ajustar si procede. | La navegación cumple el número y organización exigidos en la consigna, sin confundir secciones de acceso con pestañas internas. |
| CA-03.3 | La sección activa se distingue con texto y señal visual; el perfil permite volver. | Cambiar pestañas y entrar/salir de perfil. | La sección activa se distingue con texto y señal visual; el perfil permite volver. |
| CA-03.4 | Un participante no ve controles administrativos. | Entrar con usuario público y revisar navegación. | Un participante no ve controles administrativos. |

---

## SPEC-04 · Consulta de agenda

- **Historia:** HU-04
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D2, D6 / P3, P12
- **Prioridad:** Imprescindible

### Historia de usuario

Como participante, quiero consultar fechas, horarios y lugares de las actividades.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Agenda; src/componentes.js: TarjetaActividad; src/datos.js: horarioOrdenado, onSnapshot agenda/config.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-04.1 | Las actividades se ordenan por fecha y hora. | Cargar dos actividades desordenadas y verificar el orden. | Las actividades se ordenan por fecha y hora. |
| CA-04.2 | La actividad marcada por administración aparece primero con texto AHORA; las demás se distinguen. | Marcar una actividad y revisar agenda. | La actividad marcada por administración aparece primero con texto AHORA; las demás se distinguen. |
| CA-04.3 | Una hora o lugar sin confirmar no se inventa. | Cargar una actividad sin hora/lugar y comprobar el texto correspondiente. | Una hora o lugar sin confirmar no se inventa. |
| CA-04.4 | Los cambios de Firestore se reflejan sin reinstalar. | Publicar desde un teléfono y comprobar en otro. | Los cambios de Firestore se reflejan sin reinstalar. |
| CA-04.5 | Carga, vacío y error se distinguen. | Probar colección vacía, demora y fallo de conexión. | Carga, vacío y error se distinguen. |

---

## SPEC-05 · Consulta y revelación de retos

- **Historia:** HU-05
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D2, D6 / P3, P12; A3
- **Prioridad:** Imprescindible

### Historia de usuario

Como participante, quiero conocer las temáticas y leer instrucciones solo cuando se publiquen.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Retos; src/componentes.js: TarjetaReto; src/datos.js: cambiarReto, guardarDetalle; firestore.rules.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-05.1 | Antes de revelar, solo se presentan temáticas e información general autorizada. | Crear reto con instrucciones privadas y comprobar vista pública. | Antes de revelar, solo se presentan temáticas e información general autorizada. |
| CA-05.2 | El detalle no es legible desde Firestore para usuarios públicos mientras esté oculto. | Intentar leer retosPrivados con cuenta pública y verificar que el documento público no contiene detalle privado. | El detalle no es legible desde Firestore para usuarios públicos mientras esté oculto. |
| CA-05.3 | Al revelar, se muestran las instrucciones; al ocultar, desaparecen del contenido actual. | Revelar y ocultar desde admin; revisar otro teléfono y nuevas consultas de Nooby. | Al revelar, se muestran las instrucciones; al ocultar, desaparecen del contenido actual. |
| CA-05.4 | No se permite revelar instrucciones vacías. | Intentar revelar reto sin detalle. | No se permite revelar instrucciones vacías. |
| CA-05.5 | Se distinguen carga, vacío y error. | Probar colección vacía y conexión fallida. | Se distinguen carga, vacío y error. |

---

## SPEC-06 · Mapa del evento

- **Historia:** HU-06
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D4, D6, D19 / P4, P12, P16
- **Prioridad:** Imprescindible

### Historia de usuario

Como visitante, quiero localizar los cinco escenarios del evento sin compartir mi ubicación.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Mapa; src/componentes.js: PuntoMapa; src/datos.js: lugares; assets/mapa-campus.jpg.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-06.1 | Se muestran Casa Blanca, Salón Azul, Patio interno del Da Vinci, Calderón de la Barca y Shakespeare. | Comparar los cinco marcadores con el plano original y la leyenda. | Se muestran Casa Blanca, Salón Azul, Patio interno del Da Vinci, Calderón de la Barca y Shakespeare. |
| CA-06.2 | Tocar un marcador o su fila muestra el mismo lugar y sus actividades/avisos. | Seleccionar cada espacio desde ambas opciones. | Tocar un marcador o su fila muestra el mismo lugar y sus actividades/avisos. |
| CA-06.3 | Morado identifica espacio, verde actividad en curso y ámbar aviso urgente; estados también expresados con texto. | Marcar actividad y publicar aviso urgente vinculado al lugar. | Morado identifica espacio, verde actividad en curso y ámbar aviso urgente; estados también expresados con texto. |
| CA-06.4 | Ampliar conserva la alineación de marcadores y no recorta información esencial. | Ampliar mapa y desplazarse hasta Shakespeare. | Ampliar conserva la alineación de marcadores y no recorta información esencial. |
| CA-06.5 | No solicita GPS; si falla la imagen, la lista sigue disponible y se indica el fallo. | Denegar permisos de ubicación y simular error de recurso; comprobar lista y mensaje. | No solicita GPS; si falla la imagen, la lista sigue disponible y se indica el fallo. |
| CA-06.6 | Las actividades y avisos asociados se actualizan con Firestore. | Cambiar actividad en otro teléfono y revisar el marcador. | Las actividades y avisos asociados se actualizan con Firestore. |

---

## SPEC-07 · Auspiciantes y métricas

- **Historia:** HU-07
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D16, D17, D18 / P9, P10; A7
- **Prioridad:** Imprescindible

### Historia de usuario

Como visitante, quiero conocer a las marcas y consultar sus descripciones; como organización, quiero medir su visibilidad.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Aliados; src/componentes.js: TarjetaAliado; App.js: abrirFicha; src/datos.js: marcas, registrarVista; firestore.rules: vistas.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-07.1 | Existe el encabezado Conoce nuestros auspiciantes y espacio descriptivo por marca. | Abrir Aliados y comprobar textos y enlaces sin pasos innecesarios. | Existe el encabezado Conoce nuestros auspiciantes y espacio descriptivo por marca. |
| CA-07.2 | El listado respeta la versión del PRD aprobada y distingue ejemplos de contenido confirmado. | Comparar con D16; documentar aprobación del cambio NTT DATA/Supabase frente a NTT Data/Cursor/Super. | El listado respeta la versión del PRD aprobada y distingue ejemplos de contenido confirmado. |
| CA-07.3 | La fuente de contenido cumple la exigencia Firestore de la entrega. | Editar documento de prueba y observar actualización de la app; actualmente marcas es un arreglo local. | La fuente de contenido cumple la exigencia Firestore de la entrega. |
| CA-07.4 | Una apertura de ficha incrementa el contador agregado correspondiente sin exponer datos de participantes. | Abrir ficha dos veces y revisar vistas/{id}; probar reglas y acordar métrica si se elimina la ficha. | Una apertura de ficha incrementa el contador agregado correspondiente sin exponer datos de participantes. |
| CA-07.5 | Carga, vacío y error tienen respuesta visible. | Probar colección sin marcas y fallo de red. | Carga, vacío y error tienen respuesta visible. |

---

## SPEC-08 · Perfiles de mentores

- **Historia:** HU-08
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D10, D15 / P7, P14; A4
- **Prioridad:** Segundo nivel; contacto puede esperar

### Historia de usuario

Como participante, quiero saber quién puede orientarme y cómo contactar a un mentor cuando se confirme el mecanismo.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Aliados; src/datos.js: mentores.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-08.1 | Cuando no hay mentores, mostrar un estado vacío cuidado con Nooby. | Vaciar colección y capturar pantalla. | Cuando no hay mentores, mostrar un estado vacío cuidado con Nooby. |
| CA-08.2 | Los perfiles publicados muestran nombre y especialidad; zona o contacto solo si se aprueba A4. | Cargar perfil autorizado de prueba y comprobar campos. | Los perfiles publicados muestran nombre y especialidad; zona o contacto solo si se aprueba A4. |
| CA-08.3 | La administración puede actualizar perfiles si se incorpora esa función al alcance. | Actualizar perfil en Firestore y comprobar vista pública. | La administración puede actualizar perfiles si se incorpora esa función al alcance. |
| CA-08.4 | No inventar datos de contacto; comunicar error de carga. | Probar mentor sin contacto y simular fallo de red. | No inventar datos de contacto; comunicar error de carga. |

---

## SPEC-09 · Anuncios en tiempo real

- **Historia:** HU-09
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D10, D11, D12, D13 / P14, P15
- **Prioridad:** Imprescindible

### Historia de usuario

Como participante, quiero recibir los avisos generales de la organización sin consultar otros canales.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Avisos, AvisosAdmin; src/componentes.js: TarjetaAnuncio; src/datos.js: publicar, onSnapshot avisos.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-09.1 | Todos los usuarios ven el mismo aviso publicado sin segmentación ni programación. | Publicar desde admin y comparar dos teléfonos. | Todos los usuarios ven el mismo aviso publicado sin segmentación ni programación. |
| CA-09.2 | El aviso admite texto y, como máximo, una imagen; no vídeo. | Publicar texto; si se habilita imagen, probar visualización y rechazo de vídeo. La carga de imagen aún no está en el formulario. | El aviso admite texto y, como máximo, una imagen; no vídeo. |
| CA-09.3 | Los urgentes se muestran primero con etiqueta visible. | Publicar uno normal y uno urgente y revisar orden. | Los urgentes se muestran primero con etiqueta visible. |
| CA-09.4 | Sin avisos se muestra Nooby y un mensaje; carga/error se indican. | Vaciar colección y simular red fallida. | Sin avisos se muestra Nooby y un mensaje; carga/error se indican. |
| CA-09.5 | Solo administración escribe los avisos. | Intentar escritura pública mediante reglas; debe denegarse. | Solo administración escribe los avisos. |

---

## SPEC-10 · Perfil y cierre de sesión

- **Historia:** HU-10
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D3, D8, D21 / P4, P11, P13; S2
- **Prioridad:** Segundo nivel incorporado

### Historia de usuario

Como usuario, quiero consultar mis datos de registro y cerrar sesión.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Perfil; src/datos.js: salir; App.js: BotonPerfil.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-10.1 | Se muestran únicamente nombre, teléfono y correo propios. | Registrar usuario de prueba y comparar los datos. | Se muestran únicamente nombre, teléfono y correo propios. |
| CA-10.2 | Cerrar sesión vuelve al acceso y no deja visible el perfil anterior. | Cerrar sesión y acceder con otro usuario. | Cerrar sesión vuelve al acceso y no deja visible el perfil anterior. |
| CA-10.3 | Al volver a iniciar sesión se recupera el perfil correcto sin duplicar registros. | Reiniciar app y autenticar cuenta existente; revisar UID y Firestore. | Al volver a iniciar sesión se recupera el perfil correcto sin duplicar registros. |
| CA-10.4 | Un fallo al recuperar perfil tiene mensaje y opción de reintentar. | Simular error de lectura. | Un fallo al recuperar perfil tiene mensaje y opción de reintentar. |

---

## SPEC-11 · Política de privacidad

- **Historia:** HU-11
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D3, D4, D21 / P4, P11; A8
- **Prioridad:** Imprescindible

### Historia de usuario

Como visitante, quiero conocer qué datos se guardan antes de registrarme.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Privacidad, Registro; firestore.rules: registros.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-11.1 | La política es accesible antes del registro y permite volver. | Abrir Consultar privacidad desde el acceso. | La política es accesible antes del registro y permite volver. |
| CA-11.2 | Explica finalidad de datos y métricas y que no se rastrea ubicación. | Revisar texto y permisos de la app. | Explica finalidad de datos y métricas y que no se rastrea ubicación. |
| CA-11.3 | Distingue modo local de servidor y no promete retención no acordada. | Comparar textos con comportamiento y confirmar A8 con organización. | Distingue modo local de servidor y no promete retención no acordada. |
| CA-11.4 | Los datos personales no están disponibles a otros participantes. | Probar lecturas cruzadas y reglas de acceso. | Los datos personales no están disponibles a otros participantes. |

---

## SPEC-12 · Panel administrativo móvil

- **Historia:** HU-12
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D9, D10, D11 / P14, P15; A9
- **Prioridad:** Ampliación del alcance: panel móvil en lugar de web

### Historia de usuario

Como administrador, quiero gestionar agenda, retos y avisos desde una vista reservada.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/pantallas.js: Admin, AgendaAdmin, RetosAdmin, AvisosAdmin; src/datos.js: ingresarAdmin y mutaciones; firestore.rules.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-12.1 | El acceso administrativo no aparece como botón público; la pulsación larga del logo abre el formulario en esta versión. | Mantener logo 1,5 s y verificar acceso con cuenta válida. | El acceso administrativo no aparece como botón público; la pulsación larga del logo abre el formulario en esta versión. |
| CA-12.2 | Una cuenta pública no puede acceder a funciones ni escribir mediante Firestore. | Probar credenciales incorrectas, cuenta pública y reglas de escritura. | Una cuenta pública no puede acceder a funciones ni escribir mediante Firestore. |
| CA-12.3 | Permite agregar, borrar y marcar actividades en curso, con validación de fecha, hora y lugar. | Crear actividad de prueba, marcar AHORA y borrar; verificar ambos teléfonos. | Permite agregar, borrar y marcar actividades en curso, con validación de fecha, hora y lugar. |
| CA-12.4 | Permite guardar instrucciones privadas y revelar/ocultar retos. | Guardar, revelar y ocultar; revisar vista pública y colección privada. | Permite guardar instrucciones privadas y revelar/ocultar retos. |
| CA-12.5 | Publica avisos normales/urgentes y puede asociar lugar. | Publicar ambos tipos y revisar mapa/avisos. | Publica avisos normales/urgentes y puede asociar lugar. |
| CA-12.6 | Si se exige editar actividades existentes y gestionar mentores, incorporar controles específicos. | Editar título/hora de actividad sin duplicarla y actualizar mentor; no disponible en ZIP revisado. | Si se exige editar actividades existentes y gestionar mentores, incorporar controles específicos. |
| CA-12.7 | Confirma escrituras exitosas y muestra fallos sin anunciar éxito falso. | Forzar denegación de reglas o desconexión. | Confirma escrituras exitosas y muestra fallos sin anunciar éxito falso. |

---

## SPEC-13 · Asistente Nooby

- **Historia:** HU-13
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** Propuesta del equipo (sin decisión directa); relacionado con D6, D20 / P12, P17
- **Prioridad:** Ampliación propuesta; registrar en Supuestos y tabla de cambios

### Historia de usuario

Como participante, quiero preguntar a Nooby por información publicada sin recorrer múltiples pantallas.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/NoobyChat.js; src/noobyRespuestas.js: responderNooby; App.js.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-13.1 | Nooby de fuego aparece en una franja pequeña por encima de la navegación, sin tapar contenido. | Abrir cada pestaña pública y comprobar que el lanzador no invade tarjetas ni barra. | Nooby de fuego aparece en una franja pequeña por encima de la navegación, sin tapar contenido. |
| CA-13.2 | El chat abre, cierra y permite preguntas escritas y sugerencias; una entrada vacía no se envía. | Abrir chat, pulsar Agenda, escribir pregunta, borrar texto y cerrar. | El chat abre, cierra y permite preguntas escritas y sugerencias; una entrada vacía no se envía. |
| CA-13.3 | Responde agenda, actividad actual, retos, mapa, avisos, aliados y mentores usando los datos disponibles. | Preguntar por Salón Azul, sábado, aviso urgente, Marketing y mentores; comparar con datos. | Responde agenda, actividad actual, retos, mapa, avisos, aliados y mentores usando los datos disponibles. |
| CA-13.4 | No devuelve instrucciones privadas aunque el contexto del administrador las contenga. | Pasar reto oculto con detalle de prueba a responderNooby; comprobar que no aparece en respuesta. | No devuelve instrucciones privadas aunque el contexto del administrador las contenga. |
| CA-13.5 | Una consulta nueva refleja cambios publicados; no inventa horarios o contenidos ausentes. | Actualizar agenda en servidor y volver a preguntar; consultar tema desconocido y comprobar respuesta de límite. | Una consulta nueva refleja cambios publicados; no inventa horarios o contenidos ausentes. |
| CA-13.6 | Sin red o con datos cargando indica que la información puede no estar actualizada. | Simular cargando/errorRed y consultar agenda. | Sin red o con datos cargando indica que la información puede no estar actualizada. |
| CA-13.7 | No utiliza API generativa ni transmite conversaciones a terceros. | Inspeccionar imports y llamadas de red del módulo; confirmar que responderNooby es una función local. | No utiliza API generativa ni transmite conversaciones a terceros. |

---

## SPEC-14 · Información pública de jueces

- **Historia:** HU-14
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D14 / P6; A5
- **Prioridad:** Segundo nivel; pendiente

### Historia de usuario

Como participante, quiero conocer los perfiles públicos de los jueces cuando estén disponibles.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

No hay pantalla específica en el ZIP revisado; ubicación pendiente A5.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-14.1 | Mientras no exista información confirmada, presentar estado vacío con Nooby en el destino aprobado. | Abrir sección o subsección acordada y comprobar mensaje. | Mientras no exista información confirmada, presentar estado vacío con Nooby en el destino aprobado. |
| CA-14.2 | Solo se muestran foto, nombre y credenciales o lugar de trabajo. | Cargar perfil de ejemplo marcado como tal y revisar campos. | Solo se muestran foto, nombre y credenciales o lugar de trabajo. |
| CA-14.3 | No se exponen teléfonos ni correos de jueces. | Inspeccionar UI y documentos públicos de Firestore. | No se exponen teléfonos ni correos de jueces. |
| CA-14.4 | La sección indica carga y error si usa datos remotos. | Simular demora y fallo de consulta. | La sección indica carga y error si usa datos remotos. |

---

## SPEC-15 · Integración y calidad transversal

- **Historia:** HU-15
- **Equipo:** Joel Castillo e Ian Cordero
- **Trazabilidad:** D1–D4, D9–D13, D18, D21; PRD §7; DESIGN.md §2, §6, §7; consigna final
- **Prioridad:** Requisito transversal

### Historia de usuario

Como equipo, queremos una aplicación reproducible, segura y coherente con el sistema de diseño.

### Referencias

- [PRD v1.0](../prd/interact2hack.md)
- [Respuestas del cliente](../cliente/respuestas.md)
- [Sistema de diseño](../../DESIGN.md)

### Implementación de referencia

src/firebase.js; firestore.rules; src/tema.js; src/componentes.js; README.md; .gitignore.

### Criterios de aceptación y verificación

| ID | Criterio de aceptación | Verificación | Resultado esperado |
| --- | --- | --- | --- |
| CA-15.1 | La configuración sale de .env; .env.example tiene solo marcadores y .gitignore excluye .env. | Revisar archivos y ejecutar git check-ignore .env; comprobar que no se suben secretos. | La configuración sale de .env; .env.example tiene solo marcadores y .gitignore excluye .env. |
| CA-15.2 | El registro usa Authentication y las secciones MVP consumen Firestore conforme al alcance; no se confunden datos de prueba y reales. | Verificar documentos y listeners, probar dos teléfonos, marcar datos de ejemplo en README. | El registro usa Authentication y las secciones MVP consumen Firestore conforme al alcance; no se confunden datos de prueba y reales. |
| CA-15.3 | Las reglas restringen escrituras administrativas y datos privados. | Ejecutar pruebas de reglas con usuario público, admin y sin sesión; verificar cuenta admin autorizada. | Las reglas restringen escrituras administrativas y datos privados. |
| CA-15.4 | Los tokens de color, espacio y tipografía se centralizan en src/tema/ y corresponden a DESIGN.md. | Inspeccionar imports y sustituir valores visuales directos innecesarios, incluido NoobyChat. | Los tokens de color, espacio y tipografía se centralizan en src/tema/ y corresponden a DESIGN.md. |
| CA-15.5 | Controles de al menos 44, contraste de texto 4,5:1 y estado no dependiente solo del color. | Medir controles, revisar contraste y probar etiquetas accesibles. | Controles de al menos 44, contraste de texto 4,5:1 y estado no dependiente solo del color. |
| CA-15.6 | Las pantallas dependientes de datos muestran carga, vacío con Nooby y error con acción comprensible. | Simular los tres estados por sección y capturar. | Las pantallas dependientes de datos muestran carga, vacío con Nooby y error con acción comprensible. |
| CA-15.7 | La app arranca en Expo Go con dependencias compatibles. | Instalar desde repositorio limpio y ejecutar npx expo start -c; verificar teléfono. | La app arranca en Expo Go con dependencias compatibles. |
