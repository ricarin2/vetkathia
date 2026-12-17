import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, HeartPulse, PawPrint, ShieldCheck } from 'lucide-react'

import {
  displayTestimonialCases,
  hasPublicTestimonialCases,
  type TestimonialCase,
} from '../data/testimonials'
import { trackCTAClick } from '../lib/analytics'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import {
  casesPageDescription,
  createCasesPageStructuredData,
} from '../data/structuredData'
import { Container, Section } from '../components/ui'
import { BookingButton } from '../components/common/BookingButton'
import { valuationPrice } from '../data/plans'

type CaseFilter = 'todos' | TestimonialCase['species']

const filterOptions: Array<{ label: string; value: CaseFilter }> = [
  { label: 'Todos', value: 'todos' },
  { label: 'Perros', value: 'perro' },
  { label: 'Gatos', value: 'gato' },
]

export function CasesPage() {
  const [activeFilter, setActiveFilter] = useState<CaseFilter>('todos')
  const hasCases = displayTestimonialCases.length > 0
  // El filtro solo aparece si hay historias de perros y de gatos.
  const showFilter = new Set(displayTestimonialCases.map((item) => item.species)).size > 1
  const filteredCases = useMemo(() => {
    if (activeFilter === 'todos') return displayTestimonialCases

    return displayTestimonialCases.filter(
      (testimonialCase) => testimonialCase.species === activeFilter,
    )
  }, [activeFilter])

  return (
    <>
      <SEOHead
        canonicalPath="/casos"
        description={
          hasPublicTestimonialCases
            ? casesPageDescription
            : 'Página no indexable de casos de VetKathia, pendiente de publicar historias reales con permiso.'
        }
        noindex={!hasPublicTestimonialCases}
        title={
          hasPublicTestimonialCases
            ? 'Casos reales de alimentación de perros y gatos | VetKathia'
            : 'Casos | VetKathia'
        }
      />
      {hasPublicTestimonialCases ? <StructuredData data={createCasesPageStructuredData()} /> : null}

      <Section spacing="compact" tone="cream">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-vetkathia-primary-dark sm:text-sm">
              Historias reales
            </p>
            <h1 className="mx-auto mt-3 max-w-3xl font-sans text-[2rem] font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-4xl lg:text-[3rem]">
              {hasPublicTestimonialCases
                ? 'Familias que revisaron la alimentación con más criterio.'
                : 'Casos pendientes de publicar'}
            </h1>
            <div className="mx-auto mt-4 max-w-2xl text-base leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
              <p>
                {hasPublicTestimonialCases
                  ? 'Opiniones compartidas con permiso. Cada animal es distinto y estos casos no suponen una promesa de resultado.'
                  : 'No hay historias públicas con permiso explícito en este momento. VetKathia no publica casos, nombres ni fotos sin consentimiento.'}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section spacing="compact" tone="white">
        <Container>
          {hasCases ? (
            <>
              {showFilter ? (
                <div className="flex flex-wrap justify-center gap-2">
                  {filterOptions.map((option) => {
                    const isActive = activeFilter === option.value

                    return (
                      <button
                        className={`min-h-10 rounded-full px-4 text-sm font-bold transition-[background-color,border-color,color] duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-vetkathia-primary-dark/60 ${
                          isActive
                            ? 'bg-vetkathia-primary-dark text-white'
                            : 'border border-vetkathia-border bg-white text-vetkathia-text hover:border-vetkathia-primary hover:bg-vetkathia-background'
                        }`}
                        key={option.value}
                        onClick={() => setActiveFilter(option.value)}
                        type="button"
                      >
                        {option.label}
                      </button>
                    )
                  })}
                </div>
              ) : null}

              <div className="mx-auto mt-8 grid max-w-5xl gap-5 md:grid-cols-2">
                {filteredCases.map((testimonialCase) => (
                  <CaseCard key={testimonialCase.id} testimonialCase={testimonialCase} />
                ))}
              </div>
            </>
          ) : (
            <EmptyCases />
          )}
        </Container>
      </Section>

      <Section spacing="compact" tone="surface">
        <Container size="md">
          <div className="rounded-[1.7rem] bg-white/72 px-5 py-8 text-center shadow-[0_18px_48px_rgba(59,39,36,0.055)] ring-1 ring-white/75 sm:px-8">
            <ShieldCheck
              className="mx-auto h-8 w-8 text-vetkathia-primary-dark"
              aria-hidden="true"
            />
            <h2 className="mt-4 font-sans text-2xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-3xl">
              ¿Quieres revisar su caso con calma?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-vetkathia-muted">
              Empieza por la valoración: 60 minutos por videollamada para revisar lo que come y qué
              cambiar primero. Si después necesita un plan, te lo recomiendo y los {valuationPrice} se
              descuentan.
            </p>
            <BookingButton
              className="mt-7"
              onClick={() => trackCTAClick('Reservar valoración inicial', 'casos final')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            >
              Reservar valoración · {valuationPrice}
            </BookingButton>
            <p className="mt-5 leading-7 text-vetkathia-muted">
              <Link
                className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text"
                to="/planes"
              >
                Ver los planes y precios
              </Link>
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

function EmptyCases() {
  return (
    <div className="mx-auto max-w-3xl rounded-[1.7rem] border border-vetkathia-border/35 bg-vetkathia-cream px-5 py-9 text-center shadow-[0_16px_42px_rgba(59,39,36,0.045)] sm:px-8">
      <div
        className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-vetkathia-surface text-vetkathia-primary-dark ring-1 ring-vetkathia-border/40"
        aria-hidden="true"
      >
        <PawPrint className="h-7 w-7" />
      </div>
      <h2 className="mt-5 font-sans text-2xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text">
        Aún no hay casos reales publicados.
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-vetkathia-muted sm:text-base sm:leading-7">
        No publicamos nombres, fotos ni historias sin consentimiento explícito. Mientras tanto,
        puedes elegir un plan para revisar el contexto de tu perro o gato dentro del servicio
        contratado.
      </p>
      <p className="mx-auto mt-4 max-w-2xl text-xs leading-5 text-vetkathia-muted sm:text-sm sm:leading-6">
        Los casos se publican con permiso de las familias. Cada animal es distinto y los resultados
        pueden variar. Este servicio no sustituye urgencias ni seguimiento clínico habitual.
      </p>
    </div>
  )
}

function CaseCard({ testimonialCase }: { testimonialCase: TestimonialCase }) {
  const speciesLabel = testimonialCase.species === 'gato' ? 'Gato' : 'Perro'

  return (
    <article className="flex h-full flex-col rounded-[1.55rem] border border-vetkathia-border/42 bg-white p-5 shadow-[0_16px_42px_rgba(59,39,36,0.05)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-vetkathia-primary-dark">
            {speciesLabel} · {testimonialCase.caseType}
          </p>
          <h3 className="mt-2 font-sans text-xl font-extrabold leading-tight text-vetkathia-text">
            {testimonialCase.petName}
            {testimonialCase.ageLabel ? (
              <span className="font-semibold text-vetkathia-muted">
                {' '}
                · {testimonialCase.ageLabel}
              </span>
            ) : null}
          </h3>
        </div>
        <CaseVisual testimonialCase={testimonialCase} />
      </div>

      <CaseQuote testimonialCase={testimonialCase} />
      <p className="mt-2 text-sm font-semibold text-vetkathia-primary-dark">
        {testimonialCase.guardianLabel}
      </p>

      <div className="mt-5 grid gap-4 text-sm leading-6 text-vetkathia-muted">
        <CaseDetail label="Contexto" text={testimonialCase.context} />
        <CaseDetail label="Enfoque" text={testimonialCase.approach} />
        <CaseDetail label="Observado por su familia" text={testimonialCase.observedChange} />
      </div>

      <p className="mt-auto pt-5 text-xs leading-5 text-vetkathia-muted">
        Caso individual. No sustituye seguimiento veterinario.
      </p>
    </article>
  )
}

function CaseDetail({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-sm font-semibold text-vetkathia-text">{label}</p>
      <p className="mt-1">{text}</p>
    </div>
  )
}

function CaseQuote({ testimonialCase }: { testimonialCase: TestimonialCase }) {
  const className =
    'mt-5 border-l-2 border-vetkathia-primary/30 pl-4 text-base font-semibold leading-7 text-vetkathia-text'

  if (testimonialCase.quoteMode === 'summary') {
    return <p className={className}>{testimonialCase.shortQuote}</p>
  }

  return <blockquote className={className}>“{testimonialCase.shortQuote}”</blockquote>
}

function CaseVisual({ testimonialCase }: { testimonialCase: TestimonialCase }) {
  if (testimonialCase.photoSrc) {
    return (
      <img
        className="h-16 w-16 shrink-0 rounded-3xl object-cover ring-1 ring-vetkathia-border/40"
        src={testimonialCase.photoSrc}
        alt={
          testimonialCase.photoAlt ?? `${testimonialCase.petName}, caso real compartido con permiso`
        }
      />
    )
  }

  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-vetkathia-surface/76 text-vetkathia-primary-dark ring-1 ring-vetkathia-border/40"
      aria-hidden="true"
    >
      <HeartPulse className="h-7 w-7" />
    </div>
  )
}
