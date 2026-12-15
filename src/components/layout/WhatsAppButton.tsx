import { useLocation } from 'react-router'

import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { trackWhatsAppClick } from '../../lib/analytics'
import { getWhatsAppHref } from '../../lib/integrations'

/**
 * Botón flotante de WhatsApp, solo desde tablet. En móvil va dentro de la barra
 * fija de reserva (MobileStickyCTA) para no tapar el contenido;
 * no se muestra si no hay número configurado (VITE_WHATSAPP_NUMBER).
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
      className="whatsapp-in fixed bottom-6 right-6 z-40 hidden h-12 w-12 md:inline-flex items-center justify-center rounded-full border border-vetkathia-border bg-white text-[#1f9d55] shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60 active:scale-95"
      href={href}
      onClick={() => trackWhatsAppClick('boton flotante')}
      rel="noreferrer"
      target="_blank"
    >
      <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
    </a>
  )
}
