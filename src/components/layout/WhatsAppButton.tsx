import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { trackWhatsAppClick } from '../../lib/analytics'
import { getWhatsAppHref } from '../../lib/integrations'

/**
 * Botón flotante de WhatsApp. En móvil va por encima de la barra fija de reserva;
 * no se muestra si no hay número configurado (VITE_WHATSAPP_NUMBER).
 */
export function WhatsAppButton() {
  const href = getWhatsAppHref()
  if (!href) return null

  return (
    <a
      aria-label="Escribir por WhatsApp"
      className="whatsapp-in fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-vetkathia-border bg-white text-[#1f9d55] shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60 active:scale-95 md:bottom-6 md:right-6"
      href={href}
      onClick={() => trackWhatsAppClick('boton flotante')}
      rel="noreferrer"
      target="_blank"
    >
      <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
    </a>
  )
}
