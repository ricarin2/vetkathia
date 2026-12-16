import { ArrowRight, Check, Clock, X } from 'lucide-react'
import { Link } from 'react-router'

import {
  alreadyValuedNote,
  euros,
  pathologyCriterion,
  pathologyIncludes,
  pathologyPlans,
  plans,
  priceNote,
  reviewOffer,
  twoPetsNote,
  valuationPrice,
  type Plan,
} from '../../data/plans'
import { trackPlanClick } from '../../lib/analytics'
import { cn } from '../../lib/cn'
import { PlanComparison } from './PlanComparison'
import { BookingButton } from '../common/BookingButton'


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

function ForWho({ className, text }: { className?: string; text: string }) {
  return (
    <div className={cn('mt-6 rounded-2xl px-4 py-4', className)}>
      <h4 className="text-sm font-bold text-vetkathia-text">¿Es para mí?</h4>
      <p className="mt-1 leading-6 text-vetkathia-text/85">{text}</p>
    </div>
  )
}

function ValuationCard({ plan, location }: { location: string; plan: Plan }) {
  return (
    <article
      aria-labelledby={`plan-${plan.key}`}
      className="flex flex-col rounded-[1.75rem] border-2 border-vetkathia-primary-dark bg-white p-6 shadow-card sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-vetkathia-primary-dark">{plan.when}</p>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-vetkathia-surface px-3 py-1 text-sm font-semibold text-vetkathia-text">
          <Clock className="h-4 w-4" aria-hidden="true" />
          60&nbsp;min
        </p>
      </div>
      <div className="mt-1 flex items-start justify-between gap-4">
        <h3
          className="text-2xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text"
          id={`plan-${plan.key}`}
        >
          {plan.name}
        </h3>
        <p className={cn(priceClass, 'text-[2.75rem]')}>{plan.price}</p>
      </div>

      <Includes items={plan.includes} notItems={plan.notIncludes} />
      <ForWho className="bg-vetkathia-surface" text={plan.forWho} />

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
 * Botón de los planes posteriores: los planes no se compran desde la web
 * (decisión de Ricardo, 16/12/2026). Llevan a la valoración, que es el primer
 * paso; tras la videocita Kathia envía el enlace para pagar la diferencia.
 */
function ValuationFirstButton({
  className,
  name,
}: {
  className?: string
  name: string
}) {
  return (
    <div className={className}>
      <BookingButton
        className="text-balance text-center text-[0.9375rem] xl:whitespace-nowrap"
        fullWidth
        onClick={() => trackPlanClick(name, { location: 'tarjeta plan' })}
        size="md"
        variant="outline"
      >
        Empieza por la valoración · {valuationPrice}
      </BookingButton>
      <p className="mt-2 text-balance text-center text-sm leading-5 text-vetkathia-muted">
        {alreadyValuedNote}
      </p>
    </div>
  )
}

function LaterPlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      aria-labelledby={`plan-${plan.key}`}
      className="flex flex-col rounded-[1.75rem] border border-vetkathia-border bg-vetkathia-cream p-6 sm:p-8"
    >
      <p className="text-sm font-semibold text-vetkathia-muted">{plan.when}</p>
      <div className="mt-1 flex items-start justify-between gap-4">
        <h3
          className="min-w-0 text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text sm:text-2xl"
          id={`plan-${plan.key}`}
        >
          {plan.name}
        </h3>
        <p className={cn(priceClass, 'text-[2rem] sm:text-[2.25rem]')}>{plan.price}</p>
      </div>
      {plan.extra ? (
        <p className="mt-2 text-sm leading-6 text-vetkathia-muted">
          Valoración incluida: si ya la hiciste, pagas{' '}
          <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
        </p>
      ) : null}

      <Includes items={plan.includes} notItems={plan.notIncludes} />
      <ForWho className="bg-white" text={plan.forWho} />
      <ValuationFirstButton className="mt-auto pt-6" name={plan.name} />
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
            <li className="rounded-2xl bg-vetkathia-surface p-5" key={plan.key}>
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
                Valoración incluida: si ya la hiciste, pagas{' '}
                <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-6 max-w-md">
        <ValuationFirstButton name="Plan con patología" />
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
        <ValuationCard location={location} plan={valuation} />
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
