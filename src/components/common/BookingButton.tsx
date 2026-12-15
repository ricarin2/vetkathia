import { Button, type ButtonProps } from '../ui'
import { trackBookingClick } from '../../lib/analytics'
import { getValuationBookingHref } from '../../lib/integrations'

/**
 * Botón de reserva de la Valoración Nutricional: va directo al evento de
 * Cal.com (decisión de Ricardo, 15/12/2026). Si Cal.com no está configurado o
 * las legales no están listas, cae en /contratar, que muestra el estado
 * bloqueado sin falsos éxitos. El clic a Cal.com no prueba el pago.
 */
export function BookingButton({ onClick, ...props }: Omit<ButtonProps, 'href' | 'to'>) {
  const href = getValuationBookingHref()
  const isExternal = href.startsWith('http')

  if (!isExternal) {
    return <Button {...props} onClick={onClick} to={href} />
  }

  return (
    <Button
      {...props}
      href={href}
      onClick={(event) => {
        trackBookingClick('Valoración Nutricional')
        onClick?.(event)
      }}
    />
  )
}
