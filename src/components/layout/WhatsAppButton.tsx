import { useLocation } from 'react-router'

import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { trackWhatsAppClick } from '../../lib/analytics'
import { getWhatsAppHref } from '../../lib/integrations'

/**
 * Botón flotante de WhatsApp (abajo a la derecha). Va a la misma altura, tamaño y
 * margen que el botón de cookies de Cookiebot (abajo a la izquierda, ver
 * globals.css); no se muestra si no hay número configurado (VITE_WHATSAPP_NUMBER).
 * Tampoco en la reserva y el cuestionario: allí tapaba el botón de pago y los
 * campos, y la página ya ofrece el contacto.
 */
const hiddenPrefixes = ['/contratar', '/checkout', '/solicitar-valoracion', '/gracias']

export function WhatsAppButton() {
  const { pathname } = useLocation()
  const href = getWhatsAppHref()
  if (!href || hiddenPrefixes.some((prefix) => pathname.startsWith(prefix))) return null

  return (
    <a
      aria-label="Escribir por WhatsApp"
      className="whatsapp-in floating-corner fixed right-[var(--floating-gap)] z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-vetkathia-border bg-white text-[#1f9d55] shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60 active:scale-95"
      href={href}
      onClick={() => trackWhatsAppClick('boton flotante')}
      rel="noreferrer"
      target="_blank"
    >
      <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
    </a>
  )
}
