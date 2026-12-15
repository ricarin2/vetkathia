import type { ReactNode } from 'react'

import { cn } from '../../lib/cn'

/**
 * La "ficha": filas separadas por líneas finas, etiqueta a la izquierda y dato
 * a la derecha, como una historia clínica en papel. Sustituye a chips y tarjetas.
 */
export function Ficha({
  className,
  rows,
}: {
  className?: string
  rows: Array<{ label: string; value: ReactNode }>
}) {
  return (
    <dl className={cn('border-t border-vetkathia-text/80', className)}>
      {rows.map((row) => (
        <div
          className="flex items-baseline justify-between gap-4 border-b border-vetkathia-border py-3"
          key={row.label}
        >
          <dt className="text-sm text-vetkathia-muted">{row.label}</dt>
          <dd className="text-right font-semibold text-vetkathia-text">{row.value}</dd>
        </div>
      ))}
    </dl>
  )
}
