/**
 * Google Analytics 4 con Consent Mode v2 y Cookiebot.
 *
 * - El consentimiento por defecto (todo denegado) se fija en index.html antes de Cookiebot.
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

const measurementId = (import.meta.env.VITE_GA_MEASUREMENT_ID ?? '').trim()
const validMeasurementId = /^G-[A-Z0-9]+$/.test(measurementId) ? measurementId : ''

let loaded = false
let listening = false
let lastPagePath = ''


function hasStatisticsConsent() {
  return Boolean(window.Cookiebot?.consent?.statistics)
}

// gtag necesita el objeto arguments, no un array (normalmente ya existe desde index.html).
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
  window.gtag('config', validMeasurementId, {
    // Las páginas vistas se envían a mano en cada cambio de ruta.
    send_page_view: false,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${validMeasurementId}`
  document.head.appendChild(script)

  trackGooglePageView()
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
  window.gtag?.('event', eventName, params)
}

export function trackGooglePageView() {
  if (!isGoogleAnalyticsReady()) return
  // Sin query string: las URLs de la web no llevan datos personales, pero así nos aseguramos.
  const { origin, pathname } = window.location
  if (pathname === lastPagePath) return
  lastPagePath = pathname
  window.gtag?.('event', 'page_view', {
    page_location: `${origin}${pathname}`,
    page_path: pathname,
    page_title: document.title,
  })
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
