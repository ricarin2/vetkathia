---
name: VetKathia
version: "0.2"
description: "Sistema visual de VetKathia: nutrición natural veterinaria online para perros y gatos, con foco en senior. Papel cálido como fondo, titulares en Inter 800 compacta, lectura en Inter y un único rosa de acción para el paso que importa."
source: "Tokens tomados de src/styles/globals.css y src/components/ui/* (repo ricarin2/vetkathia). Documento propio de la marca."

colors:
  background: "#fff9f6"      # --color-vetkathia-background · fondo por defecto
  surface: "#fff5f0"         # --color-vetkathia-surface · bandas alternas, hover suave
  cream: "#fffdfb"           # --color-vetkathia-cream · Card warm, Section cream, Button secondary
  white: "#ffffff"           # --color-vetkathia-white · tarjetas elevadas e inputs
  primary: "#e83e73"         # --color-vetkathia-primary · acción principal
  primary-dark: "#be185d"    # --color-vetkathia-primary-dark · hover, foco, texto de énfasis, errores
  accent: "#ff8fb1"          # --color-vetkathia-accent · solo decorativo
  text: "#3b2724"            # --color-vetkathia-text · titulares y cuerpo
  muted: "#7a625c"           # --color-vetkathia-muted · texto secundario
  border: "#eadbd2"          # --color-vetkathia-border · bordes y divisores

typography:
  display:
    family: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    weights: [800]
    letter-spacing: "-0.03em a -0.035em"
  logo:
    family: "'Cormorant Garamond', 'Playfair Display', Georgia, serif"
    weights: [600]
  body:
    family: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    weights: [400, 500, 600, 700]
  scale:
    display-hero: { size: "clamp(2.5rem, 6vw, 4rem)", weight: 800, line-height: 1.05, font: display }
    heading-lg:   { size: "1.95rem → 3rem", weight: 800, line-height: 1.15, font: display }
    heading-md:   { size: "1.85rem → 2.5rem", weight: 800, line-height: 1.15, font: display }
    heading-sm:   { size: "1.55rem → 2rem", weight: 800, line-height: 1.2, font: display }
    body-lg:      { size: "1.125rem", weight: 400, line-height: 2rem, font: body }
    body:         { size: "1rem", weight: 400, line-height: 1.75rem, font: body }
    body-sm:      { size: "0.875rem", weight: 400, line-height: 1.5rem, font: body }
    label:        { size: "0.875rem", weight: 600, line-height: 1.25rem, font: body }
    button:       { size: "1rem", weight: 600, font: body }

rounded:
  input: "1rem"        # rounded-2xl
  card: "1.65rem"      # Card
  pill: "9999px"       # botones y badges

spacing:
  section-normal: "py-14 / sm:py-20 / lg:py-24"
  section-compact: "py-10 / sm:py-14 / lg:py-16"
  container-x: "px-5 / sm:px-8 / lg:px-10"
  container-max: "max-w-6xl (por defecto), max-w-3xl para lectura"

shadows:
  soft: "0 18px 54px rgb(59 39 36 / 0.07)"
  card: "0 10px 28px rgb(59 39 36 / 0.045)"
---

# VetKathia — DESIGN.md

> Documento propio de la marca. No es copia de ningún DESIGN.md de otra empresa.
> Si este archivo y `src/styles/globals.css` difieren, manda `globals.css`.

## 1. Idea

La web tiene que sentirse como **la consulta tranquila de una veterinaria de confianza**, no como una startup ni como una tienda. Papel cálido, mucho aire, titulares claros y gruesos y texto muy legible. El color se gasta en un solo sitio: el botón que lleva al siguiente paso.

Qué tiene que entender el cliente en cada pantalla, en este orden:
1. Qué hace VetKathia.
2. Para quién es (perros y gatos, sobre todo senior).
3. Cómo funciona.
4. Qué recibe.
5. Qué tiene que hacer ahora.

El diseño viene después de eso. Si una sección no ayuda a responder una de esas cinco preguntas, sobra.

## 2. Color

**Papel cálido como estado de reposo.** El fondo por defecto es `background` (#FFF9F6), no blanco. El blanco se reserva para lo que está "encima": tarjetas e inputs.

**Un solo color de acción.** El rosa no se usa para fondos ni bandas: ni franjas de datos, ni pegatinas, ni bloques de cierre. Solo botón de reservar, enlaces y el subrayado de la palabra clave del titular.

**Un solo botón de acción.** La acción principal de la vista ("Reservar valoración") se rellena con `primary-dark` (#BE185D) y texto blanco, con un halo de sombra en `primary` (#E83E73). Una por pantalla. `primary` queda para acentos gráficos, logotipo e indicadores; no lleva texto blanco pequeño.

**El rosa oscuro también hace el trabajo fino.** `primary-dark` (#BE185D) para anillo de foco, enlaces, texto destacado y mensajes de error.

**El marrón es el texto.** `text` (#3B2724) para titulares y cuerpo; `muted` (#7A625C) para lo secundario. Nunca negro puro.

**El acento es decoración.** `accent` (#FF8FB1) solo en ilustración o detalles. No sirve para texto: su contraste sobre el fondo es 2,05:1.

### Contraste (medido)

| Combinación | Ratio | Uso permitido |
|---|---|---|
| `text` sobre `background` | 13,4:1 | Todo |
| `muted` sobre `background` | 5,4:1 | Texto normal |
| `primary-dark` sobre `background` | 5,8:1 | Texto normal y enlaces |
| Blanco sobre `primary-dark` | 6,0:1 | Botones a cualquier tamaño |
| Blanco sobre `primary` | 3,9:1 | Solo texto grande (≥ 24 px, o ≥ 19 px en negrita) |
| `primary` sobre `background` | 3,8:1 | Solo texto grande o elementos gráficos |
| `accent` sobre `background` | 2,1:1 | Nunca para texto |

**Decisión aplicada:** el texto blanco de 16 px sobre `primary` daba 3,9:1 (no llega al 4,5:1 de WCAG AA), así que los botones y chips con texto blanco usan `primary-dark` (6,0:1).

## 3. Tipografía

- **Titulares (toda la web):** Inter 800, interletra ajustada (`tracking-[-0.03em]` a `-0.035em`), con una palabra clave en `primary-dark` cuando ayude. Decisión de Ricardo (14/12/2026) para que la web se vea más directa y menos "hecha por IA". `SectionHeading` aplica este estilo en sus dos variantes.
- **Cormorant Garamond** queda solo para el logotipo "VetKathia" del header y del footer.
- **Lectura y UI:** Inter 400–600 (licencia libre OFL).
- No hay ninguna tipografía de pago en el sistema. Si en algún momento se quisiera un serif más contrastado al estilo editorial, las alternativas libres son Fraunces o Newsreader, pero **no hace falta cambiar**.
- La serif (solo logotipo) nunca se usa para párrafos ni títulos.
- Interlineado de lectura generoso (1,75), líneas de 60–75 caracteres (`max-w-2xl`/`max-w-3xl`).

**Decisión aplicada:** todos los titulares en Inter 800 (ver arriba).

## 4. Composición y ritmo

- **El blanco es estructura.** Secciones con aire vertical (`py-14 → py-24`), como capítulos. No comprimir para "meter más".
- **Alternar superficies con calma:** `background` → `surface` → `background`. Sin bandas oscuras, rosas ni degradados fuertes.
- **Móvil primero:** se diseña a 390 px y se comprueba a 360 px; el escritorio solo gana columnas, no más elementos.
- **Una idea por sección,** con un titular que se entienda solo.
- **Mobile-first:** en móvil todo a una columna, CTA a ancho completo y barra fija inferior (`MobileStickyCTA`).
- **Fotos reales y propias** (Kathia, pacientes con consentimiento) por encima de ilustraciones genéricas. Mientras no las haya, placeholders discretos, nunca imágenes de stock con copyright.

## 5. Formas y profundidad

- **Botones y badges:** píldora (`rounded-full`).
- **Tarjetas:** `1.65rem` de radio, borde fino `border` al 55 % y sombra `card` muy suave.
- **Inputs:** `1rem` de radio, 48 px de alto mínimo, fondo blanco.
- **Sombras** cálidas (tono marrón al 4–7 %), nunca grises ni duras.

## 6. Componentes

### Botones (`src/components/ui/button.tsx`)

| Variante | Aspecto | Cuándo |
|---|---|---|
| `primary` | Relleno `primary-dark`, texto blanco, halo rosa suave que crece en hover | La acción principal. Una por vista. |
| `secondary` | Fondo crema `#FFFDFB`, texto marrón, anillo fino | Acción alternativa junto a la principal |
| `outline` | Fondo blanco, borde `border`; hover con texto `primary-dark` | Acciones de menor peso en tarjetas |
| `ghost` | Sin fondo; hover `surface` | Navegación, acciones terciarias |

Tamaños: `sm` 44 px, `md` 48 px, `lg` 56 px de alto. Todos cumplen el mínimo táctil de 44 px.
Estados: foco con contorno de 3 px `primary-dark`; deshabilitado al 55 % de opacidad; carga con spinner y `aria-busy`.

### Tarjetas (`Card`)

Tres tonos: `default` (blanco), `warm` (crema), `highlight` (borde rosa y sombra `soft`, solo para el plan recomendado). Evitar filas de tarjetas idénticas: si hay tres pasos, mejor una lista numerada o una línea de tiempo que tres cajas iguales.

### La ficha

Motivo propio de la marca, inspirado en una historia clínica en papel: filas separadas por líneas finas (`border`, la primera en `text`), etiqueta pequeña en `muted` a la izquierda y el dato en semibold a la derecha. Sustituye a chips, tarjetas con icono y bandas de datos. Se usa en la valoración, /planes, /contratar, /gracias y «Para quién es».

### Encabezados de sección (`SectionHeading`)

Titular en Inter 800 + párrafo en `muted`. La etiqueta superior (`eyebrow`) es opcional: va en tamaño normal, sin mayúsculas, en `primary-dark`. Usarla solo donde oriente de verdad (por ejemplo "Planes" o "Preguntas frecuentes"), no en cada sección.

### Formularios (`Input`, `Select`, `Textarea`, `Checkbox`)

Etiqueta visible encima, ayuda debajo en `muted`, error en `primary-dark` con texto que diga qué hacer. Nunca un éxito falso: si el envío falla, se dice.

## 7. Movimiento

Sutil y opcional: aparición de secciones con 6 px de desplazamiento y fundido de 500 ms; botones que suben 2 px en hover. Todo se desactiva con `prefers-reduced-motion`.

## 8. Sí / No

### Sí
- Fondo `background` por defecto; blanco solo para lo elevado.
- Un único botón `primary` por vista, con verbo claro ("Reservar valoración").
- Titulares en Inter 800 compacta, lectura en Inter.
- Mucho aire entre secciones; una idea por bloque.
- Fotos reales con consentimiento; texto alternativo descriptivo.
- Copy cercano y profesional: "Natural no significa improvisado", "Depende del caso", "Antes de cambiar, revisa".

### No
- No usar `accent` para texto ni `primary` para decorar.
- No girar fotos ni poner etiquetas o pegatinas encima.
- No usar ilustraciones genéricas o hechas con IA en lugar de fotos reales.
- No repetir tarjetas idénticas con sombra gris en serie.
- No poner etiquetas en mayúsculas encima de cada titular.
- No usar degradados morados, glassmorphism ni plantillas genéricas.
- No usar negro puro ni grises fríos.
- No prometer curas ni resultados; no afirmar servicios no confirmados.
- No copiar el DESIGN.md, los textos ni la tipografía de otra marca.

## 9. Pendiente

1. Quedan etiquetas tipo chip (`Badge`) en páginas secundarias (sobre mí, casos, legales). Revisarlas una a una.
2. Fotos reales de pacientes (con permiso) y una segunda foto de Kathia en contexto.
