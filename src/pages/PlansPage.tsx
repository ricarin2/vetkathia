import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect } from 'react'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { PlanCards } from '../components/sections/PlanCards'
import { Accordion } from '../components/ui'
import { plansFaq } from '../data/plans'
import { createPlansStructuredData } from '../data/structuredData'
import {
  trackFAQOpen,
  trackPlanClick,
  trackViewPlans,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { BookingButton } from '../components/common/BookingButton'
import { BookingLegalNote } from '../components/common/BookingLegalNote'

const bookingLabel = 'Reservar valoración · 59\u00a0€'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]'

function Accent({ children }: { children: ReactNode }) {
  return <em className="not-italic text-vetkathia-primary-dark">{children}</em>
}

export function PlansPage() {
  useEffect(() => {
    trackViewPlans()
  }, [])

  return (
    <>
      <SEOHead
        canonicalPath="/planes"
        description="Valoración nutricional online de 60 min por 59 €. Si tu perro o gato necesita un plan, pagas solo la diferencia: 89 €, 129 € o, con patología, 139–199 € en total."
        title="Precios de nutrición veterinaria online | VetKathia"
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
            Precios de <Accent>nutrición veterinaria online</Accent>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Todo empieza con una valoración de 59&nbsp;€. El plan, solo si su caso
            lo necesita: te lo recomiendo y tú decides.
          </p>
        </div>
      </section>

      {/* Tarjetas: la valoración primero; los planes, después y solo si hacen falta */}
      <section
        className="scroll-mt-24 px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24"
        data-hide-mobile-sticky
        id="planes"
      >
        <h2 className="sr-only">Planes y precios</h2>
        <PlanCards className="mx-auto max-w-6xl" location="planes" />
        <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-vetkathia-muted">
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
            <BookingButton
              className="w-full sm:w-auto"
              onClick={() => trackPlanClick('Valoración Nutricional')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
            >
              {bookingLabel}
            </BookingButton>
            <BookingLegalNote className="mx-auto mt-3 max-w-sm" />
          </div>
        </div>
      </section>
    </>
  )
}
