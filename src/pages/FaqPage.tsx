import { ArrowRight } from 'lucide-react'

import { faqCategories, faqItems } from '../data/faq'
import { createFaqPageStructuredData } from '../data/structuredData'
import { trackCTAClick, trackFAQOpen } from '../lib/analytics'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Accordion } from '../components/ui'
import { BookingButton } from '../components/common/BookingButton'

export function FaqPage() {
  return (
    <>
      <SEOHead
        canonicalPath="/faq"
        description="Dudas frecuentes sobre nutrición veterinaria online para perros y gatos: dieta cocinada, BARF, mixta, seniors, transición, pago y límites del servicio."
        title="Preguntas frecuentes sobre nutrición veterinaria online | VetKathia"
      />
      <StructuredData
        data={createFaqPageStructuredData(
          faqItems.map((item) => ({
            answer: item.content,
            question: item.title,
          })),
        )}
      />

      <section className="px-5 pb-8 pt-8 sm:px-8 sm:pt-14 lg:px-10 lg:pb-12 lg:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-sans text-[2.35rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem]">
            Preguntas <em className="not-italic text-vetkathia-primary-dark">frecuentes</em>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Sobre la nutrición veterinaria online para perros y gatos, la valoración,
            el pago y los límites del servicio.
          </p>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-8 sm:pb-20 lg:px-10">
        <div className="mx-auto grid max-w-4xl gap-12">
          {faqCategories.map((category, index) => (
            <section aria-labelledby={`faq-${category.id}`} key={category.id}>
              <div className="mb-4 border-t border-vetkathia-text/80 pt-5">
                <h2
                  className="text-xl font-bold text-vetkathia-text sm:text-2xl"
                  id={`faq-${category.id}`}
                >
                  {category.title}
                </h2>
                <p className="mt-1.5 max-w-2xl leading-7 text-vetkathia-muted">
                  {category.description}
                </p>
              </div>
              <Accordion
                defaultOpenFirst={index === 0}
                items={category.items}
                onItemOpen={(item) => trackFAQOpen(item.title)}
              />
            </section>
          ))}
        </div>
      </section>

      <section className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]">
            ¿Sigues con dudas sobre <em className="not-italic text-vetkathia-primary-dark">su caso</em>?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Lo vemos en la valoración de 60&nbsp;minutos. Reservas y pagas en Cal.com
            y después rellenas el cuestionario para que prepare la cita.
          </p>
          <BookingButton
            className="mt-7 w-full sm:w-auto"
            onClick={() => trackCTAClick('Reservar valoración inicial', 'faq final')}
            rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            size="lg"
          >
            Reservar valoración · 59&nbsp;€
          </BookingButton>
        </div>
      </section>
    </>
  )
}
