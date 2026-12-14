import { ArrowRight, Check, Minus } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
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
const bookingLabel = 'Reservar valoración · 59 €'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl'

const comparisonRows: Array<{ label: string } & Record<PlanKey, boolean>> = [
  { accompaniment: true, label: 'Videocita online de 60 min', personalized: true, valuation: true },
  { accompaniment: true, label: 'Revisión de su alimentación actual', personalized: true, valuation: true },
  { accompaniment: true, label: 'Plan de alimentación individual', personalized: true, valuation: false },
  { accompaniment: true, label: 'Cantidades', personalized: true, valuation: false },
  { accompaniment: true, label: 'Guía de transición', personalized: true, valuation: false },
  { accompaniment: true, label: 'Revisión posterior', personalized: false, valuation: false },
  { accompaniment: true, label: 'Ajustes del plan', personalized: false, valuation: false },
]

const extraAfterValuation: Partial<Record<PlanKey, string>> = {
  accompaniment: '+70 €',
  personalized: '+30 €',
}

// Pestañas en móvil: el precio cabe siempre en 360 px; el nombre va en aria-label y en el panel.
const tabLabels: Record<PlanKey, { name: string; price: string }> = {
  accompaniment: { name: 'Acompañamiento', price: '129\u00a0€' },
  personalized: { name: 'Personalizado', price: '89\u00a0€' },
  valuation: { name: 'Valoración', price: '59\u00a0€' },
}

export function PlansPage() {
  const [activeKey, setActiveKey] = useState<PlanKey>('valuation')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  useEffect(() => {
    trackViewPlans()
  }, [])

  const planKeys = plans.map((plan) => getPlanKeyFromName(plan.name))

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next =
      (index + (event.key === 'ArrowRight' ? 1 : -1) + planKeys.length) % planKeys.length
    setActiveKey(planKeys[next])
    tabRefs.current[next]?.focus()
  }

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
            Planes de nutrición natural veterinaria para perros y gatos
          </h1>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Siempre se empieza por la valoración de 59&nbsp;€. Después, solo si tu
            caso lo necesita, te recomiendo un plan completo y tú decides.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-vetkathia-muted">
            Reserva y pago previo con PayPal en Cal.com. Servicio no urgente: no
            promete curas ni sustituye a tu veterinario habitual.
          </p>
        </div>
      </section>

      {/* Planes: pestañas en móvil, tres columnas en escritorio */}
      <section
        className="scroll-mt-24 px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10 lg:pb-24"
        data-hide-mobile-sticky
        id="planes"
      >
        <div className="mx-auto max-w-6xl">
          <div
            aria-label="Planes"
            className="grid grid-cols-3 gap-1 rounded-[1.5rem] bg-vetkathia-surface p-1 lg:hidden"
            role="tablist"
          >
            {planKeys.map((key, index) => (
              <button
                aria-controls={`plan-${key}`}
                aria-label={`${tabLabels[key].name}, ${tabLabels[key].price}`}
                aria-selected={activeKey === key}
                className={cn(
                  'min-h-14 cursor-pointer rounded-[1.25rem] px-1 py-1.5 leading-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25',
                  activeKey === key
                    ? 'bg-white text-vetkathia-text shadow-card'
                    : 'text-vetkathia-muted hover:text-vetkathia-text',
                )}
                id={`tab-${key}`}
                key={key}
                onClick={() => setActiveKey(key)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                role="tab"
                tabIndex={activeKey === key ? 0 : -1}
                type="button"
              >
                <span className="block text-base font-extrabold tabular-nums">
                  {tabLabels[key].price}
                </span>
                <span className="block text-xs font-medium">
                  {key === 'valuation' ? 'Valoración' : key === 'personalized' ? 'Plan' : 'Plan + revisión'}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-5 lg:mt-0 lg:grid lg:grid-cols-3 lg:gap-6">
            {plans.map((plan) => {
              const key = getPlanKeyFromName(plan.name)
              const isValuation = key === 'valuation'

              return (
                <article
                  aria-labelledby={`plan-title-${key}`}
                  className={cn(
                    'flex-col rounded-[1.75rem] p-6 sm:p-8 lg:flex',
                    activeKey === key ? 'flex' : 'hidden',
                    isValuation ? 'bg-white shadow-card' : 'bg-vetkathia-surface',
                  )}
                  id={`plan-${key}`}
                  key={plan.name}
                  role="tabpanel"
                >
                  <p className="text-sm font-semibold text-vetkathia-primary-dark">
                    {isValuation ? 'Primer paso, para todos' : 'Solo si te lo recomiendo'}
                  </p>
                  <div className="mt-2 flex items-end justify-between gap-4">
                    <h2
                      className="text-2xl font-bold leading-tight text-vetkathia-text"
                      id={`plan-title-${key}`}
                    >
                      {plan.name}
                    </h2>
                    <p className="font-sans text-[2.5rem] font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text">
                      {plan.price.replace(' ', ' ')}
                    </p>
                  </div>
                  <p className="mt-4 leading-7 text-vetkathia-text/85">{plan.bestFor}</p>

                  <ul className="mt-6 border-t border-vetkathia-text/80">
                    {comparisonRows.map((row) => (
                      <li
                        className={cn(
                          'flex items-center gap-3 border-b border-vetkathia-border py-3',
                          row[key] ? 'text-vetkathia-text' : 'text-vetkathia-muted',
                        )}
                        key={row.label}
                      >
                        {row[key] ? (
                          <Check
                            className="h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                            aria-label="Incluido"
                          />
                        ) : (
                          <Minus className="h-5 w-5 shrink-0" aria-label="No incluido" />
                        )}
                        {row.label}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-7">
                    {isValuation ? (
                      <Button
                        className="whitespace-nowrap lg:px-4 lg:text-base"
                        fullWidth
                        onClick={() => trackPlanClick(plan.name)}
                        size="lg"
                        to={bookingHref}
                      >
                        {bookingLabel}
                      </Button>
                    ) : (
                      <>
                        <p className="text-sm leading-6 text-vetkathia-text">
                          Precio total. Si ya hiciste la valoración, pagas{' '}
                          <strong>{extraAfterValuation[key]}</strong> más.
                        </p>
                        <Button
                          className="mt-4"
                          fullWidth
                          onClick={() => trackPlanClick(plan.name)}
                          to={bookingHref}
                          variant="outline"
                        >
                          Empezar por la valoración
                        </Button>
                      </>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <h2 className={cn(h2Class, 'max-w-3xl')}>¿No sabes cuál necesitas? No hace falta.</h2>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Lo vemos en la valoración. Si después conviene un plan completo, te lo
            explico y decides con calma.
          </p>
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

      {/* Preguntas */}
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <h2 className={h2Class}>Preguntas sobre los planes</h2>
          <Accordion
            defaultOpenFirst
            items={plansFaq}
            onItemOpen={(item) => trackFAQOpen(item.title)}
          />
        </div>
      </section>
    </>
  )
}
