import { ArrowRight, Check, Clock, X } from 'lucide-react'
import { Link } from 'react-router'

import {
  euros,
  pathologyCriterion,
  pathologyIncludes,
  pathologyPlans,
  plans,
  priceNote,
  reviewOffer,
  twoPetsNote,
  type Plan,
} from '../../data/plans'
import { trackBookingClick, trackPlanClick } from '../../lib/analytics'
import { cn } from '../../lib/cn'
import { getPlanBookingHref, type BookablePlanKey } from '../../lib/integrations'
import { Button } from '../ui'
import { PlanComparison } from './PlanComparison'
import { BookingButton } from '../common/BookingButton'


/** Plan destacado en /planes (decisión de Ricardo, 16/12/2026). «Recomendado», no «más popular»: aún no hay ventas que lo respalden. */
const recommendedPlanKey = 'personalized'

const priceClass =
  'shrink-0 whitespace-nowrap font-sans font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text'

function Includes({ items, notItems = [] }: { items: string[]; notItems?: string[] }) {
  return (
    <>
      <h4 className="mt-6 text-sm font-bold text-vetkathia-text">¿Qué incluye?</h4>
      <ul className="mt-3 grid gap-2.5">
        {items.map((item) => (
          <li className="flex gap-2.5 leading-6 text-vetkathia-text" key={item}>
            <Check
              className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
        {notItems.map((item) => (
          <li className="flex gap-2.5 leading-6 text-vetkathia-muted" key={item}>
            <X className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-muted" aria-hidden="true" />
            <span>
              <span className="sr-only">No incluye: </span>
              {item}
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

/** «Para quién» en una línea, bajo el precio: corto para no alargar la tarjeta. */
function ForWho({ text }: { text: string }) {
  return (
    <p className="mt-3 text-[0.9375rem] leading-6 text-vetkathia-text/85">
      <span className="font-semibold text-vetkathia-text">Para quién: </span>
      {text}
    </p>
  )
}

function ValuationCard({
  featured = true,
  location,
  plan,
}: {
  /** En la home va sola junto a la tabla y se destaca; en /planes destaca el plan recomendado. */
  featured?: boolean
  location: string
  plan: Plan
}) {
  return (
    <article
      aria-labelledby={`plan-${plan.key}`}
      className={cn(
        'flex min-w-0 flex-col rounded-[1.75rem] bg-white p-6 sm:p-8',
        featured
          ? 'border-2 border-vetkathia-primary-dark shadow-card'
          : 'border border-vetkathia-border',
      )}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <p className="text-sm font-semibold text-vetkathia-primary-dark">{plan.when}</p>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-vetkathia-surface px-3 py-1 text-sm font-semibold text-vetkathia-text">
          <Clock className="h-4 w-4" aria-hidden="true" />
          60&nbsp;min
        </p>
      </div>
      <h3
        className="mt-1 text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text"
        id={`plan-${plan.key}`}
      >
        {plan.name}
      </h3>
      <p className={cn(priceClass, 'mt-2 text-[2.5rem]')}>{plan.price}</p>
      <ForWho text={plan.forWho} />

      <Includes items={plan.includes} notItems={plan.notIncludes} />

      <div className="mt-auto pt-6">
        <BookingButton
          fullWidth
          onClick={() => trackPlanClick(plan.name, { location })}
          rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
          size="lg"
        >
          Reservar valoración
        </BookingButton>
      </div>
    </article>
  )
}

/**
 * «Reservar plan»: va directo a su evento de Cal.com (precio total, con la
 * videollamada de valoración incluida), donde se elige hora y se paga. Sin
 * Cal.com o sin legales listas, cae en /contratar (bloqueado). El clic no prueba el pago.
 */
function PlanButton({
  label = 'Reservar plan',
  name,
  planKey,
  amount,
  variant = 'outline',
}: {
  amount: number
  label?: string
  name: string
  planKey: BookablePlanKey
  variant?: 'outline' | 'primary'
}) {
  const href = getPlanBookingHref(planKey)
  const isExternal = href.startsWith('http')

  return (
    <Button
      fullWidth
      onClick={() => {
        trackPlanClick(name)
        if (isExternal) trackBookingClick(name, amount)
      }}
      rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
      size="lg"
      {...(isExternal ? { href } : { to: href })}
      variant={variant}
    >
      {label}
    </Button>
  )
}

function LaterPlanCard({ plan }: { plan: Plan }) {
  const recommended = plan.key === recommendedPlanKey
  return (
    <article
      aria-labelledby={`plan-${plan.key}`}
      className={cn(
        'relative flex min-w-0 flex-col rounded-[1.75rem] p-6 sm:p-8',
        recommended
          ? 'border-2 border-vetkathia-primary-dark bg-white shadow-card'
          : 'border border-vetkathia-border bg-vetkathia-cream',
      )}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <p className="text-sm font-semibold text-vetkathia-muted">{plan.when}</p>
        {recommended ? (
          <p className="rounded-full bg-vetkathia-primary-dark px-3 py-1 text-sm font-semibold text-white">
            Recomendado
          </p>
        ) : null}
      </div>
      <h3
        className="mt-1 text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text"
        id={`plan-${plan.key}`}
      >
        {plan.name}
      </h3>
      <p className={cn(priceClass, 'mt-2 text-[2.5rem]')}>{plan.price}</p>
      <ForWho text={plan.forWho} />
      {plan.extra ? (
        <p className="mt-2 text-sm leading-6 text-vetkathia-muted">
          Incluye la valoración. Si ya la hiciste, pagas{' '}
          <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
        </p>
      ) : null}

      <Includes items={plan.includes} notItems={plan.notIncludes} />
      <div className="mt-auto pt-6">
        <PlanButton
          amount={plan.amount}
          name={plan.name}
          planKey={plan.key}
          variant={recommended ? 'primary' : 'outline'}
        />
      </div>
    </article>
  )
}

/** Planes para animales con patología: dos niveles, mismo contenido. */
function PathologyBlock() {
  return (
    <section
      aria-labelledby="planes-patologia"
      className="mt-5 rounded-[1.75rem] border border-vetkathia-border bg-white p-6 sm:p-8"
    >
      <div className="lg:grid lg:grid-cols-[1fr_1.4fr] lg:gap-10">
        <div>
          <p className="text-sm font-semibold text-vetkathia-muted">Si tiene una enfermedad</p>
          <h3
            className="mt-1 text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text sm:text-2xl"
            id="planes-patologia"
          >
            Plan con patología
          </h3>
          <p className="mt-2 leading-6 text-vetkathia-text/85">
            {pathologyCriterion} Al reservar me lo indicas y lo confirmamos en la
            valoración.
          </p>
          <Includes items={pathologyIncludes} />
        </div>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:self-start">
          {pathologyPlans.map((plan) => (
            <li className="flex flex-col rounded-2xl bg-vetkathia-surface p-5" key={plan.key}>
              <div className="flex items-start justify-between gap-3">
                <h4 className="min-w-0 text-lg font-bold leading-snug text-vetkathia-text">
                  {plan.name}
                </h4>
                <p className="shrink-0 text-right">
                  {plan.fromPrice ? (
                    <span className="block text-sm font-semibold text-vetkathia-muted">desde</span>
                  ) : null}
                  <span className={cn(priceClass, 'block text-[2rem]')}>{euros(plan.amount)}</span>
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-vetkathia-text/85">{plan.examples}</p>
              <p className="mt-3 text-sm leading-6 text-vetkathia-text">
                <strong className="font-semibold">Antes de la cita:</strong> {plan.requirement}
              </p>
              <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                Incluye la valoración. Si ya la hiciste, pagas{' '}
                <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
              </p>
              <div className="mt-auto pt-4">
                {plan.fromPrice ? (
                  <BookingButton
                    fullWidth
                    onClick={() => trackPlanClick(plan.name, { location: 'patologia' })}
                    size="lg"
                    variant="outline"
                  >
                    Reservar valoración
                  </BookingButton>
                ) : (
                  <PlanButton amount={plan.amount} name={plan.name} planKey="pathology-mild" />
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Revisión suelta, precio final por animal y dos animales. */
function PlanNotes() {
  return (
    <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.4fr]">
      <section
        aria-labelledby="revision-puntual"
        className="rounded-[1.75rem] border border-vetkathia-border bg-vetkathia-cream p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-vetkathia-muted">Si ya tienes tu plan</p>
            <h3
              className="mt-1 text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text"
              id="revision-puntual"
            >
              {reviewOffer.name}
            </h3>
          </div>
          <p className={cn(priceClass, 'text-[2rem]')}>{reviewOffer.price}</p>
        </div>
        <p className="mt-2 leading-6 text-vetkathia-text/85">{reviewOffer.description}</p>
        <p className="mt-2 text-sm leading-6 text-vetkathia-muted">{reviewOffer.howTo}</p>
      </section>
      <div className="rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8">
        <p className="font-bold leading-6 text-vetkathia-text">{priceNote}</p>
        <p className="mt-2 leading-6 text-vetkathia-text/85">{twoPetsNote}</p>
      </div>
    </div>
  )
}

/**
 * Tarjetas de precio: la valoración primero y destacada; los planes después,
 * como siguiente paso opcional. Datos de src/data/plans.ts.
 */
export function PlanCards({
  className,
  compact = false,
  location,
}: {
  className?: string
  /** En la home, enlace a /planes bajo las tarjetas. */
  compact?: boolean
  location: string
}) {
  const [valuation, ...later] = plans

  // Home: solo el primer paso y el comparador; las tarjetas de cada plan viven en /planes.
  if (compact) {
    return (
      <div className={className}>
        <div className="grid gap-5 lg:grid-cols-[1fr_1.5fr] lg:items-start">
          <ValuationCard location={location} plan={valuation} />
          <PlanComparison showTitle={false} />
        </div>
        <div className="mt-3 text-center">
          <Link
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text"
            to="/planes"
          >
            Ver todos los planes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="grid gap-5 lg:grid-cols-3">
        <ValuationCard featured={false} location={location} plan={valuation} />
        {later.map((plan) => (
          <LaterPlanCard key={plan.key} plan={plan} />
        ))}
      </div>
      <PathologyBlock />
      <PlanComparison className="mt-5" />
      <PlanNotes />
    </div>
  )
}
