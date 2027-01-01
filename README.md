# VetKathia Web

VetKathia Web es la web comercial de VetKathia, una marca personal veterinaria
especializada en nutrición natural para perros y gatos.

El objetivo es convertir tráfico de Instagram, TikTok, YouTube Shorts, Facebook
Reels, Google y búsquedas en IA en contratación online de servicios de nutrición
veterinaria: la persona entiende el servicio, compara los planes, reserva una
valoración inicial, paga con tarjeta en Cal.com y completa el cuestionario
nutricional antes de la cita.

La comunicación debe mantener un tono premium, cálido, profesional y sin claims
médicos agresivos. No se comunica revisión gratuita previa.

## Flujo Actual

```txt
tráfico externo -> home/planes -> valoración inicial de 60 min -> Cal.com (pago con tarjeta)
-> cuestionario Formspree -> videocita -> recomendación manual del siguiente plan
```

La web muestra planes y precios antes del cuestionario. El cuestionario recoge
la información inicial del caso una vez contratado el servicio y permite
preparar la valoración, el plan de alimentación o el acompañamiento que
corresponda.

## Flujo De Contratación Online

1. La persona llega desde redes sociales, Google, buscadores o IA.
2. Entiende qué hace VetKathia y compara los planes.
3. Reserva la Valoración Nutricional inicial de 60 minutos por 59 €.
4. Elige horario y paga con tarjeta dentro de Cal.com.
5. Completa el cuestionario nutricional con Formspree al menos 24 horas antes
   de la cita.
6. Recibe la valoración y, si procede, una recomendación manual de Plan
   Personalizado o Acompañamiento.
7. Si avanza en los 30 días siguientes a la videollamada, Kathia le envía por
   email el enlace para pagar solo la diferencia (ver «Planes y precios»). Quien
   aún no la ha hecho puede reservar un plan directamente en Cal.com por su
   precio total, que incluye la videollamada de valoración.

Cal.com se activa mediante variables de entorno. Si faltan su URL o los textos
legales, la web debe mostrar un estado claro de configuración y no simular una
reserva correcta. No se deben pedir ni procesar datos de pago directamente en
React. Stripe permanece preparado internamente para una futura reactivación.

Si se usa Payment Links, el cliente solo redirige a URLs públicas configuradas
por plan. Si se usa Checkout Sessions, el cliente inicia el checkout con
`POST /api/create-checkout-session`, que resuelve el Price ID en servidor y
devuelve la URL alojada de Stripe. En ese modo, el cumplimiento real del
servicio depende del webhook `POST /api/stripe-webhook`, no de la página de
éxito.

## Planes Y Precios

Fuente única: `src/data/plans.ts` (todo importe de la web se lee de ahí). Precio
final por animal, sin cargos adicionales; no se anuncia IVA.

| Servicio | Total | Si ya pagó la valoración |
| --- | --- | --- |
| Valoración Nutricional (60 min) | 59 € | — |
| Plan Personalizado | 109 € | 50 € más |
| Plan con Acompañamiento | 149 € | 90 € más |
| Plan con patología leve | 189 € | 130 € más |
| Plan con patología compleja | desde 229 € (cerrado tras la valoración) | desde 170 € más |
| Revisión puntual (pago único) | 49 € | — |

La valoración sube a 69 € tras 10 valoraciones pagadas o 5 reseñas públicas, lo
primero que ocurra (decisión de Ricardo, 16/12/2026).

## Stack

- React + Vite
- TypeScript
- Tailwind CSS
- React Router
- React Hook Form
- Zod
- Lucide React

Three.js no está activo en la versión actual. Se sustituyó por un fondo CSS ligero
para evitar peso innecesario en un detalle decorativo.

## Comandos

Entorno validado:

- Node.js `v25.9.0`.
- pnpm `11.0.6`, fijado en `package.json` con `packageManager`.

Instalación limpia recomendada:

```bash
rm -rf node_modules
pnpm install --frozen-lockfile
```

Instalar dependencias en desarrollo:

```bash
pnpm install
```

Desarrollo local:

```bash
pnpm dev
```

Build de producción:

```bash
pnpm build
```

Preview del build:

```bash
pnpm preview
```

Lint:

```bash
pnpm lint
```

No subas ni empaquetes `node_modules`. Está ignorado en `.gitignore`, pero los
ZIPs futuros deben generarse desde el repositorio limpio y reconstruir
dependencias con `pnpm install --frozen-lockfile`.

## Estructura De Carpetas

```txt
public/
  favicon.svg
  llms.txt
  robots.txt
  sitemap.xml
  fonts/            Inter y Cormorant Garamond (woff2 propios)
  images/           fotos en WebP (varios anchos), logos y og-vetkathia.jpg

src/
  components/
    common/
    forms/
    layout/
    sections/
    ui/
  data/
  hooks/
  lib/
  pages/
  routes/
  styles/
```

Carpetas principales:

- `src/components/ui`: componentes base reutilizables.
- `src/components/layout`: header, footer, navegación móvil y layout principal.
- `src/components/common`: piezas compartidas como SEO, JSON-LD y Calendly.
- `src/pages`: páginas de cada ruta.
- `src/routes`: configuración de React Router.
- `src/data`: contenido estructurado para planes, FAQs, home y legales.
- `src/lib`: validación, envío de formulario, integraciones y tracking.
- `src/hooks`: hooks de microanimaciones.
- `src/styles`: estilos globales y tokens visuales.

## Variables De Entorno

```bash
VITE_SITE_URL=
VITE_CONTACT_EMAIL=hola@vetkathia.com
VITE_FORMSPREE_ENDPOINT=

# Current launch: paid initial assessment booked through Cal.com (card payment).
VITE_CAL_COM_ENABLED=false
VITE_CAL_COM_BOOKING_URL=

VITE_CHECKOUT_ENABLED=
VITE_CHECKOUT_MODE=payment_links
VITE_STRIPE_PAYMENT_LINK_VALUATION=
VITE_STRIPE_PAYMENT_LINK_PERSONALIZED=
VITE_STRIPE_PAYMENT_LINK_ACCOMPANIMENT=

VITE_CALENDLY_URL_VALUATION=
VITE_CALENDLY_URL_PERSONALIZED=
VITE_CALENDLY_URL_ACCOMPANIMENT=

VITE_LEGAL_CONTENT_READY=
VITE_REQUIRE_PAYMENT_BEFORE_FORM=true
VITE_CALENDLY_ENABLED=
VITE_CALENDLY_EMBED_MODE=inline
VITE_ANALYTICS_ENABLED=false

# Optional client-side flag for Checkout Sessions mode.
VITE_CHECKOUT_API_URL=/api/create-checkout-session
VITE_CHECKOUT_SESSION_API_URL=/api/checkout-session
VITE_STRIPE_CONFIGURED=false

# Server-side only. Do not prefix these with VITE_.
LEGAL_CONTENT_READY=false
CHECKOUT_ENABLED=false
LEGAL_CONTACT_EMAIL=
CONTACT_EMAIL=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_PRICE_VALUATION=
STRIPE_PRICE_PERSONALIZED=
STRIPE_PRICE_ACCOMPANIMENT=
```

- `VITE_SITE_URL`: URL pública del sitio para SEO, atribución y retornos de
  integración.
- `VITE_CONTACT_EMAIL`: email público de contacto legal/operativo visible en
  el footer. El contacto actual es `hola@vetkathia.com`.
- `VITE_FORMSPREE_ENDPOINT`: endpoint futuro para enviar solicitudes a
  Formspree o a un backend propio.
- `VITE_CAL_COM_ENABLED` y `VITE_CAL_COM_BOOKING_URL`: activan el único
  evento de Cal.com para la valoración inicial de 60 minutos. El evento debe
  cobrar el precio de la valoración con tarjeta y redirigir a
  `/solicitar-valoracion?plan=valuation&source=calcom` tras la reserva. En los planes, `plan` es
  `personalized`, `accompaniment`, `pathology-mild` o `pathology-complex`.
- `VITE_CALENDLY_ENABLED`: activa la agenda online cuando vale `true`.
- `VITE_CALENDLY_URL_VALUATION`, `VITE_CALENDLY_URL_PERSONALIZED` y
  `VITE_CALENDLY_URL_ACCOMPANIMENT`: URLs públicas de Calendly por plan.
- `VITE_CHECKOUT_ENABLED`: activa el flujo de checkout cuando vale `true`.
- `VITE_CHECKOUT_MODE`: usar `payment_links` para Stripe Payment Links o
  `checkout_sessions` para crear sesiones desde backend/serverless.
- `VITE_STRIPE_PAYMENT_LINK_VALUATION`,
  `VITE_STRIPE_PAYMENT_LINK_PERSONALIZED` y
  `VITE_STRIPE_PAYMENT_LINK_ACCOMPANIMENT`: enlaces públicos de Stripe Payment
  Link por plan. No guardar URLs reales de producción en el repositorio.
- `VITE_CHECKOUT_API_URL`: endpoint serverless que crea la sesión de Stripe si
  se usa `checkout_sessions`.
- `VITE_CHECKOUT_SESSION_API_URL`: endpoint serverless público que consulta de
  forma mínima el estado de una Checkout Session después de volver desde
  Stripe. Usa `STRIPE_SECRET_KEY` solo en servidor y no devuelve payloads
  completos de Stripe.
- `VITE_STRIPE_CONFIGURED`: marcar como `true` solo cuando el endpoint de
  checkout y las variables server-side de Stripe estén configurados para
  `checkout_sessions`.
- `VITE_REQUIRE_PAYMENT_BEFORE_FORM`: puede exigir pago antes del formulario si
  vale `true`.
- `VITE_ANALYTICS_ENABLED`: bandera preparada para conectar analítica más
  adelante.
- `VITE_LEGAL_CONTENT_READY`: mantener en `false` hasta que las páginas legales
  estén completadas y revisadas. Aunque valga `true`, la contratación real se
  bloquea si faltan email/contacto, responsable, privacidad, condiciones de
  cancelación/reembolso o quedan marcadores `[COMPLETAR: ...]`.
- Solo se publican casos con `hasConsent: true` (permiso explícito de la familia).
- `CHECKOUT_ENABLED`: espejo server-side para permitir o bloquear la creación
  real de sesiones en `/api/create-checkout-session`.

Si `VITE_FORMSPREE_ENDPOINT` no existe, el formulario solo simula el envío en
desarrollo. En producción muestra un aviso de configuración y no redirige a
`/gracias` con un falso éxito.

## Stripe Futuro Y Datos Clínicos

En cliente solo se documentan y usan variables públicas `VITE_`. Las claves
secretas de Stripe deben vivir únicamente en servidor, funciones serverless o
backend propio, y nunca deben exponerse en Vite.

Variables server-side necesarias si se usa Stripe Checkout Sessions:

- `CHECKOUT_ENABLED`: espejo server-side para permitir o bloquear la creación
  real de sesiones en `/api/create-checkout-session`.
- `LEGAL_CONTENT_READY`: espejo server-side para bloquear Stripe en producción
  si las páginas legales no están completadas y revisadas.
- `LEGAL_CONTACT_EMAIL` o `CONTACT_EMAIL`: email/canal server-side de contacto
  legal si se quiere separar del valor público `VITE_CONTACT_EMAIL`.
- `STRIPE_SECRET_KEY`: clave secreta de Stripe.
- `STRIPE_WEBHOOK_SECRET`: secreto de firma del webhook.
- `STRIPE_PRICE_VALUATION`: Price ID de la Valoración Nutricional.
- `STRIPE_PRICE_PERSONALIZED`: Price ID del Plan Personalizado.
- `STRIPE_PRICE_ACCOMPANIMENT`: Price ID del Plan con Acompañamiento.

Stripe metadata no debe incluir datos clínicos del animal. Solo se permite
enviar identificadores comerciales y de atribución como `planKey`, `planName`,
UTMs, click IDs, landing page, referrer e identificador interno del intento de
checkout.

En Checkout Sessions, los precios no se envían desde cliente. Cada plan se
valida contra una allowlist en `/api/create-checkout-session` y se resuelve con
variables `STRIPE_PRICE_*` en servidor.

La página `/pago-completado` no debe usarse como fuente única de verdad. Si
recibe `session_id`, consulta `GET /api/checkout-session?session_id=...` para
mostrar “Pago confirmado” solo cuando Stripe devuelve `payment_status=paid`.
Si no se puede verificar, muestra “Pago finalizado en Stripe” y permite seguir
con el cuestionario sin afirmar confirmación operativa.

## Stripe CLI Y Webhooks

Con Stripe Payment Links, la confirmación del pago se revisa en Stripe Dashboard
o mediante automatizaciones externas de Stripe. Para fulfillment automatizado
con confirmación server-side, usar Checkout Sessions y webhook.

Para probar el webhook de Checkout Sessions en local con Vercel, ejecuta la app
con `vercel dev` y en otra terminal:

```bash
stripe listen --forward-to localhost:3000/api/stripe-webhook
```

Usa el `whsec_...` que devuelve Stripe CLI como `STRIPE_WEBHOOK_SECRET`.

Para disparar un evento de prueba:

```bash
stripe trigger checkout.session.completed
```

En Vercel, los handlers viven en `/api/create-checkout-session` y
`/api/stripe-webhook`. Si se despliega en Netlify, habrá que adaptar estos
handlers a Netlify Functions y mantener la lectura de raw body para verificar la
firma del webhook.

Cal.com debe recibir como máximo los datos necesarios para reservar. La
información clínica sensible debe enviarse por el cuestionario nutricional a Formspree,
endpoint propio o backend futuro.

## Rutas

- `/`
- `/planes`
- `/contratar`
- `/pago-completado`
- `/pago-cancelado`
- `/solicitar-valoracion`
- `/gracias`
- `/sobre-mi`
- `/casos`
- `/faq`
- `/aviso-legal`
- `/privacidad`
- `/cookies`
- `/condiciones`
- `/desistir`
- `/test-alimentacion`
- `/calculadora-edad-perro-gato`

## Qué No Está Implementado

- Backend clínico.
- Base de datos persistente de fulfillment. El webhook deja una abstracción
  `fulfillCheckoutSession(session)` preparada para email interno, base de datos
  futura o CRM.
- Área privada.
- Login.
- Ecommerce.
- Base de datos clínica.
- Automatizaciones avanzadas.

## Integraciones Preparadas

- Formulario listo para conectar a Formspree o backend propio.
- Reserva inicial en Cal.com mediante una URL pública configurable.
- Stripe Payment Links por plan mediante variables públicas
  `VITE_STRIPE_PAYMENT_LINK_*`.
- Stripe Checkout Sessions opcional con endpoint serverless en
  `api/create-checkout-session.ts`.
- Webhook de Stripe en `api/stripe-webhook.ts` para confirmar pagos si se usa
  Checkout Sessions.
- Capa de tracking neutral en `src/lib/analytics.ts`, preparada para Plausible,
  Google Analytics o PostHog.
- `src/lib/checkout.ts` redirige a Stripe desde cliente sin exponer claves
  secretas.

No se piden datos de pago dentro de la web. El pago inicial se hace con tarjeta
dentro de Cal.com.

## Assets Y Contenido

- La web usa imágenes propias/locales en `public/images/`, en WebP con varios
  anchos (`srcset`). `og-vetkathia.jpg` es la imagen para redes sociales.
- No se usan imágenes externas con copyright.
- No hay testimonios reales inventados.
- Las páginas legales están completas (`src/data/legal.ts`). Si se añade un
  marcador `[COMPLETAR: ...]`, la reserva se bloquea.

## Estados De Integración Y Fallbacks

`src/lib/integrations.ts` expone `getIntegrationStatus()` para centralizar el
estado de Cal.com, Stripe futuro, formulario y legales. La web debe fallar de forma
explícita:

- Sin Cal.com configurado: mostrar que la agenda se está preparando y no
  activar la reserva.
- Sin endpoint de formulario en producción: mostrar “El formulario no está
  configurado para recibir cuestionarios.” y no redirigir a `/gracias`.
- Con legales, contacto o políticas pendientes y checkout activo: bloquear pagos
  reales y mostrar un mensaje claro de configuración legal pendiente.

En desarrollo se pueden revisar pantallas con avisos visibles, pero los falsos
éxitos no deben existir en producción.

## Tests Manuales Del Funnel

- Sin Cal.com: deja vacío `VITE_CAL_COM_BOOKING_URL`. Verifica que
  `/contratar?plan=valuation` no activa la reserva y explica la configuración
  pendiente.
- Con Cal.com: activa `VITE_CAL_COM_ENABLED=true`, configura
  `VITE_CAL_COM_BOOKING_URL` y `VITE_LEGAL_CONTENT_READY=true`. Comprueba que
  la reserva abre Cal.com en una pestaña nueva y que el retorno con
  `?plan=valuation&source=calcom` desbloquea el cuestionario.
- Sin Form endpoint: deja vacío `VITE_FORMSPREE_ENDPOINT` y prueba build/preview
  en modo producción. El cuestionario debe bloquear el envío real y no llegar a
  `/gracias`.
- Legales pendientes: `VITE_CAL_COM_ENABLED=true`,
  `VITE_LEGAL_CONTENT_READY=false` y URL de Cal.com configurada. En producción
  el botón de reserva debe quedar bloqueado.
- Contacto o políticas pendientes: prueba con `VITE_LEGAL_CONTENT_READY=true`
  pero `VITE_CONTACT_EMAIL` vacío o marcadores `[COMPLETAR: ...]` en
  `src/data/legal.ts`. La contratación debe seguir bloqueada.
- Cuestionario enviado: con endpoint real configurado, envía un cuestionario y
  verifica la redirección a `/gracias?plan=...&questionnaire=sent`.
- Plan correcto: abre el cuestionario con cada `plan` (`valuation`,
  `personalized`, `accompaniment`, `pathology-mild`, `pathology-complex`).
  Lo que se envía debe llevar ese plan.
- Precios: si cambió alguno, tiene que ser el mismo en `/planes`, la portada,
  `/faq`, `public/llms.txt`, Cal.com y el PDF de planes.
- Test, calculadora y desistimiento: pruébalos en móvil. Si falla el envío, la
  web debe avisar y nunca dar por enviado lo que no llegó. No hagas envíos
  reales: simula la respuesta.
- Urgencia no aceptada: intenta enviar el cuestionario sin aceptar el aviso de
  urgencias. Debe mostrar validación y no enviar.
- Urgencia aceptada: acepta privacidad y urgencias. El envío solo debe avanzar
  si el endpoint de formulario está configurado o estás en desarrollo con aviso
  visible.

## Checklist Antes De Publicar

- Contacto visible configurado con `VITE_CONTACT_EMAIL` o canal legal
  equivalente revisado.
- Legales completos y revisados: responsable, privacidad, cookies, condiciones,
  cancelación, cambios y reembolso.
- Evento de Cal.com de 60 minutos con el precio de la valoración, pago con
  tarjeta y retorno al cuestionario de VetKathia.
- Formulario configurado con `VITE_FORMSPREE_ENDPOINT` o backend real.
- Build limpio con `pnpm lint` y `pnpm build`.
- Search Console configurado.
- Sitemap enviado.

## Despliegue

### Vercel

- Framework preset: `Vite`.
- Build command: `pnpm build`.
- Output directory: `dist`.
- Environment variables: añadir solo las necesarias.
- `scripts/prerender.mjs` genera un HTML por ruta (las públicas con contenido,
  las del embudo con la plantilla SPA) y `dist/404.html`, que Vercel sirve con
  estado 404 real para rutas desconocidas.

