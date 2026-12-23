import { sendGoogleEvent } from './googleAnalytics'
import { getTrafficAttribution } from './trafficAttribution'
import { pathologyPlans, plans } from '../data/plans'

export type AnalyticsPayload = Record<
  string,
  boolean | number | string | undefined
>

type AnalyticsPlan = { planKey: string; planName: string; price: number }

// Precios de src/data/plans.ts. La patología compleja usa su precio mínimo
// («desde»): el importe real se cierra tras la valoración.
const analyticsPlans: AnalyticsPlan[] = [
  ...plans.map((plan) => ({ planKey: plan.key, planName: plan.name, price: plan.amount })),
  ...pathologyPlans.map((plan) => ({
    planKey: plan.key,
    planName: `Plan con ${plan.name.toLowerCase()}`,
    price: plan.amount,
  })),
]

const planAnalytics: Record<string, AnalyticsPlan> = Object.fromEntries(
  analyticsPlans.map((plan) => [plan.planKey, plan]),
)

const planKeysByName: Record<string, string> = Object.fromEntries(
  analyticsPlans.map((plan) => [plan.planName, plan.planKey]),
)

const sensitivePayloadKeys = new Set([
  'additionalComments',
  'age',
  'breed',
  'cityCountry',
  'currentFood',
  'diagnosticConditions',
  'email',
  'mainReason',
  'medication',
  'name',
  'neutered',
  'objective',
  'petName',
  'phone',
  'recentBloodwork',
  'species',
  'symptoms',
  'weight',
])

function sanitizeAnalyticsPayload(payload: AnalyticsPayload) {
  return Object.fromEntries(
    Object.entries(payload).filter(([key, value]) => {
      if (sensitivePayloadKeys.has(key)) return false

      return value !== undefined
    }),
  ) as AnalyticsPayload
}

function resolvePlanPayload(payload: AnalyticsPayload) {
  const planKey =
    typeof payload.planKey === 'string'
      ? payload.planKey
      : typeof payload.selectedPlan === 'string'
        ? payload.selectedPlan
        : typeof payload.checkoutPlan === 'string'
          ? payload.checkoutPlan
          : undefined
  const normalizedPlanKey =
    planKey && planAnalytics[planKey]
      ? planKey
      : typeof payload.planName === 'string'
        ? planKeysByName[payload.planName]
        : undefined

  if (!normalizedPlanKey) return {}

  return { ...planAnalytics[normalizedPlanKey] }
}

function buildAnalyticsPayload(payload: AnalyticsPayload = {}) {
  const attribution = getTrafficAttribution()
  const sanitizedPayload = sanitizeAnalyticsPayload(payload)
  const planPayload = resolvePlanPayload(sanitizedPayload)

  return {
    ...attribution,
    ...planPayload,
    ...sanitizedPayload,
  }
}

function emitAnalyticsEvent(eventName: string, payload: AnalyticsPayload = {}) {
  const eventPayload = buildAnalyticsPayload(payload)

  if (import.meta.env.DEV) {
    console.log('[analytics]', eventName, eventPayload)
  }

  // GA4 solo recibe el evento si hay ID y la persona aceptó las cookies de estadística.
  sendGoogleEvent(eventName, eventPayload)
}

/** Clic en «Elegir hora y pagar»: sale a Cal.com. No prueba que haya pagado. */
export function trackBookingClick(planName: string, value?: number) {
  const planKey = planKeysByName[planName]
  emitAnalyticsEvent('begin_checkout', {
    currency: 'EUR',
    planName,
    value: value ?? (planKey ? planAnalytics[planKey].price : undefined),
  })
}

/**
 * Vuelta desde Cal.com tras reservar (redirección configurada en el evento,
 * ?source=calcom). Indica una reserva probable, no prueba el pago: el cobro se
 * confirma en Cal.com. Se envía una vez por sesión del navegador.
 */
export function trackBookingReturn(planName: string) {
  try {
    if (window.sessionStorage.getItem('vk_booking_return')) return
    // Solo se guarda con permiso de estadística, igual que la atribución.
    if (window.Cookiebot?.consent?.statistics) {
      window.sessionStorage.setItem('vk_booking_return', '1')
    }
  } catch {
    // Sin sessionStorage (modo privado estricto): se envía igualmente.
  }
  const planKey = planKeysByName[planName]
  emitAnalyticsEvent('booking_return', {
    currency: 'EUR',
    planName,
    value: planKey ? planAnalytics[planKey].price : undefined,
  })
}

/** Cuestionario enviado: es el contacto cualificado (lead) de la web. */
export function trackLead(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('generate_lead', payload)
}

export function trackDietTestComplete(result: string) {
  emitAnalyticsEvent('diet_test_complete', { result })
}

/** Calculadora de edad usada (sin edad, peso ni especie en el evento). */
export function trackAgeCalculatorComplete() {
  emitAnalyticsEvent('age_calculator_complete')
}

/** Contacto dejado en el test (sin email, teléfono ni respuestas en el evento). */
export function trackDietTestLead(marketingConsent: boolean) {
  emitAnalyticsEvent('diet_test_lead', { marketing_consent: marketingConsent })
}

export function trackViewHome(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('view_home', payload)
}

export function trackViewPlans(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('view_plans', payload)
}

export function trackCTAClick(label: string, location: string) {
  emitAnalyticsEvent('cta_click', { label, location })
}

export function trackFormStart(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('questionnaire_start', payload)
}

export function trackFormSubmit(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('questionnaire_submit_success', payload)
}

export function trackQuestionnaireView(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('questionnaire_view', payload)
}

export function trackQuestionnaireStepCompleted(
  payload: AnalyticsPayload = {},
) {
  emitAnalyticsEvent('questionnaire_step_completed', payload)
}

export function trackQuestionnaireSubmitSuccess(
  payload: AnalyticsPayload = {},
) {
  emitAnalyticsEvent('questionnaire_submit_success', payload)
}

export function trackQuestionnaireSubmitError(
  payload: AnalyticsPayload = {},
) {
  emitAnalyticsEvent('questionnaire_submit_error', payload)
}

export function trackPlanClick(
  planName: string,
  payload: AnalyticsPayload = {},
) {
  emitAnalyticsEvent('plan_cta_click', { planName, ...payload })
}

export function trackCheckoutRedirectStarted(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('checkout_redirect_started', payload)
}

export function trackCheckoutError(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('checkout_error', payload)
}

export function trackCheckoutConfigError(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('checkout_config_error', payload)
}

export function trackCheckoutIntentView(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('view_checkout_intent', payload)
}

export function trackCheckoutTermsAccepted(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('accept_checkout_terms', payload)
}

export function trackStartStripeCheckout(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('start_stripe_checkout', payload)
}

export function trackCheckoutSuccessPageView(
  payload: AnalyticsPayload = {},
) {
  emitAnalyticsEvent('checkout_success_page_view', payload)
}

export function trackCheckoutCancelPageView(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('checkout_cancel_page_view', payload)
}

export function trackCalendlyClick(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('calendly_click', payload)
}

export function trackCalendlyView(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('calendly_view', payload)
}

export function trackCalendlyOpen(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('calendly_open', payload)
}

export function trackCalendlyEventScheduled(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('calendly_event_scheduled', payload)
}

export function trackCalendlyError(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('calendly_error', payload)
}

export function trackThankYouView(payload: AnalyticsPayload = {}) {
  emitAnalyticsEvent('thank_you_view', payload)
}

export function trackLeadMagnetClick() {
  emitAnalyticsEvent('lead_magnet_click')
}

export function trackFAQOpen(question: string) {
  emitAnalyticsEvent('faq_open', { question })
}
