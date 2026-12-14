import { ArrowRight, Check } from 'lucide-react'
import { useEffect } from 'react'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { PriceBreakdown } from '../components/sections/PriceBreakdown'
import { Accordion, Button } from '../components/ui'
import { plans, plansFaq } from '../data/plans'
import { createPlansStructuredData } from '../data/structuredData'
import {
  trackFAQOpen,
  trackPlanClick,
  trackViewPlans,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { getPlanKeyFromName, type PlanKey } from '../lib/planCheckout'

const bookingHref = '/contratar?plan=valuation'
const bookingLabel = 'Reservar valoración · 59\u00a0€'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]'

const priceClass =
  'font-sans font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text'

// Lo que se paga de más si ya se hizo la valoración (59 €).
const extraAfterValuation: Partial<Record<PlanKey, string>> = {
  accompaniment: '+70\u00a0€',
  personalized: '+30\u00a0€',
}

// Qué incluye cada plan posterior, en una frase y sin tabla.
const laterPlanSummary: Partial<Record<PlanKey, string>> = {
  accompaniment:
    'Todo lo del Plan Personalizado, más una revisión posterior para ver cómo lo lleva y ajustar el plan.',
  personalized:
    'Plan de alimentación hecho para su caso, con cantidades, guía de transición y recomendaciones prácticas para aplicarlo en casa.',
}

export function PlansPage() {
  useEffect(() => {
    trackViewPlans()
  }, [])

  const valuation = plans[0]
  const laterPlans = plans.slice(1)

  return (
    <>
      <SEOHead
        canonicalPath="/planes"
        description="Valoración nutricional veterinaria de 60 minutos (59 €) para perros y gatos. Después, solo si tu caso lo necesita, Plan Personalizado o con Acompañamiento."
        title="Planes de nutrición natural para perros y gatos | VetKathia"
      />
      <StructuredData
        data={createPlansStructuredData(
          plansFaq.map((item) => ({
            answer: item.content,
            question: item.title,
          })),
        )}
      />

      {/* Portada */}
      <section className="px-5 pb-8 pt-8 sm:px-8 sm:pt-14 lg:px-10 lg:pb-12 lg:pt-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem] lg:text-[3.9rem]">
            Planes y precios de nutrición natural para perros y gatos
          </h1>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Empiezas con una valoración de 59&nbsp;€. Si después hace falta un plan
            completo, te lo recomiendo y tú decides.
          </p>
          <PriceBreakdown className="mt-8" />
          <Button
            className="mt-7 w-full sm:w-auto"
            onClick={() => trackPlanClick('Valoración Nutricional')}
            rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            size="lg"
            to={bookingHref}
          >
            {bookingLabel}
          </Button>
        </div>
      </section>

      <section
        className="scroll-mt-24 px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24"
        data-hide-mobile-sticky
        id="planes"
      >
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* 1. La valoración: lo único que se reserva aquí */}
          <article aria-labelledby="plan-valuation" className="border-t-2 border-vetkathia-text pt-6">
            <h2
              className="text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl"
              id="plan-valuation"
            >
              Qué incluye la valoración
            </h2>
            <p className="mt-3 leading-7 text-vetkathia-text/85">{valuation.bestFor}</p>

            <ul className="mt-5 grid gap-2.5">
              {valuation.includes.map((item) => (
                <li className="flex gap-2.5 text-vetkathia-text" key={item}>
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <Button
              className="mt-7 w-full sm:w-auto"
              onClick={() => trackPlanClick(valuation.name)}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
              to={bookingHref}
            >
              {bookingLabel}
            </Button>
            <p className="mt-4 text-sm leading-6 text-vetkathia-muted">
              Reserva y pago previo con PayPal en Cal.com. Servicio no urgente: no
              promete curas ni sustituye a tu veterinario habitual.
            </p>
          </article>

          {/* 2. Después, solo si hace falta */}
          <div className="rounded-[1.75rem] bg-vetkathia-surface p-6 sm:p-8">
            <h2 className="text-[1.6rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl">
              Qué incluyen los planes
            </h2>
            <p className="mt-3 leading-7 text-vetkathia-text/85">
              No se reservan aquí: te los recomiendo tras la videocita solo si tienen
              sentido para su caso.
            </p>

            <ul className="mt-6">
              {laterPlans.map((plan) => {
                const key = getPlanKeyFromName(plan.name)
                return (
                  <li
                    className="border-t border-vetkathia-text/80 py-5 last:pb-0"
                    key={plan.name}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-bold text-vetkathia-text">{plan.name}</h3>
                      <p className={cn(priceClass, 'text-[1.75rem]')}>
                        {extraAfterValuation[key]}
                      </p>
                    </div>
                    <p className="mt-1 text-sm text-vetkathia-muted">
                      {plan.price.replace(' ', '\u00a0')} en total, valoración incluida
                    </p>
                    <p className="mt-3 leading-7 text-vetkathia-text/85">
                      {laterPlanSummary[key]}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Preguntas */}
      <section className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <h2 className={h2Class}>Preguntas sobre los planes</h2>
            <Button
              className="mt-7 max-lg:hidden"
              onClick={() => trackPlanClick('Valoración Nutricional')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
              to={bookingHref}
            >
              {bookingLabel}
            </Button>
          </div>
          <Accordion items={plansFaq} onItemOpen={(item) => trackFAQOpen(item.title)} />
        </div>
      </section>
    </>
  )
}
