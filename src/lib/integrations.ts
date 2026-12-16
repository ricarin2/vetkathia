import { getLegalReadinessStatus, hasLegalPlaceholders } from '../data/legal'

export type CheckoutMode = 'payment_links' | 'checkout_sessions'
export type CalendlyEmbedMode = 'inline' | 'link' | 'popup'
export type IntegrationPlanKey = 'valuation' | 'personalized' | 'accompaniment'

const readBooleanFlag = (
  value: string | boolean | undefined,
  fallback = false,
) => {
  if (value === true || value === 'true') {
    return true
  }

  if (value === false || value === 'false') {
    return false
  }

  return fallback
}

const readCheckoutMode = (
  value: string | undefined,
): CheckoutMode => {
  if (value === 'checkout_sessions') {
    return 'checkout_sessions'
  }

  return 'payment_links'
}

const readCalendlyEmbedMode = (
  value: string | undefined,
): CalendlyEmbedMode => {
  if (value === 'popup' || value === 'link') {
    return value
  }

  return 'inline'
}

const calendlyUrls: Record<IntegrationPlanKey, string> = {
  accompaniment: import.meta.env.VITE_CALENDLY_URL_ACCOMPANIMENT ?? '',
  personalized: import.meta.env.VITE_CALENDLY_URL_PERSONALIZED ?? '',
  valuation: import.meta.env.VITE_CALENDLY_URL_VALUATION ?? '',
}
const stripePaymentLinks: Record<IntegrationPlanKey, string> = {
  accompaniment: import.meta.env.VITE_STRIPE_PAYMENT_LINK_ACCOMPANIMENT ?? '',
  personalized: import.meta.env.VITE_STRIPE_PAYMENT_LINK_PERSONALIZED ?? '',
  valuation: import.meta.env.VITE_STRIPE_PAYMENT_LINK_VALUATION ?? '',
}
const checkoutApiUrl =
  import.meta.env.VITE_CHECKOUT_API_URL ?? '/api/create-checkout-session'
const checkoutMode = readCheckoutMode(import.meta.env.VITE_CHECKOUT_MODE)
// Evento público de la valoración en Cal.com. VITE_CAL_COM_BOOKING_URL lo sobrescribe.
const calComBookingUrl =
  import.meta.env.VITE_CAL_COM_BOOKING_URL || 'https://cal.com/vetkathia/valoracion-nutricional'

/** Productos que se pueden reservar y pagar en Cal.com (cada uno, su evento de pago). */
export type BookablePlanKey = 'valuation' | 'personalized' | 'accompaniment' | 'pathology-mild'

// Eventos públicos de Cal.com (creados por Ricardo el 16/12/2026). Llevan el precio en la URL:
// si cambia un precio en plans.ts, cambia también el evento y su enlace.
// Cada evento cobra el precio total del plan, que incluye la videollamada de valoración.
// La web no enlaza la patología compleja: su precio se cierra tras la valoración.
// Las variables VITE_CAL_COM_URL_* los sobrescriben.
const calComPlanUrls: Record<BookablePlanKey, string> = {
  accompaniment:
    import.meta.env.VITE_CAL_COM_URL_ACCOMPANIMENT ||
    'https://cal.com/vetkathia/plan-acompanamiento-149',
  'pathology-mild':
    import.meta.env.VITE_CAL_COM_URL_PATHOLOGY_MILD ||
    'https://cal.com/vetkathia/plan-patologia-leve-159',
  personalized:
    import.meta.env.VITE_CAL_COM_URL_PERSONALIZED ||
    'https://cal.com/vetkathia/plan-personalizado-109',
  valuation: calComBookingUrl,
}

/**
 * Enlace de Cal.com del producto, o cadena vacía si no está configurado. Sin enlace,
 * /contratar no muestra el botón de pago.
 */
export function getCalComPlanUrl(plan: BookablePlanKey) {
  if (!integrations.calComEnabled) return ''
  return calComPlanUrls[plan].trim()
}

export const integrations = {
  analyticsEnabled: import.meta.env.VITE_ANALYTICS_ENABLED === 'true',
  calendlyEnabled: readBooleanFlag(
    import.meta.env.VITE_CALENDLY_ENABLED,
    Object.values(calendlyUrls).some(Boolean),
  ),
  calendlyUrl:
    import.meta.env.VITE_CALENDLY_URL ??
    import.meta.env.VITE_CALENDLY_URL_VALUATION ??
    '',
  calendlyUrls,
  calComBookingUrl,
  calComEnabled: readBooleanFlag(
    import.meta.env.VITE_CAL_COM_ENABLED,
    Boolean(calComBookingUrl.trim()),
  ),
  calendlyEmbedMode: readCalendlyEmbedMode(
    import.meta.env.VITE_CALENDLY_EMBED_MODE,
  ),
  checkoutApiUrl,
  checkoutEnabled: readBooleanFlag(import.meta.env.VITE_CHECKOUT_ENABLED),
  checkoutMode,
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? 'hola@vetkathia.com',
  // WhatsApp público de VetKathia, con prefijo de país. VITE_WHATSAPP_NUMBER lo sobrescribe.
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '34680548718').replace(/\D/g, ''),
  // Formulario de Formspree del cuestionario. VITE_FORMSPREE_ENDPOINT lo sobrescribe.
  formEndpoint:
    import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/mgayyqyl',
  // Las legales están revisadas (Ricardo, 15/12/2026): se dan por listas si no queda ningún
  // [COMPLETAR: …]. VITE_LEGAL_CONTENT_READY=false las vuelve a bloquear.
  legalContentReady: readBooleanFlag(
    import.meta.env.VITE_LEGAL_CONTENT_READY,
    !hasLegalPlaceholders(),
  ),
  requirePaymentBeforeForm: readBooleanFlag(
    import.meta.env.VITE_REQUIRE_PAYMENT_BEFORE_FORM,
  ),
  siteUrl: import.meta.env.VITE_SITE_URL ?? '',
  stripeConfigured: readBooleanFlag(import.meta.env.VITE_STRIPE_CONFIGURED),
  stripePaymentLinks,
  youtubeUrl: import.meta.env.VITE_YOUTUBE_URL ?? '',
}

export function getIntegrationStatus() {
  const calComConfigured =
    integrations.calComEnabled && Boolean(integrations.calComBookingUrl.trim())
  const calendlyConfiguredByPlan = {
    accompaniment:
      integrations.calendlyEnabled &&
      Boolean(integrations.calendlyUrls.accompaniment.trim()),
    personalized:
      integrations.calendlyEnabled &&
      Boolean(integrations.calendlyUrls.personalized.trim()),
    valuation:
      integrations.calendlyEnabled &&
      Boolean(integrations.calendlyUrls.valuation.trim()),
  } satisfies Record<IntegrationPlanKey, boolean>
  const paymentLinksConfiguredByPlan = {
    accompaniment: Boolean(integrations.stripePaymentLinks.accompaniment.trim()),
    personalized: Boolean(integrations.stripePaymentLinks.personalized.trim()),
    valuation: Boolean(integrations.stripePaymentLinks.valuation.trim()),
  } satisfies Record<IntegrationPlanKey, boolean>
  const paymentLinksConfigured = Object.values(
    paymentLinksConfiguredByPlan,
  ).every(Boolean)
  const stripeConfigured =
    integrations.checkoutMode === 'payment_links'
      ? paymentLinksConfigured
      : integrations.stripeConfigured &&
        Boolean(integrations.checkoutApiUrl.trim())
  const checkoutConfigured = integrations.checkoutEnabled && stripeConfigured
  const formConfigured = Boolean(integrations.formEndpoint.trim())
  const legalReadiness = getLegalReadinessStatus(integrations.contactEmail)
  const legalReady = integrations.legalContentReady && legalReadiness.ready
  const legalBlockMessage = !integrations.legalContentReady
    ? 'No se puede activar la contratación real hasta completar los textos legales.'
    : 'No se puede activar la contratación real hasta completar responsable, privacidad, contacto legal y condiciones de cancelación/reembolso.'

  return {
    calComConfigured,
    calendlyConfiguredByPlan,
    canAcceptPayments: checkoutConfigured && legalReady,
    canAcceptQuestionnaires: formConfigured || import.meta.env.DEV,
    checkoutConfigured,
    checkoutMode: integrations.checkoutMode,
    contactConfigured: legalReadiness.contactConfigured,
    formConfigured,
    legalBlockMessage,
    legalContentReady: integrations.legalContentReady,
    legalReadiness,
    legalReady,
    paymentLinksConfiguredByPlan,
    stripeConfigured,
  }
}

/**
 * Destino de los botones de reserva de un plan: su evento de Cal.com si está
 * configurado y las legales están listas; si no, /contratar (estado bloqueado).
 */
/**
 * Destino de los botones de reserva: el evento de Cal.com si está configurado y
 * las legales están listas; si no, /contratar (estado bloqueado, sin falsos éxitos).
 */
export function getPlanBookingHref(plan: BookablePlanKey) {
  const status = getIntegrationStatus()
  const calUrl = getCalComPlanUrl(plan)
  return status.calComConfigured && status.legalReady && calUrl
    ? calUrl
    : `/contratar?plan=${plan}`
}

/** Destino de los botones «Reservar valoración». */
export function getValuationBookingHref() {
  return getPlanBookingHref('valuation')
}

/** Enlace a WhatsApp con un mensaje genérico, sin datos personales ni clínicos. */
export function getWhatsAppHref() {
  if (!integrations.whatsappNumber) return null
  const text = encodeURIComponent('Hola, tengo una duda sobre la valoración')
  return `https://wa.me/${integrations.whatsappNumber}?text=${text}`
}
