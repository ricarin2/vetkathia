import { Link } from 'react-router'

import { cn } from '../../lib/cn'

/**
 * Aviso junto a los botones que llevan a Cal.com: dónde se paga y qué se acepta.
 * Antes vivía en /contratar; ahora los botones van directos a Cal.com.
 */
export function BookingLegalNote({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs leading-5 text-vetkathia-muted', className)}>
      Eliges hora y pagas con tarjeta en Cal.com. Al reservar aceptas las{' '}
      <Link className="underline underline-offset-2 hover:text-vetkathia-text" to="/condiciones">
        condiciones
      </Link>{' '}
      y la{' '}
      <Link className="underline underline-offset-2 hover:text-vetkathia-text" to="/privacidad">
        privacidad
      </Link>
      .
    </p>
  )
}
