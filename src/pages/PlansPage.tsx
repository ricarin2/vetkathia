import { ArrowRight } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { PlanCards } from '../components/sections/PlanCards'
import { Accordion } from '../components/ui'
import { pathologyPlans, plans, plansFaq, valuationPrice } from '../data/plans'
import { createPlansStructuredData } from '../data/structuredData'
import {
  trackFAQOpen,
  trackPlanClick,
  trackViewPlans,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { BookingButton } from '../components/common/BookingButton'

const bookingLabel = `Reservar valoración · ${valuationPrice}`
const [, personalized, accompaniment] = plans
const [pathologyMild, pathologyComplex] = pathologyPlans

const planGroups = [
  { label: 'Planes sin patología', to: '#sin-patologia' },
  { label: 'Planes con patología', to: '#planes-patologia' },
]

const inlineLinkClass =
  'font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]'


export function PlansPage() {
  useEffect(() => {
    trackViewPlans()
  }, [])

  return (
    <>
      <SEOHead
        canonicalPath="/planes"
        description={`Valoración online de 60 min: ${valuationPrice}. Plan con la valoración incluida: ${personalized.price} o ${accompaniment.price} con 1 mes de seguimiento; con patología, ${pathologyMild.price} o ${pathologyComplex.price}. Precio por animal.`}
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
            Precios de nutrición veterinaria online
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Si tienes dudas, empieza por la valoración de {valuationPrice}. Si lo tienes
            claro, reserva el plan directamente: la valoración ya va incluida.
          </p>
          <nav
            aria-label="Ir a cada grupo de planes"
            className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"
          >
            {planGroups.map((group) => (
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-vetkathia-border bg-white px-6 font-semibold text-vetkathia-text transition-colors hover:border-vetkathia-primary-dark focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                key={group.to}
                to={group.to}
              >
                {group.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {/* Tarjetas: la valoración primero; los planes, después y solo si hacen falta */}
      <section
        className="scroll-mt-24 px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24"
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
            Dudas sobre los planes
          </h2>
          <Accordion
            className="mt-8"
            items={plansFaq}
            onItemOpen={(item) => trackFAQOpen(item.title)}
          />
          <p className="mt-6 text-center leading-7 text-vetkathia-muted">
            ¿No sabes si su comida necesita cambios?{' '}
            <Link className={inlineLinkClass} to="/test-alimentacion">
              Haz el test de alimentación gratis (1 min)
            </Link>{' '}
            o lee las{' '}
            <Link className={inlineLinkClass} to="/faq">
              preguntas frecuentes sobre el servicio
            </Link>
            .
          </p>
          <div className="mt-8 text-center">
            <BookingButton
              className="w-full sm:w-auto"
              onClick={() => trackPlanClick('Valoración Nutricional')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
            >
              {bookingLabel}
            </BookingButton>
          </div>
        </div>
      </section>
    </>
  )
}
