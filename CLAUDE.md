# CLAUDE.md — VetKathia

Web de VetKathia: nutrición natural veterinaria 100 % online para perros y gatos (España).
Live: https://www.vetkathia.com/ (https://vetkathia.vercel.app redirige aquí, ver `vercel.json`) · Repo: `ricarin2/vetkathia`, rama `main`.

Lee también `README.md` (setup, variables, estructura) y `DESIGN.md` (sistema visual).
`AGENTS.md` está desactualizado (pagos, reserva, tono y colores): no lo uses como fuente. El flujo
actual es **Cal.com con pago con tarjeta (Cal Pay)**. Si el código contradice cualquier documento, manda el código:
dilo explícitamente, no lo asumas.

## Contexto de negocio

- Especialista: Kathia, veterinaria colegiada (dato en `src/data/about.ts`). Público prioritario: perros y gatos senior.
- **Fase de validación, sin alta de autónomo.** Objetivo: probar si vende con coste mínimo.
  No emitas facturas, no prometas IVA, no actives cobros recurrentes.
- Dominio oficial: `https://www.vetkathia.com` (con www, conectado el 15/12/2026). Canonical, og:url, `public/sitemap.xml`,
  `robots.txt`, `llms.txt` y JSON-LD lo usan (fallback en `SEOHead.tsx` y `structuredData.ts`, sobrescribible con
  `VITE_SITE_URL`).

## Oferta (fuente única: `src/data/plans.ts`; ningún importe escrito a mano fuera de ahí)

Decisión de Ricardo del 16/12/2026. Precio final por animal, sin cargos adicionales (no pongas «IVA incluido»).
- Valoración Nutricional: 59 €, 60 min online, primer paso obligatorio. Incluye el coste mensual aproximado
  de cada opción; el informe de 1 página (qué cambiar primero y ruta recomendada) va a partir del Plan Personalizado
  (Ricardo, 22/12/2026). Sube a 69 € tras 10 valoraciones pagadas o 5 reseñas
  públicas; no se anuncia como «precio de lanzamiento».
- Plan Personalizado: 109 € total (quien ya pagó la valoración abona 50 € más). Menú PDF en máx. 7 días,
  lista de compra con 2–3 opciones por categoría e informe de 1 página. Sin calendario de transición, diario ni
  seguimiento: van a partir del Plan con Acompañamiento (Ricardo, 23/12/2026).
- Plan con Acompañamiento: 149 € total (90 € más). Transición 14 días, diario revisado días 3/7/14, 1 mes de seguimiento con límites,
  solo por email, y hasta 2 cambios del menú. Para sanos/senior/digestión sensible sin diagnóstico que condicione.
- Plan con patología (diagnóstico veterinario que condiciona la dieta): leve 189 € (130 € más; Ricardo, 23/12/2026); compleja **desde
  229 €** (desde 170 € más), con analíticas e informe previos, precio cerrado tras la valoración y sin botón de compra;
  si Kathia no acepta el caso, solo se paga la valoración. Ningún plan incluye informe para el veterinario (Ricardo, 22/12/2026).
- Revisión puntual: 49 €, pago único (nunca suscripción).
- El descuento de la valoración vale 30 días desde la videollamada. Cada animal, su valoración y su plan.
- Límites del seguimiento en `followUpRules` (`plans.ts`) y en las condiciones (`legal.ts`).
- WhatsApp: fuera de toda la web (Ricardo, 22/12/2026). Contacto y seguimiento, solo por email. El teléfono aparece solo en
  las condiciones, porque lo exige la ley de consumidores (Ricardo, 23/12/2026).
- Quien no se presenta pierde todo lo pagado (Ricardo, 23/12/2026), salvo desistimiento en plazo o fuerza mayor.
- Las tarjetas y la tabla usan las mismas palabras para lo mismo (`valuationIncludes` en `plans.ts`).
- Naturcanin: no publiques nota de independencia ni afirmes si hay comisión hasta que Ricardo lo confirme.
- Cada plan (salvo la patología compleja) se reserva directo en su evento de Cal.com por el precio total, con la
  valoración incluida (decisión de Ricardo, 16/12/2026). Quien ya pagó la valoración no reserva en la web: Kathia
  le envía el enlace de la diferencia. No hay revisión previa gratuita. Nunca prometas curas.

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
y sus estados de error. Rutas en `src/routes/AppRouter.tsx` (`/pago-completado` y `/pago-cancelado`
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
  No afirmes en la web servicios, títulos ni cifras que no estén confirmados.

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
- **Desistimiento en línea** (`/desistir`, `src/data/withdrawal.ts`, `api/withdrawal.ts`): obligatorio desde el 25/01/2027 (art. 106 bis
  de la Ley de consumidores). La ley fija los textos «Desistir del contrato aquí» y «Confirmar desistimiento», el enlace siempre visible en el
  pie y el acuse por email con contenido, fecha y hora: no añadas pasos ni datos. Aviso a Kathia por Brevo, con Formspree de respaldo;
  si no llega por ninguno, la web muestra error. Kathia comprueba el plazo, cancela la cita y devuelve a mano.
- Cookies: Cookiebot (plan gratuito, solo funciona en www.vetkathia.com) es el primer script de `index.html` (no pongas
  ningún script antes, ni siquiera el de Consent Mode), con bloqueo automático; Cookiebot fija el Consent Mode v2 por defecto denegado. GA4 `G-L3E19SG91M` (fallback en `src/lib/googleAnalytics.ts`)
  solo se descarga si la persona acepta estadística. Eventos: `begin_checkout` (clic a Cal.com), `booking_return` (vuelta desde Cal.com con `?source=calcom`; reserva probable, no prueba de pago), `generate_lead`
  (cuestionario enviado), `diet_test_complete`, `diet_test_lead` (contacto dejado en el test), `age_calculator_complete` (calculadora de edad usada). Nada de datos personales ni clínicos en eventos.
  Si añades otra herramienta con cookies, actualiza antes `src/data/legal.ts` (cookies y privacidad).
- Sin claves en frontend, sin datos clínicos innecesarios, sin casos publicados sin consentimiento.

## Cómo trabajar

1. Lee el código antes de cambiarlo. No inventes funciones ni supongas integraciones activas.
2. Cambios pequeños y verificables, uno por tarea. Al terminar, di qué archivos tocaste y por qué,
   y distingue implementado / preparado / pendiente.
3. Sin dependencias nuevas salvo necesidad clara. Propón antes cualquier cambio estructural.
4. **Pide confirmación antes de tocar pagos, legales o dominio.**
5. Git: trabaja en `main`; tras validar, commit y push a `origin/main`, salvo que Ricardo pida otra cosa
   (los cambios grandes van por rama y PR).
