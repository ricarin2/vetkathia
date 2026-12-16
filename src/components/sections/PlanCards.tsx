import { ArrowRight, Check, Clock, House, X } from 'lucide-react'
import { Link } from 'react-router'

import {
  homeVisit,
  pathologyIncludes,
  pathologyPlans,
  plans,
  type Plan,
} from '../../data/plans'
import { trackBookingClick, trackPlanClick, trackWhatsAppClick } from '../../lib/analytics'
import { cn } from '../../lib/cn'
import {
  getPlanBookingHref,
  getWhatsAppHref,
  type BookablePlanKey,
} from '../../lib/integrations'
import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { Button } from '../ui'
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

      <BookingButton
        className="mt-6"
        fullWidth
        onClick={() => trackPlanClick(plan.name, { location })}
        rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
        size="lg"
      >
        Reservar valoración
      </BookingButton>
    </article>
  )
}

/**
 * Valoración a domicilio en la Comunidad de Madrid. Sin evento de Cal.com: se
 * pide por WhatsApp con un mensaje genérico (sin datos personales en la URL).
 */
export function HomeVisitCard({
  className,
  location,
}: {
  className?: string
  location: string
}) {
  const whatsappHref = getWhatsAppHref(homeVisit.whatsappMessage)

  return (
    <article
      aria-labelledby={`domicilio-${location}`}
      className={cn(
        'rounded-[1.75rem] border border-vetkathia-border bg-white p-6 sm:p-8',
        className,
      )}
      id="domicilio"
    >
      <div className="flex items-start gap-4">
        <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-vetkathia-accent/20 text-vetkathia-primary-dark sm:flex">
          <House className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-vetkathia-primary-dark">
            Solo en la {homeVisit.area}
          </p>
          <div className="mt-1 flex items-start justify-between gap-4">
            <h3
              className="min-w-0 text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text sm:text-2xl"
              id={`domicilio-${location}`}
            >
              También a domicilio
            </h3>
            <p className={cn(priceClass, 'text-[2rem] sm:text-[2.25rem]')}>{homeVisit.price}</p>
          </div>
          <p className="mt-2 leading-6 text-vetkathia-text/85">{homeVisit.summary}</p>
          <p className="mt-2 text-sm leading-6 text-vetkathia-muted">
            {homeVisit.hours}. El resto del proceso es igual: cuestionario antes de la cita y
            plan solo si lo necesita.
          </p>
          {whatsappHref ? (
            <Button
              className="mt-5 w-full sm:w-auto"
              href={whatsappHref}
              leftIcon={<WhatsAppIcon aria-hidden="true" className="h-5 w-5 text-[#1f9d55]" />}
              onClick={() => {
                trackPlanClick(homeVisit.name, { location })
                trackWhatsAppClick(`domicilio ${location}`)
              }}
              rel="noreferrer"
              size="lg"
              target="_blank"
              variant="outline"
            >
              Pedir cita a domicilio
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  )
}

/**
 * «Contratar» de cada plan: va directo a su evento de Cal.com, donde se elige hora
 * y se paga con tarjeta. Sin Cal.com o sin legales listas, cae en /contratar
 * (estado bloqueado). El clic no prueba el pago.
 */
function PlanButton({
  className = 'mt-6',
  name,
  planKey,
  price,
}: {
  className?: string
  name: string
  planKey: BookablePlanKey
  price: string
}) {
  const href = getPlanBookingHref(planKey)
  const isExternal = href.startsWith('http')

  return (
    <>
      <Button
        className={className}
        fullWidth
        onClick={() => {
          trackPlanClick(name)
          if (isExternal) trackBookingClick(name, Number.parseInt(price, 10) || undefined)
        }}
        rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
        size="lg"
        {...(isExternal ? { href } : { to: href })}
        variant="outline"
      >
        Contratar · {price.replace(' ', '\u00a0')}
      </Button>
    </>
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
      <PlanButton name={plan.name} planKey={plan.key} price={plan.price} />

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
            Al reservar me indicas si tiene alguna enfermedad y lo confirmamos en la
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
                <p className={cn(priceClass, 'text-[2rem]')}>{plan.price}</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-vetkathia-text/85">{plan.examples}</p>
              <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                Valoración incluida: si ya la hiciste, pagas{' '}
                <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
              </p>
              <PlanButton
                className="mt-4"
                name={plan.name}
                planKey={plan.key}
                price={plan.price}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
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
          <div className="grid gap-5">
            <ValuationCard location={location} plan={valuation} />
            <HomeVisitCard location={location} />
          </div>
          <PlanComparison showTitle={false} />
        </div>
        <div className="mt-3 text-center">
          <Link
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text"
            to="/planes"
          >
            Ver todos los planes y contratar
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="grid gap-5 lg:grid-cols-[1.1fr_1fr_1fr] lg:items-start">
        <ValuationCard location={location} plan={valuation} />
        {later.map((plan) => (
          <LaterPlanCard key={plan.key} plan={plan} />
        ))}
      </div>
      <HomeVisitCard className="mt-5" location={location} />
      <PathologyBlock />
      <PlanComparison className="mt-5" />
    </div>
  )
}
