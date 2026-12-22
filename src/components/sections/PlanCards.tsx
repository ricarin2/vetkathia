import { ArrowRight, Check, Clock, Mail, X } from 'lucide-react'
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
  type Plan,
} from '../../data/plans'
import { trackBookingClick, trackCTAClick, trackPlanClick } from '../../lib/analytics'
import { cn } from '../../lib/cn'
import { getPlanBookingHref, type BookablePlanKey } from '../../lib/integrations'
import { Button } from '../ui'
import { PlanComparison } from './PlanComparison'
import { BookingButton } from '../common/BookingButton'


/** Plan destacado en la home y en /planes (decisión de Ricardo, 16/12/2026). «Recomendado», no «más popular»: aún no hay ventas que lo respalden. */
const recommendedPlanKey = 'accompaniment'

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

/** «¿Para quién?», bajo el precio, con el mismo formato que «¿Qué incluye?». */
function ForWho({ text }: { text: string }) {
  return (
    <>
      <h4 className="mt-4 text-sm font-bold text-vetkathia-text">¿Para quién?</h4>
      <p className="mt-1 leading-6 text-vetkathia-text/85">{text}</p>
    </>
  )
}

/** Título de cada grupo de planes en /planes, con ancla para llegar directo. */
function GroupHeading({ id, text, title }: { id: string; text: string; title: string }) {
  return (
    <div className="mx-auto mb-6 max-w-2xl scroll-mt-24 text-center lg:mb-10" id={id}>
      <h3 className="text-balance text-[1.625rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-vetkathia-text sm:text-4xl">
        {title}
      </h3>
      <p className="mt-3 leading-7 text-vetkathia-text/85">{text}</p>
    </div>
  )
}

function ValuationCard({ location, plan }: { location: string; plan: Plan }) {
  return (
    <article
      aria-labelledby={`plan-${plan.key}`}
      className="flex min-w-0 flex-col rounded-[1.75rem] border border-vetkathia-border bg-white p-6 sm:p-8"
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
          // En escritorio la tarjeta es estrecha: el precio no debe partir la línea.
          className="whitespace-nowrap lg:px-5 lg:text-base"
          fullWidth
          onClick={() => trackPlanClick(plan.name, { location })}
          rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
          size="lg"
        >
          Reservar valoración · {plan.price}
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
        // El recomendado sobresale un poco en escritorio; en móvil basta el borde y la etiqueta.
        recommended
          ? 'border-2 border-vetkathia-primary-dark bg-white shadow-card lg:-my-3 lg:py-11'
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

/** Planes para animales con patología: una tarjeta por nivel, como el resto de planes. */
function PathologySection() {
  return (
    <section aria-labelledby="planes-patologia" className="mt-16 lg:mt-24">
      <GroupHeading
        id="planes-patologia"
        text={`${pathologyCriterion} Al reservar me lo indicas y lo confirmamos en la valoración.`}
        title="Planes con patología"
      />
      <div className="mx-auto grid max-w-4xl gap-5 lg:grid-cols-2 lg:items-stretch">
        {pathologyPlans.map((plan) => (
          <article
            aria-labelledby={`plan-${plan.key}`}
            className="flex min-w-0 flex-col rounded-[1.75rem] border border-vetkathia-border bg-white p-6 sm:p-8"
            key={plan.key}
          >
            <p className="text-sm font-semibold text-vetkathia-muted">
              {plan.fromPrice ? 'Empieza por la valoración' : 'Plan con seguimiento'}
            </p>
            <h4
              className="mt-1 text-[1.375rem] font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text"
              id={`plan-${plan.key}`}
            >
              {plan.name}
            </h4>
            <p className={cn(priceClass, 'mt-2 text-[2.5rem]')}>
              {plan.fromPrice ? (
                <span className="mr-2 text-base font-semibold tracking-normal text-vetkathia-muted">
                  desde
                </span>
              ) : null}
              {euros(plan.amount)}
            </p>
            <ForWho text={plan.examples} />
            <p className="mt-2 text-sm leading-6 text-vetkathia-muted">
              Incluye la valoración. Si ya la hiciste, pagas{' '}
              <strong className="font-semibold text-vetkathia-text">{plan.extra}</strong> más.
            </p>

            <Includes items={pathologyIncludes} />

            <h4 className="mt-6 text-sm font-bold text-vetkathia-text">
              ¿Qué necesito antes de la cita?
            </h4>
            <p className="mt-1 leading-6 text-vetkathia-text/85">{plan.requirement}</p>

            <div className="mt-auto pt-6">
              {plan.fromPrice ? (
                <BookingButton
                  fullWidth
                  onClick={() => trackPlanClick(plan.name, { location: 'patologia' })}
                  size="lg"
                  variant="outline"
                >
                  Reservar valoración · {plans[0].price}
                </BookingButton>
              ) : (
                <PlanButton amount={plan.amount} name={plan.name} planKey="pathology-mild" />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/**
 * Aviso único bajo las tarjetas: quien ya pagó la valoración no reserva el
 * plan en la web (pagaría la valoración dos veces). Visible a propósito.
 */
function AlreadyValuedNotice() {
  return (
    <p className="mt-8 flex items-start gap-3 rounded-2xl border border-vetkathia-border bg-white p-4 text-base font-semibold leading-6 text-vetkathia-text sm:items-center sm:p-5 lg:mt-10">
      <Mail className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark sm:mt-0" aria-hidden="true" />
      <span>{alreadyValuedNote}</span>
    </p>
  )
}

/** Home: los planes que no llevan tarjeta y el acceso a /planes. */
function MorePlans() {
  return (
    <section
      aria-labelledby="mas-planes"
      className="mt-5 rounded-[1.75rem] border border-vetkathia-border bg-white p-6 sm:p-8 lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-10"
    >
      <div>
        <h3
          className="text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text sm:text-2xl"
          id="mas-planes"
        >
          ¿Tiene una enfermedad diagnosticada?
        </h3>
        <p className="mt-2 leading-6 text-vetkathia-text/85">
          También hay planes con patología.
        </p>
      </div>
      <div className="mt-5 lg:mt-0">
        <ul className="grid gap-3 sm:grid-cols-2">
          {pathologyPlans.map((plan) => (
            <li key={plan.key}>
              <Link
                className="flex min-h-16 items-center justify-between gap-3 rounded-2xl bg-vetkathia-surface px-5 py-3 transition-colors hover:bg-vetkathia-accent/20 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
                onClick={() => trackCTAClick(plan.name, 'home planes')}
                to="/planes#planes-patologia"
              >
                <span className="font-bold text-vetkathia-text">{plan.name}</span>
                <span className="flex items-center gap-2 whitespace-nowrap font-extrabold tabular-nums text-vetkathia-text">
                  {plan.price}
                  <ArrowRight className="h-4 w-4 text-vetkathia-primary-dark" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Button
          className="mt-4 border-2 border-vetkathia-primary-dark text-vetkathia-primary-dark"
          fullWidth
          onClick={() => trackCTAClick('Ver todos los planes', 'home planes')}
          rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
          size="lg"
          to="/planes"
          variant="outline"
        >
          Ver todos los planes
        </Button>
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
 * Tarjetas de precio: valoración (si tienes dudas), Plan Personalizado y Plan
 * con Acompañamiento (recomendado), los dos con la valoración incluida.
 * La home añade solo el bloque que lleva a /planes; /planes, los planes con patología,
 * la tabla comparativa y las notas. Datos de src/data/plans.ts.
 */
export function PlanCards({
  className,
  compact = false,
  location,
}: {
  className?: string
  /** Home: sin tabla ni planes con patología, con un bloque que enlaza a /planes. */
  compact?: boolean
  location: string
}) {
  const [valuation, ...later] = plans

  return (
    <div className={className}>
      {compact ? null : (
        <GroupHeading
          id="sin-patologia"
          text="Para perros y gatos sin un diagnóstico que condicione la dieta."
          title="Planes sin patología"
        />
      )}
      <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
        <ValuationCard location={location} plan={valuation} />
        {later.map((plan) => (
          <LaterPlanCard key={plan.key} plan={plan} />
        ))}
      </div>
      {compact ? <MorePlans /> : null}
      <AlreadyValuedNotice />
      {compact ? null : (
        <>
          <PathologySection />
          <PlanComparison className="mt-16 lg:mt-24" />
          <PlanNotes />
        </>
      )}
    </div>
  )
}
