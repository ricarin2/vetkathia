import { cn } from '../../lib/cn'

/**
 * Desglose del precio: lo que se paga hoy y lo que se pagaría después, solo si
 * Kathia recomienda un plan. Precios de src/data/plans.ts (59 / 89 / 129 €).
 */
const steps = [
  {
    amount: '59\u00a0€',
    detail: 'Videollamada de 60\u00a0minutos',
    label: 'Hoy',
    name: 'Valoración Nutricional',
  },
  {
    amount: '+30\u00a0€',
    detail: '89\u00a0€ en total, valoración incluida',
    label: 'Solo si te lo recomiendo',
    name: 'Plan Personalizado',
  },
  {
    amount: '+70\u00a0€',
    detail: '129\u00a0€ en total, valoración incluida',
    label: 'O, si necesita revisión',
    name: 'Plan con Acompañamiento',
  },
]

export function PriceBreakdown({ className }: { className?: string }) {
  return (
    <ol
      aria-label="Desglose del precio"
      className={cn(
        'border-t-2 border-vetkathia-text lg:grid lg:grid-cols-3 lg:divide-x lg:divide-vetkathia-border lg:border-b lg:border-b-vetkathia-border',
        className,
      )}
    >
      {steps.map((step, index) => {
        const isToday = index === 0
        return (
          <li
            className="flex items-start justify-between gap-4 border-b border-vetkathia-border py-5 lg:flex-col lg:justify-start lg:border-b-0 lg:px-8 lg:py-7 lg:first:pl-0 lg:last:pr-0"
            key={step.name}
          >
            <div className="min-w-0">
              <p
                className={cn(
                  'text-sm font-semibold',
                  isToday ? 'text-vetkathia-primary-dark' : 'text-vetkathia-muted',
                )}
              >
                {step.label}
              </p>
              <p className="mt-1 text-lg font-bold leading-snug text-vetkathia-text">
                {step.name}
              </p>
              <p className="mt-0.5 text-sm leading-6 text-vetkathia-muted">{step.detail}</p>
            </div>
            <p
              className={cn(
                'shrink-0 font-sans font-extrabold leading-none tabular-nums tracking-[-0.035em] lg:order-first lg:mb-4',
                isToday
                  ? 'text-[2.75rem] text-vetkathia-text sm:text-5xl'
                  : 'text-[2rem] text-vetkathia-text/75 sm:text-[2.5rem]',
              )}
            >
              {step.amount}
            </p>
          </li>
        )
      })}
    </ol>
  )
}
