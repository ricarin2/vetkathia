import { ArrowRight, Check } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect } from 'react'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { Accordion, Button } from '../components/ui'
import { plansFaq } from '../data/plans'
import { createPlansStructuredData } from '../data/structuredData'
import {
  trackFAQOpen,
  trackPlanClick,
  trackViewPlans,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { type PlanKey } from '../lib/planCheckout'

const bookingHref = '/contratar?plan=valuation'
const bookingLabel = 'Reservar valoración · 59\u00a0€'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]'

const priceClass =
  'font-sans font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text'

function Accent({ children }: { children: ReactNode }) {
  return <em className="not-italic text-vetkathia-primary-dark">{children}</em>
}

type Offer = {
  amount: string
  cta?: boolean
  gets: string[]
  key: PlanKey
  name: string
  note: string
  when: string
}

// Qué obtiene el cliente en cada paso. Precios de src/data/plans.ts.
const offers: Offer[] = [
  {
    amount: '59\u00a0€',
    cta: true,
    gets: [
      'Videollamada de 60\u00a0minutos con Kathia',
      'Cuestionario previo para preparar la cita',
      'Revisión de lo que come y cómo le sienta',
      'Orientación sobre qué cambiar primero',
      'Te digo si necesita un plan completo',
    ],
    key: 'valuation',
    name: 'Valoración Nutricional',
    note: 'Pago con PayPal en Cal.com al reservar.',
    when: 'Hoy · primer paso',
  },
  {
    amount: '+30\u00a0€',
    gets: [
      'Todo lo de la valoración',
      'Plan de alimentación hecho para su caso',
      'Cantidades',
      'Guía de transición paso a paso',
      'Recomendaciones prácticas para casa',
    ],
    key: 'personalized',
    name: 'Plan Personalizado',
    note: '89\u00a0€ en total, valoración incluida.',
    when: 'Solo si te lo recomiendo',
  },
  {
    amount: '+70\u00a0€',
    gets: [
      'Todo lo del Plan Personalizado',
      'Revisión posterior para ver cómo lo lleva',
      'Ajustes del plan',
    ],
    key: 'accompaniment',
    name: 'Plan con Acompañamiento',
    note: '129\u00a0€ en total, valoración incluida.',
    when: 'Si además necesita seguimiento',
  },
]

export function PlansPage() {
  useEffect(() => {
    trackViewPlans()
  }, [])

  return (
    <>
      <SEOHead
        canonicalPath="/planes"
        description="Planes de nutrición veterinaria online para perros y gatos: valoración de 60 minutos por 59 €. Después, solo si lo necesita, plan personalizado o con acompañamiento."
        title="Planes y precios de nutrición veterinaria online | VetKathia"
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
      <section className="px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-sans text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem]">
            Planes y precios de <Accent>nutrición veterinaria online</Accent>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Empiezas con una valoración de 59&nbsp;€. El resto, solo si su caso lo
            necesita: te lo recomiendo y tú decides.
          </p>
        </div>
      </section>

      {/* Qué obtienes en cada paso */}
      <section
        className="scroll-mt-24 px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24"
        data-hide-mobile-sticky
        id="planes"
      >
        <ol className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3 lg:items-start">
          {offers.map((offer) => (
            <li
              aria-labelledby={`plan-${offer.key}`}
              className={cn(
                'reveal flex flex-col rounded-[1.75rem] p-6 sm:p-8',
                offer.cta
                  ? 'border-2 border-vetkathia-primary-dark bg-white shadow-card'
                  : 'border border-vetkathia-border bg-vetkathia-surface',
              )}
              key={offer.key}
            >
              <p
                className={cn(
                  'text-sm font-semibold',
                  offer.cta ? 'text-vetkathia-primary-dark' : 'text-vetkathia-muted',
                )}
              >
                {offer.when}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-4">
                <h2
                  className="text-xl font-extrabold leading-tight tracking-[-0.01em] text-vetkathia-text sm:text-2xl"
                  id={`plan-${offer.key}`}
                >
                  {offer.name}
                </h2>
                <p className={cn(priceClass, offer.cta ? 'text-[2.75rem]' : 'text-[2rem]')}>
                  {offer.amount}
                </p>
              </div>
              <p className="mt-1 text-sm text-vetkathia-muted">{offer.note}</p>

              <p className="mt-5 border-t border-vetkathia-border pt-4 text-sm font-semibold text-vetkathia-text">
                Qué obtienes
              </p>
              <ul className="mt-2 grid gap-2">
                {offer.gets.map((item) => (
                  <li className="flex gap-2.5 text-vetkathia-text" key={item}>
                    <Check
                      className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              {offer.cta ? (
                <Button
                  className="mt-7 whitespace-nowrap"
                  fullWidth
                  onClick={() => trackPlanClick(offer.name)}
                  rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                  size="lg"
                  to={bookingHref}
                >
                  {bookingLabel}
                </Button>
              ) : (
                <p className="mt-6 text-sm leading-6 text-vetkathia-muted">
                  No se reserva aquí: te lo propongo tras la videollamada si tiene
                  sentido, y se paga aparte por PayPal.
                </p>
              )}
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-vetkathia-muted">
          Servicio online y no urgente: no promete curas ni sustituye a tu veterinario
          habitual.
        </p>
      </section>

      {/* Preguntas */}
      <section className="bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className={cn(h2Class, 'reveal text-center')}>
            Dudas sobre los <Accent>planes</Accent>
          </h2>
          <Accordion
            className="mt-8"
            items={plansFaq}
            onItemOpen={(item) => trackFAQOpen(item.title)}
          />
          <div className="mt-8 text-center">
            <Button
              className="w-full sm:w-auto"
              onClick={() => trackPlanClick('Valoración Nutricional')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
              to={bookingHref}
            >
              {bookingLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
