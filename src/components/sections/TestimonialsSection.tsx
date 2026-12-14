import { ArrowRight, PawPrint } from 'lucide-react'
import { Link } from 'react-router'

import {
  hasDemoTestimonialCases,
  homeTestimonialCases,
  type TestimonialCase,
} from '../../data/testimonials'
import { cn } from '../../lib/cn'
import { trackCTAClick } from '../../lib/analytics'

/*
 * Historias de familias. Sin Framer Motion: el hover es CSS y así la librería
 * no entra en el paquete inicial de la home.
 * Móvil: una historia por pantalla con desplazamiento lateral.
 * Escritorio: una historia destacada y el resto en lista.
 */
export function TestimonialsSection({
  className,
  intro,
  title,
}: {
  className?: string
  intro?: string
  title?: string
} = {}) {
  if (homeTestimonialCases.length === 0) return null

  const [featured, ...rest] = homeTestimonialCases

  return (
    <section
      className={cn(
        'scroll-mt-24 overflow-hidden bg-vetkathia-surface px-5 py-16 sm:px-8 lg:px-10 lg:py-24',
        className,
      )}
      id="casos"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
          <div>
            <h2 className="font-sans text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
              {hasDemoTestimonialCases
                ? 'Ejemplos visuales de historias'
                : (title ?? 'Familias que revisaron su alimentación')}
            </h2>
            <p className="mt-4 leading-7 text-vetkathia-text/85">
              {hasDemoTestimonialCases
                ? 'Contenido demo activado manualmente en desarrollo para revisar el diseño.'
                : (intro ??
                  'Compartidas con permiso. Cada animal es distinto y no son una promesa de resultado.')}
            </p>
          </div>
          <Link
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
            onClick={() => trackCTAClick('Ver casos', 'home casos')}
            to="/casos"
          >
            Leer las historias completas
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Móvil y tablet: carrusel, una historia por pantalla */}
        <div
          aria-label="Historias de familias"
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="region"
          tabIndex={0}
        >
          {homeTestimonialCases.map((testimonialCase) => (
            <StoryCard
              className="w-[86%] shrink-0 snap-start sm:w-[24rem]"
              key={testimonialCase.id}
              testimonialCase={testimonialCase}
            />
          ))}
        </div>
        {homeTestimonialCases.length > 1 ? (
          <p className="mt-3 text-sm text-vetkathia-muted lg:hidden">
            Desliza para ver las {homeTestimonialCases.length}&nbsp;historias
          </p>
        ) : null}

        {/* Escritorio: una destacada y el resto en lista */}
        <div className="mt-10 hidden gap-12 lg:grid lg:grid-cols-[1.1fr_0.9fr]">
          <StoryCard featured testimonialCase={featured} />
          <ul className="border-t border-vetkathia-text/80">
            {rest.map((testimonialCase) => (
              <li
                className="flex gap-4 border-b border-vetkathia-border py-5"
                key={testimonialCase.id}
              >
                <CaseAvatar size="sm" testimonialCase={testimonialCase} />
                <div className="min-w-0">
                  <p className="font-semibold text-vetkathia-text">
                    {testimonialCase.petName}
                    <span className="font-normal text-vetkathia-muted">
                      {' · '}
                      {testimonialCase.caseType}
                    </span>
                  </p>
                  <CaseQuote className="mt-1.5 text-base" testimonialCase={testimonialCase} />
                  <p className="mt-2 text-sm text-vetkathia-muted">
                    {testimonialCase.guardianLabel}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 max-w-4xl text-sm leading-6 text-vetkathia-muted">
          {hasDemoTestimonialCases
            ? 'Estos casos solo se muestran en desarrollo cuando la variable de demos está activada.'
            : 'Experiencias individuales compartidas por sus familias. La evolución depende de cada caso y este servicio no sustituye urgencias ni seguimiento clínico habitual.'}
        </p>
      </div>
    </section>
  )
}

function StoryCard({
  className,
  featured = false,
  testimonialCase,
}: {
  className?: string
  featured?: boolean
  testimonialCase: TestimonialCase
}) {
  const speciesLabel = testimonialCase.species === 'gato' ? 'Gato' : 'Perro'

  return (
    <article
      className={cn(
        'flex flex-col rounded-[1.75rem] bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-soft',
        featured && 'p-8 lg:p-10',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <CaseAvatar size={featured ? 'lg' : 'md'} testimonialCase={testimonialCase} />
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-vetkathia-text">
            {testimonialCase.petName}
            {testimonialCase.ageLabel ? (
              <span className="font-normal text-vetkathia-muted">
                {' · '}
                {testimonialCase.ageLabel}
              </span>
            ) : null}
          </h3>
          <p className="mt-0.5 text-sm text-vetkathia-muted">
            {speciesLabel} · {testimonialCase.caseType}
          </p>
        </div>
      </div>

      {testimonialCase.isDemo ? (
        <span className="mt-4 w-fit rounded-full bg-vetkathia-surface px-2.5 py-1 text-sm font-semibold text-vetkathia-primary-dark">
          Demo visual
        </span>
      ) : null}

      <CaseQuote
        className={cn('mt-5', featured ? 'text-2xl leading-9' : 'text-lg leading-8')}
        testimonialCase={testimonialCase}
      />

      <p className="mt-auto pt-5 text-sm font-semibold text-vetkathia-text">
        {testimonialCase.guardianLabel}
      </p>
    </article>
  )
}

function CaseQuote({
  className,
  testimonialCase,
}: {
  className?: string
  testimonialCase: TestimonialCase
}) {
  const quote = testimonialCase.homeQuote ?? testimonialCase.shortQuote
  const classes = cn('font-medium text-vetkathia-text', className)

  // Los resúmenes no van entre comillas: no son palabras literales de la familia.
  if (testimonialCase.quoteMode === 'summary') {
    return <p className={classes}>{quote}</p>
  }

  return <blockquote className={classes}>“{quote}”</blockquote>
}

const avatarSizes = {
  lg: 'h-20 w-20',
  md: 'h-16 w-16',
  sm: 'h-12 w-12',
}

function CaseAvatar({
  size,
  testimonialCase,
}: {
  size: keyof typeof avatarSizes
  testimonialCase: TestimonialCase
}) {
  if (testimonialCase.photoSrc) {
    return (
      <img
        alt={
          testimonialCase.photoAlt ??
          `${testimonialCase.petName}, caso real compartido con permiso`
        }
        className={cn('aspect-square shrink-0 self-start rounded-full object-cover', avatarSizes[size])}
        height="122"
        loading="lazy"
        src={testimonialCase.photoSrc}
        width="122"
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex shrink-0 items-center justify-center rounded-full bg-vetkathia-surface text-vetkathia-primary-dark',
        avatarSizes[size],
      )}
    >
      <PawPrint className="h-6 w-6" />
    </span>
  )
}
