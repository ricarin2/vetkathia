# CLAUDE.md — VetKathia

Web de VetKathia: nutrición natural veterinaria 100 % online para perros y gatos (España).
Live: https://www.vetkathia.com/ (https://vetkathia.vercel.app redirige aquí, ver `vercel.json`) · Repo: `ricarin2/vetkathia`, rama `main`.

Lee también `README.md` (setup, variables, estructura) y `DESIGN.md` (sistema visual).
El flujo actual es **Cal.com con pago con tarjeta (Cal Pay)**. Si el código contradice cualquier documento, manda el código:
dilo explícitamente, no lo asumas.

## Contexto de negocio

- Especialista: Kathia, veterinaria colegiada (dato en `src/data/about.ts`). Público prioritario: perros y gatos senior.
- **Fase de validación, sin alta de autónomo.** Objetivo: probar si vende con coste mínimo.
  No emitas facturas, no prometas IVA, no actives cobros recurrentes.
- Dominio oficial: `https://www.vetkathia.com` (con www, conectado el 15/12/2026). Canonical, og:url, `public/sitemap.xml`,
  `robots.txt`, `llms.txt` y JSON-LD lo usan (fallback en `SEOHead.tsx` y `structuredData.ts`, sobrescribible con
  `VITE_SITE_URL`).

## Oferta

Precios y contenido de cada plan: `src/data/plans.ts`, fuente única. Antes de tocar planes, precios, seguimiento, contacto
o la mención de Naturcanin, lee `docs/oferta.md` (decisiones de Ricardo). Lo que nunca cambia sin preguntarle:
- Ningún importe escrito a mano fuera de `plans.ts`; no pongas «IVA incluido» ni «precio de lanzamiento».
- Pagos únicos, nunca suscripción. Nunca prometas curas ni añadas servicios que no estén en `plans.ts`.
- WhatsApp no aparece en la web: contacto y seguimiento, solo por email.
- Si cambia un precio, cambian también el evento de Cal.com y su enlace, `public/llms.txt`, `README.md`, `docs/oferta.md` y el PDF de planes.

## Flujo prioritario

`Botón «Reservar valoración» (BookingButton) o «Reservar plan» → Cal.com directo (evento 60 min, pago con tarjeta) → /solicitar-valoracion?plan=<valuation|personalized|accompaniment|pathology-mild|pathology-complex>&source=calcom → cuestionario Formspree (≥ 24 h antes) → /gracias → videocita → recomendación manual → enlace de pago de la diferencia por email (Cal.com o PayPal manual)`

Prioridades: 1) que el flujo funcione sin falsos éxitos, 2) conversión, 3) SEO/AEO, 4) analítica,
5) escalabilidad (CRM, área privada) solo tras validar.

Reglas del flujo (ver `src/lib/integrations.ts`, `src/pages/CheckoutPage.tsx`):
- Los botones de la valoración van directos a Cal.com (`BookingButton`, `getValuationBookingHref`, decisión de Ricardo
  del 15/12/2026). Los botones «Reservar plan» van a su evento de Cal.com (`getPlanBookingHref`:
  `plan-personalizado-109`, `plan-acompanamiento-149`, `plan-patologia-leve-189`; llevan el precio en la URL, así que
  si cambia un precio hay que cambiar también el evento y su enlace). La web no enlaza la patología compleja. La tarjeta dice cuánto paga de más quien ya hizo la valoración. `/contratar` queda como respaldo noindex.
- El enlace a Cal.com solo se usa si `calComConfigured` **y** `legalReady` (si no, el botón lleva a `/contratar`, bloqueado). Con las legales
  incompletas la reserva está bloqueada a propósito: no lo "arregles" saltándote la comprobación.
- Sin `VITE_FORMSPREE_ENDPOINT`, en producción el envío se bloquea; nunca redirigir a `/gracias` con falso éxito.
- Volver de Cal.com no es prueba de pago. El pago se confirma en Cal.com, no en la web.
- No enviar datos clínicos a Cal.com, Stripe ni analítica; nada de datos personales en URLs.

## Integraciones

- **Cal.com + pago con tarjeta**: evento de la valoración en `https://cal.com/vetkathia/valoracion-nutricional` (fallback en `integrations.ts`).
  Los cobros extra manuales pueden ir por PayPal; nunca PayPal "amigos y familiares" para una venta.
- **Formspree**: cuestionario, endpoint `https://formspree.io/f/mgayyqyl` (fallback en `integrations.ts`). Plan gratuito: 50 envíos/mes y sin adjuntos (los análisis se piden por email).
- **Test gratuito** (`/test-alimentacion`, `src/data/dietTest.ts`): pide email (obligatorio) antes del
  resultado, con casilla aparte y sin marcar para consejos por email. `api/test-lead.ts` lo guarda en Brevo
  (`BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_MARKETING_LIST_ID`) y, si no está configurado o falla, en Formspree. Con `BREVO_SENDER_EMAIL` envía además el resultado
  por email (transaccional, sin promoción; la web solo dice «te lo hemos enviado» si Brevo lo acepta). Las preguntas
  siguen los factores de riesgo de la WSAVA (2011) y la AAHA (2021, 2023); fuentes citadas en la propia página.
- **Calculadora de edad** (`/calculadora-edad-perro-gato`, `src/data/petAge.ts`): sin email y sin guardar datos. Ricardo
  (23/12/2026) pide que todo salga de estudios o guías citadas, nada inventado: no cambies cifras ni consejos sin su fuente.
- **Guías** (`/guias`, `src/data/guides.ts`): el texto de cada una está en `src/content/guias/*.md`, con sus fuentes. Lo revisan Kathia y Ricardo:
  no cambies datos ni consejos sin fuente o sin su visto bueno, y lo que es criterio de Kathia se dice en «Quién firma esta guía» (`criteria`), nunca como demostrado.
  Tono (Ricardo, 31/12/2026): hablan al lector de tú, sin «Kathia prefiere», «en consulta», «según», «suele decirse» ni comentarios sobre la búsqueda de estudios: afirmación directa con el enlace a su fuente, y si la fuente no da para afirmarlo, no se escribe. Títulos en
  forma de pregunta, respuesta corta al principio de cada apartado y móvil primero. Fondo blanco, foto de cabecera (`public/images/guias/`) y dibujos propios
  (`GuideDrawings.tsx`; en el texto, `- :nombre:` y `!figura:nombre`), sin tarjetas con sombra.
- **Stripe**: preparado, **no activo** (`api/create-checkout-session.ts`, `api/checkout-session.ts`,
  `api/stripe-webhook.ts`, `src/lib/checkout.ts`). No lo actives sin decisión explícita de Ricardo.
  Si se activa: secretos sin prefijo `VITE_`, precios por allowlist en servidor, webhook con firma.
- **Calendly**: legado. Queda configuración (`VITE_CALENDLY_*` en `integrations.ts`, `site.ts` y eventos en `analytics.ts`).
  No lo uses en flujos nuevos; verifica antes de tocarlo o eliminarlo.

Variables: ver `.env.example`. Nunca subas valores reales.

## Comandos

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build   # tsc -b && vite build && node scripts/prerender.mjs (HTML estático de rutas públicas)
```

Antes de entregar: `pnpm lint` y `pnpm build` en verde, y prueba en móvil y escritorio las rutas afectadas
y sus estados de error, con la lista «Tests manuales del funnel» de `README.md`. Rutas en `src/routes/AppRouter.tsx` (`/pago-completado` y `/pago-cancelado`
redirigen a `/contratar?plan=valuation`; `/checkout` es alias de `/contratar`).

Stack (versiones exactas en `package.json`): React 19 + Vite + TypeScript, Tailwind 4, React Router 7,
React Hook Form + Zod, Lucide. Animaciones con CSS (Framer Motion y GSAP se quitaron por no usarse). No migrar de stack ni rehacer la web desde cero.

## Diseño

- Tokens reales en `src/styles/globals.css` (`@theme`, prefijo `vetkathia-`). Úsalos; no inventes paleta.
  Si `DESIGN.md` y `globals.css` difieren, manda `globals.css`.
- Titulares en Inter 800 (decisión de Ricardo, 14/12/2026); Cormorant Garamond solo en el logotipo; cuerpo Inter.
  Móvil primero: casi todo el tráfico llega desde el móvil y ninguna mejora de escritorio puede empeorarlo.
  CTA visible, buen contraste, sin bloques repetidos. El rosa (`primary-dark`) es para la acción, no para fondos.
- Objetivo: que parezca profesional y **no hecha por IA**. Evita: tarjetas idénticas con sombra gris en serie,
  etiquetas en mayúsculas sobre cada título, degradados morados, plantillas genéricas.
- Referencia de claridad (no copiar diseño ni textos): https://paulasocialmedia.netlify.app/ —
  primero qué entiende el cliente y qué hace después; luego el diseño.
- No copies un `DESIGN.md` de otra marca. Si hace falta, crea uno propio desde los tokens.
- Tono: español de España, cercano y profesional; veterinaria de confianza, no tienda ni startup; sin claims
  médicos absolutos ni promesas de curas; recordar que no sustituye urgencias ni al veterinario habitual.
  No afirmes en la web servicios, títulos ni cifras que no estén confirmados. Frases de la marca y frases prohibidas: `docs/tono.md`.

Herramientas de diseño (configuradas en `.claude/`, disponibles en cada sesión):
- Plugin `frontend-design` (activado en `.claude/settings.json`): para crear o rediseñar UI.
  Sus criterios estéticos no mandan sobre los tokens y reglas de esta sección.
- Skill `web-design-guidelines` (`.claude/skills/`, versión fijada en `skills-lock.json`): auditar accesibilidad/UX.
  Sus reglas de copy (Title Case, segunda persona en inglés) no aplican: manda el tono de este archivo.
- Skill `playwright-cli` + CLI `playwright-cli` (en la nube lo instala `.claude/hooks/session-start.sh`):
  abrir `pnpm dev` y revisar rutas en móvil y escritorio. Su salida va a `.playwright-cli/` (ignorada en git).

## Legal y seguridad (bloqueante)

- Las legales (`src/data/legal.ts`) están completas para Kathia Sovero Silva Santisteban como persona física (revisadas por
  Ricardo el 15/12/2026). Se dan por listas si no queda ningún `[COMPLETAR: …]`; `VITE_LEGAL_CONTENT_READY=false`
  las vuelve a bloquear.
- Antes de tocar `/desistir`, cookies, scripts de `index.html` o eventos de analítica, lee `docs/legal-y-medicion.md`. La ley fija
  los textos del desistimiento y Cookiebot tiene que ser el primer script. Ningún dato personal ni clínico en eventos.
- Sin claves en frontend, sin datos clínicos innecesarios, sin casos publicados sin consentimiento.

## Cómo trabajar

1. Lee el código antes de cambiarlo. No inventes funciones ni supongas integraciones activas.
2. Cambios pequeños y verificables, uno por tarea. Al terminar, di qué archivos tocaste y por qué,
   y distingue implementado / preparado / pendiente.
3. Sin dependencias nuevas salvo necesidad clara. Propón antes cualquier cambio estructural.
4. **Pide confirmación antes de tocar pagos, legales o dominio.**
5. Git: trabaja en `main`; tras validar, commit y push a `origin/main`, salvo que Ricardo pida otra cosa
   (los cambios grandes van por rama y PR).
