# Desistimiento, cookies y analítica

Leer antes de tocar `/desistir`, cookies, scripts de `index.html` o eventos. Cualquier cambio legal necesita el sí de Ricardo.

- **Desistimiento en línea** (`/desistir`, `src/data/withdrawal.ts`, `api/withdrawal.ts`): obligatorio desde el 25/01/2027 (art. 106 bis
  de la Ley de consumidores). La ley fija los textos «Desistir del contrato aquí» y «Confirmar desistimiento», el enlace siempre visible en el
  pie y el acuse por email con contenido, fecha y hora: no añadas pasos ni datos. Aviso a Kathia por Brevo, con Formspree de respaldo;
  si no llega por ninguno, la web muestra error. Kathia comprueba el plazo, cancela la cita y devuelve a mano.
- Cookies: Cookiebot (plan gratuito, solo funciona en www.vetkathia.com) es el primer script de `index.html` (no pongas
  ningún script antes, ni siquiera el de Consent Mode), con bloqueo automático; Cookiebot fija el Consent Mode v2 por defecto denegado. GA4 `G-L3E19SG91M` (fallback en `src/lib/googleAnalytics.ts`)
  solo se descarga si la persona acepta estadística. Eventos: `begin_checkout` (clic a Cal.com), `booking_return` (vuelta desde Cal.com con `?source=calcom`; reserva probable, no prueba de pago), `generate_lead`
  (cuestionario enviado), `diet_test_complete`, `diet_test_lead` (contacto dejado en el test), `age_calculator_complete` (calculadora de edad usada). Nada de datos personales ni clínicos en eventos.
  Si añades otra herramienta con cookies, actualiza antes `src/data/legal.ts` (cookies y privacidad).
