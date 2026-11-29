# DESIGN.md · App Interact2Hack

Sistema de diseño de la app. Léelo antes de crear o modificar cualquier pantalla, componente o tema.

- **Para personas:** `docs/diseno/brand-board.html` muestra este mismo sistema.
- **Fuente de verdad de los valores (desde el Avance 3):** `src/tema/`. Este documento explica las decisiones.
- **Si algo no está aquí:** no lo inventes. Usa el componente o token más cercano y anota el hueco en "Decisiones pendientes".
- **Qué construir:** `docs/prd/interact2hack.md`.

## 1. Principios

1. **Una señal por pantalla.** El acento `acento` (lima) marca lo que pasa ahora o lo urgente. Nunca decora.
2. **Lo de ahora, primero.** La actividad en curso se ve sin desplazarse.
3. **Legible de pie y con poca luz.** Fondo oscuro, texto base de 16 y contraste mínimo de 4,5:1.
4. **Informa, no entretiene.** Agenda, retos, mapa, auspiciantes, mentores y anuncios; nada de gamificación (D6, D7).
5. **Nooby acompaña, no interrumpe.** Aparece en el splash y en los estados vacíos; nunca encima de información.

## 2. Tokens

Se exportarán desde `src/tema/index.ts` como `colores`, `espacio`, `radio`, `texto` y `toque`. Ningún archivo fuera de `src/tema/` escribe un color en hexadecimal ni un tamaño suelto.

### 2.1 Colores

| Token | Valor | Uso | Contraste |
| --- | --- | --- | --- |
| `colores.fondo` | `#050307` | Fondo de pantalla | — |
| `colores.superficie` | `#16101F` | Tarjetas, campos, barra de pestañas | — |
| `colores.seleccion` | `#281A3D` | Elemento seleccionado | `tinta` 16,1:1 |
| `colores.borde` | `#3A3048` | Separadores y borde de tarjetas | — |
| `colores.bordeControl` | `#8A7FA0` | Borde de campos y controles | 5,0:1 sobre superficie |
| `colores.tinta` | `#FFFFFF` | Texto principal | 18,6:1 sobre superficie |
| `colores.tintaSuave` | `#B8B2C4` | Texto secundario, lugar y ayudas | 9,0:1 sobre superficie |
| `colores.primario` | `#A46CFB` | Acción, enlaces, categorías | 5,4:1 sobre superficie |
| `colores.sobrePrimario` | `#0B0612` | Texto sobre `primario` y `acento` | 5,8:1 / 13,3:1 |
| `colores.acento` | `#5CF000` | La señal: "Ahora", urgente, pestaña activa | 13,6:1 sobre fondo |
| `colores.exito` / `exitoFondo` | `#4ADE80` / `#0F2A1A` | Confirmaciones | 8,8:1 |
| `colores.aviso` / `avisoFondo` | `#FFB020` / `#2B2008` | Sin conexión, datos desactualizados | 8,7:1 |
| `colores.error` / `errorFondo` | `#FF6B6B` / `#2B1214` | Errores | 6,3:1 |

Reglas:

- `acento` es fondo o borde con texto `sobrePrimario`, o un punto; no se usa como color de texto de párrafo ni en áreas grandes.
- Éxito, aviso y error son semánticos: solo para estado, siempre con texto y símbolo (✓, !, ✕).
- Solo modo oscuro.

### 2.2 Espacio

Base 4: `espacio.xs` 4 · `s` 8 · `m` 12 · `l` 16 · `xl` 24 · `xxl` 32. Margen lateral `l`; relleno de tarjeta `m`; entre tarjetas `s`; entre secciones `xl`.

### 2.3 Radio y borde

`radio.ninguno` 0 en botones, campos y tarjetas (regla del cliente). `radio.circulo` 999 solo en puntos del mapa y de la barra. Borde de 2, sin sombras.

### 2.4 Texto

Big Shoulders Display (títulos y horas) y Sora (todo lo demás), licencia SIL OFL. Se cargan con `expo-font`.

| Token | Tamaño / interlineado | Fuente y peso | Uso |
| --- | --- | --- | --- |
| `texto.titulo` | 32 / 32 | Big Shoulders 900, mayúsculas | Título de pantalla, uno por pantalla |
| `texto.hora` | 26 / 26 | Big Shoulders 700 | Hora y datos clave |
| `texto.subtitulo` | 22 / 24 | Big Shoulders 700, mayúsculas | Título de tarjeta |
| `texto.cuerpo` | 16 / 24 | Sora 400 | Texto general y campos |
| `texto.etiqueta` | 12 / 16 | Sora 600 | Categorías y marcas |
| `texto.nota` | 14 / 20 | Sora 400 | Lugar y ayudas |

Horas en 24 horas (`09:00`). Big Shoulders nunca va en párrafos.

### 2.5 Toque

`toque.minimo` 44: alto mínimo de botones, campos, pestañas y filas tocables.

## 3. Componentes

Viven en `src/components/`, con props en español y estilos que usan solo tokens.

### `Boton`
- Props: `texto`, `alPresionar`, `variante` (`'primario' | 'secundario' | 'texto'`), `deshabilitado?`, `cargando?`.
- Primario: fondo `primario`, texto `sobrePrimario`. Secundario: borde `primario`. Texto: solo color `primario`.
- Alto mínimo `toque.minimo`; `accessibilityRole="button"`.

### `CampoTexto`
- Props: `etiqueta`, `valor`, `alCambiar`, `error?`, `ayuda?`.
- Etiqueta arriba, borde `bordeControl`. Con error: borde y mensaje en `error` con "✕".

### `BarraPestanas`
- Cinco pestañas: Agenda, Retos, Mapa, Anuncios, Aliados.
- Activa: texto `tinta` y punto `acento` encima. Cada pestaña mide al menos 44.

### `TarjetaActividad`
- Props: `hora`, `titulo`, `lugar`, `estado` (`'pasada' | 'ahora' | 'proxima'`).
- Hora grande a la izquierda. `ahora`: borde `acento` y etiqueta "● AHORA". `pasada`: texto `tintaSuave`.

### `TarjetaReto`
- Props: `categoria`, `titulo`, `descripcion?`.
- Antes de revelarse, solo categoría y título (P3); cuándo se revela está en el punto abierto A3 del PRD.

### `TarjetaAnuncio`
- Props: `titulo`, `mensaje`, `imagen?`, `hora`, `urgente`.
- Urgente: borde izquierdo de 6 en `acento` y etiqueta "! URGENTE". Admite texto e imagen, nunca video (D13).

### `TarjetaAliado`
- Variante auspiciante: logo sobre fondo blanco, nombre y espacio para video o texto (D17).
- Variante mentor: foto, nombre, especialidad y zona. Juez: foto, nombre y credenciales; nunca teléfono ni correo (D14).

### `PuntoMapa`
- Círculo de 32 con número, fondo `primario`, texto `sobrePrimario`; zona tocable de 44.

### `AvisoConexion`
- Franja `avisoFondo` con "! Sin conexión · datos de las 02:40". `accessibilityRole="alert"`.

### `EstadoPantalla`
- Props: `tipo` (`'cargando' | 'vacio' | 'error'`), `mensaje`, `accion?`.
- Vacío: Nooby (alto 96) y mensaje. Error: mensaje y `Boton` "Reintentar". Cargando: bloques grises que respetan "reducir movimiento".

## 4. Pantallas

| Pantalla | Componentes |
| --- | --- |
| Splash | Logo y Nooby centrados sobre `fondo` |
| Registro | Logo, `CampoTexto` (nombre, teléfono, correo), `Boton` "Entrar" |
| Agenda | `TarjetaActividad` en lista, la actual primero; `AvisoConexion` si aplica |
| Retos | Lista de `TarjetaReto` |
| Mapa | Plano con `PuntoMapa` para los 5 escenarios y leyenda numerada |
| Auspiciantes y mentores | `TarjetaAliado` en dos secciones |
| Anuncios | `TarjetaAnuncio`, urgentes primero |
| Perfil | Datos del registro y `Boton` de texto "Cerrar sesión" |

Toda pantalla usa `colores.fondo`, margen lateral 16 y área segura arriba y abajo. Cada pantalla que depende de datos usa `EstadoPantalla` para cargar, vacío y error.

## 5. Logo y Nooby

- Archivos en `docs/diseno/marca/`, sin modificar: ni recolorear, ni deformar, ni redibujar.
- El logo va sobre `fondo` o `superficie` y mide al menos 120 de ancho; nunca sobre `acento` ni sobre fotos.
- Nooby mide al menos 96 de alto con 16 libres. Poses o modelo 3D propios, respetando esencia, rasgos y colores (D20).

## 6. Voz y textos

- Tuteo, frases cortas, verbo primero: "Busca el Salón Azul en el mapa."
- Un error dice qué pasó y qué hacer: "No pudimos cargar la agenda. Revisa tu conexión."
- Los vacíos invitan: "Todavía no hay anuncios. Te avisamos si pasa algo."
- Botones con la acción exacta: "Entrar", "Ver mapa". Nunca "Aceptar".
- Fechas como "19–21 de febrero de 2027" y miles con punto, si el cliente confirma las fechas (A1).

## 7. Accesibilidad

- Contraste mínimo de 4,5:1 en texto y 3:1 en bordes de controles; la tabla de colores lo cumple.
- Alto táctil mínimo de 44.
- Estados comunicados con texto y símbolo, no solo con color.
- Todo control tiene `accessibilityRole` y una etiqueta que se entiende sin ver la pantalla.
- Movimiento reducido: sin animaciones cuando el sistema lo pide.

## 8. Sí y no

| Sí | No |
| --- | --- |
| Lima para una sola señal por pantalla | Lima como fondo de áreas grandes o texto de párrafo |
| "● AHORA" en la actividad en curso | Una actividad resaltada solo con color |
| Esquinas rectas y bordes de 2 | Esquinas redondeadas, sombras o degradados |
| Nooby en el splash y en los vacíos | Nooby decorando tarjetas o tapando información |
| Reutilizar `Boton` y las tarjetas | Un `Pressable` con estilos nuevos en cada pantalla |
| Big Shoulders en títulos y horas | Big Shoulders en párrafos |

## 9. Decisiones pendientes

- Archivo de Nooby y sus poses (A10 del PRD).
- Cómo se ve y cuándo se revela el detalle de los retos (A3).
- Mecanismo de contacto con mentores (A4).
- Diseño final del mapa y si se explora realidad aumentada (P16).
- Carga de fuentes con `expo-font` en el Avance 3.
