/**
 * Google Analytics 4 con Consent Mode v2 y Cookiebot.
 *
 * - El consentimiento por defecto (todo denegado) lo fija Cookiebot, primer script de index.html.
 * - gtag.js solo se descarga cuando la persona acepta las cookies de estadística.
 * - Sin VITE_GA_MEASUREMENT_ID no se carga nada.
 * - Nunca enviar datos personales ni clínicos: los eventos pasan por sanitizeAnalyticsPayload.
 */

type CookiebotConsent = { statistics?: boolean }
type CookiebotApi = { consent?: CookiebotConsent; renew?: () => void }

declare global {
  interface Window {
    Cookiebot?: CookiebotApi
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

// ID de la propiedad GA4 «Web VetKathia». VITE_GA_MEASUREMENT_ID lo sobrescribe si hace falta.
const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-L3E19SG91M').trim()
const validMeasurementId = /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : ''

let loaded = false
let listening = false


function hasStatisticsConsent() {
  return Boolean(window.Cookiebot?.consent?.statistics)
}

// gtag necesita el objeto arguments, no un array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

function loadGoogleAnalytics() {
  if (loaded || !validMeasurementId || !hasStatisticsConsent()) return
  loaded = true

  window.gtag = window.gtag ?? gtag
  window.gtag('js', new Date())
  // Página vista inicial; los cambios de ruta los mide GA4 con la medición mejorada
  // (eventos del historial del navegador), activada en la propiedad.
  window.gtag('config', validMeasurementId)

  const script = document.createElement('script')
  script.async = true
  // Marcado para Cookiebot: script de estadística, solo con ese consentimiento.
  script.setAttribute('data-cookieconsent', 'statistics')
  script.src = `https://www.googletagmanager.com/gtag/js?id=${validMeasurementId}`
  document.head.appendChild(script)
}

export function initGoogleAnalytics() {
  if (typeof window === 'undefined' || !validMeasurementId || listening) return
  listening = true

  window.addEventListener('CookiebotOnConsentReady', loadGoogleAnalytics)
  window.addEventListener('CookiebotOnAccept', loadGoogleAnalytics)
  loadGoogleAnalytics()
}

export function isGoogleAnalyticsReady() {
  return loaded && hasStatisticsConsent()
}

export function sendGoogleEvent(eventName: string, params: Record<string, unknown> = {}) {
  if (!isGoogleAnalyticsReady()) return
  // Sin parámetros vacíos: GA4 tiene un límite de 25 por evento.
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== '' && value !== undefined),
  )
  window.gtag?.('event', eventName, cleanParams)
}

/** Abre de nuevo el banner de Cookiebot para cambiar la elección. */
export function openCookiePreferences() {
  if (typeof window === 'undefined') return false
  if (window.Cookiebot?.renew) {
    window.Cookiebot.renew()
    return true
  }
  return false
}
