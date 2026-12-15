import {
  ArrowRight,
  Cat,
  Check,
  Dog,
  HeartPulse,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { PriceBreakdown } from '../components/sections/PriceBreakdown'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { Accordion, Button } from '../components/ui'
import { kathiaProfile } from '../data/about'
import { homeFaq, homePlans, trustBenefits } from '../data/home'
import { createHomeStructuredData } from '../data/structuredData'
import { publicTestimonialCases } from '../data/testimonials'
import {
  trackCTAClick,
  trackFAQOpen,
  trackPlanClick,
  trackViewHome,
} from '../lib/analytics'
import { cn } from '../lib/cn'

const bookingHref = '/contratar?plan=valuation'
const bookingLabel = 'Reservar valoración · 59\u00a0€'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'
const kathiaAlt = kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'
const collegiate = kathiaProfile.collegiateNumber
  ? `nº\u00a0${kathiaProfile.collegiateNumber}`
  : null

const visibleHomeFaqIds = ['no-se-plan', 'pago-web', 'veterinario', 'gatos']

const visibleHomeFaq = visibleHomeFaqIds
  .map((id) => homeFaq.find((item) => item.id === id))
  .filter(Boolean) as typeof homeFaq

const heroChecks = [
  'Videollamada de 60\u00a0min desde casa',
  'Perros y gatos, también senior',
  'Revisión de su caso, sin recetas estándar',
]

// Cita literal destacada bajo la foto (solo historias con permiso y cita literal).
// Se usa la última para no repetir la primera tarjeta del carrusel de historias.
const featuredStory = publicTestimonialCases
  .filter((item) => item.quoteMode === 'literal')
  .at(-1)

type ForWhoKey = 'perro' | 'gato' | 'senior'

const forWhoOptions: Array<{
  icon: LucideIcon
  key: ForWhoKey
  label: string
  review: string[]
  text: string
  title: string
}> = [
  {
    icon: Dog,
    key: 'perro',
    review: [
      'Qué come ahora y cómo lo tolera',
      'Su peso y condición corporal',
      'Si conviene cambiar y cómo hacerlo poco a poco',
    ],
    label: 'Perro',
    text: 'Digestiones sensibles, sobrepeso, alergias o un pienso que no termina de sentarle bien. Reviso qué come y cómo le sienta antes de cambiar nada.',
    title: 'Tu perro',
  },
  {
    icon: Cat,
    key: 'gato',
    review: [
      'Su dieta actual y cuánto bebe',
      'Su peso y condición corporal',
      'Cambios graduales que pueda aceptar',
    ],
    label: 'Gato',
    text: 'Su alimentación se plantea desde sus necesidades como especie, no como la de un perro pequeño. Y con cambios graduales, a su ritmo.',
    title: 'Tu gato no es un perro pequeño',
  },
  {
    icon: HeartPulse,
    key: 'senior',
    review: [
      'Apetito, digestión y peso',
      'Diagnósticos o tratamientos que ya tenga',
      'Qué ajustar ahora en su alimentación',
    ],
    label: 'Senior',
    text: 'Con los años cambian sus necesidades, su digestión y a veces su apetito. Revisamos qué le conviene ahora, sin copiar lo que comía de joven.',
    title: 'Se está haciendo mayor',
  },
]

const homeAboutMethod = [
  {
    text: 'Antes de recomendar cambios, reviso qué come, cómo digiere, su edad, salud y rutina.',
    title: 'Antes de recomendar',
  },
  {
    text: 'No fuerzo una única dieta. Busco una opción natural que encaje con el animal y con tu día a día.',
    title: 'Sin dietas únicas',
  },
  {
    text: 'Si veo señales que requieren consulta presencial o seguimiento clínico, te lo diré con claridad.',
    title: 'Criterio y límites claros',
  },
]

/* ---------- Piezas comunes ---------- */

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl lg:text-[3.25rem]'

function BookButton({
  className,
  location,
}: {
  className?: string
  location: string
}) {
  return (
    <Button
      className={className}
      onClick={() => trackCTAClick('Reservar valoración inicial', location)}
      rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
      size="lg"
      to={bookingHref}
    >
      {bookingLabel}
    </Button>
  )
}

function TextLink({
  children,
  className,
  onClick,
  to,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  to: string
}) {
  return (
    <Link
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text',
        className,
      )}
      onClick={onClick}
      to={to}
    >
      {children}
    </Link>
  )
}

/* ---------- 1. Portada ---------- */

function Hero() {
  return (
    <section
      className="relative px-5 pb-10 pt-6 sm:px-8 sm:pb-14 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-14"
      id="nutricion"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-vetkathia-primary-dark">
            <Video className="h-5 w-5" aria-hidden="true" />
            Consulta online con veterinaria colegiada
          </p>

          <h1 className="mt-4 font-sans text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-vetkathia-text min-[380px]:text-[2.6rem] sm:text-[3.75rem] lg:text-[4rem] xl:text-[4.25rem]">
            Nutrición natural veterinaria para{' '}
            <em className="not-italic text-vetkathia-primary-dark">perros y gatos</em>
          </h1>

          <ul className="mt-5 grid gap-2 text-[1.02rem] leading-6 text-vetkathia-text sm:text-lg">
            {heroChecks.map((item) => (
              <li className="flex gap-2.5" key={item}>
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark sm:mt-1"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <BookButton className="w-full sm:w-auto" location="hero" />
            <TextLink className="self-center sm:self-auto" to="#como-funciona">
              Ver cómo funciona
            </TextLink>
          </div>

          <p className="mt-5 text-sm leading-6 text-vetkathia-muted">
            <strong className="font-semibold text-vetkathia-text">Kathia</strong>
            {collegiate ? <>, veterinaria colegiada {collegiate}</> : ', veterinaria'}
          </p>

        </div>

        <div>
          <figure className="relative -mx-5 overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:rounded-[2rem]">
            <img
              alt={kathiaAlt}
              className="aspect-[4/3] w-full object-cover object-[50%_22%] sm:aspect-[16/10] lg:aspect-[5/5] lg:object-[50%_26%]"
              decoding="async"
              height="1200"
              src={kathiaPhoto}
              width="900"
            />
          </figure>
          {featuredStory ? (
            <blockquote className="mt-6 border-l-2 border-vetkathia-primary pl-4">
              <p className="text-[1.05rem] font-semibold leading-7 text-vetkathia-text">
                “{featuredStory.homeQuote ?? featuredStory.shortQuote}”
              </p>
              <footer className="mt-2 text-sm leading-6 text-vetkathia-muted">
                {featuredStory.guardianLabel}
                {' · '}
                <a
                  className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2 hover:text-vetkathia-text"
                  href="#casos"
                >
                  Ver las {publicTestimonialCases.length}&nbsp;historias
                </a>
              </footer>
            </blockquote>
          ) : null}
        </div>
      </div>
    </section>
  )
}

/* ---------- 2. Para quién es ---------- */

function ForWho() {
  const [active, setActive] = useState<ForWhoKey>('perro')
  const option = forWhoOptions.find((item) => item.key === active) ?? forWhoOptions[0]

  return (
    <section className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div>
          <h2 className={h2Class}>¿Para quién es?</h2>
          <p className="mt-4 text-[1.05rem] leading-7 text-vetkathia-text/85">
            Elige tu caso y te cuento qué revisamos en la valoración.
          </p>
          <div
            aria-label="Elige tu caso"
            className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3"
            role="group"
          >
            {forWhoOptions.map(({ icon: Icon, key, label }) => {
              const isActive = active === key
              return (
                <button
                  aria-pressed={isActive}
                  className={cn(
                    'flex cursor-pointer flex-col items-center gap-2 rounded-[1.25rem] border-2 px-2 pb-3 pt-4 text-base font-semibold transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60',
                    isActive
                      ? 'border-vetkathia-primary-dark bg-white text-vetkathia-text shadow-card'
                      : 'border-transparent bg-vetkathia-cream text-vetkathia-text hover:border-vetkathia-border',
                  )}
                  key={key}
                  onClick={() => setActive(key)}
                  type="button"
                >
                  <span
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-200',
                      isActive
                        ? 'bg-vetkathia-primary-dark text-white'
                        : 'bg-vetkathia-accent/20 text-vetkathia-primary-dark',
                    )}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        <div
          aria-live="polite"
          className="relative overflow-hidden rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8"
        >
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-1.5 bg-vetkathia-primary"
          />
          <h3 className="text-2xl font-bold tracking-[-0.01em] text-vetkathia-text">
            {option.title}
          </h3>
          <p className="mt-3 text-[1.05rem] leading-7 text-vetkathia-text/85">{option.text}</p>
          <p className="mt-5 text-sm font-semibold text-vetkathia-primary-dark">
            Qué revisamos
          </p>
          <ul className="mt-2 grid gap-2">
            {option.review.map((item) => (
              <li className="flex gap-2.5 text-vetkathia-text" key={item}>
                <Check
                  className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 border-t border-vetkathia-border pt-4 text-sm leading-6 text-vetkathia-muted">
            Si ya tiene un diagnóstico, valoro siempre antes si necesita atención clínica.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. Cómo funciona ---------- */

function Method() {
  return (
    <section
      className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      id="como-funciona"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2 className={h2Class}>
            Pienso, BARF, cocinada… Es normal no saber por dónde empezar.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Aquí no se cambia por moda. Primero reviso su caso y después decidimos
            juntos qué cambio tiene sentido.
          </p>
        </div>

        <div>
          {/* Raíl con relleno animado al hacer scroll (solo CSS, ver .steps-rail-fill) */}
          <ol className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[1.6rem] top-6 w-0.5 rounded-full bg-vetkathia-border"
            />
            <span
              aria-hidden="true"
              className="steps-rail-fill absolute bottom-6 left-[1.6rem] top-6 w-0.5 rounded-full bg-vetkathia-primary"
            />
            {trustBenefits.map((step, index) => (
              <li
                className="step-reveal relative grid grid-cols-[3.25rem_1fr] gap-4 pb-6 last:pb-0"
                key={step.title}
              >
                <span className="relative z-10 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border-2 border-vetkathia-primary bg-vetkathia-cream font-sans text-xl font-extrabold tabular-nums text-vetkathia-primary-dark shadow-[0_0_0_6px_var(--color-vetkathia-background)]">
                  {index + 1}
                </span>
                <div className="rounded-[1.25rem] border border-vetkathia-border bg-vetkathia-cream px-5 py-4">
                  <h3 className="text-xl font-bold text-vetkathia-text">{step.title}</h3>
                  <p className="mt-1.5 leading-7 text-vetkathia-text/85">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 border-l-2 border-vetkathia-primary pl-4 text-sm leading-6 text-vetkathia-text">
            No sustituye urgencias ni a tu veterinario habitual.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. La valoración ---------- */

function Valuation() {
  const [valuation] = homePlans

  return (
    <section
      className="scroll-mt-24 bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      data-hide-mobile-sticky
      id="planes"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className={cn(h2Class, 'max-w-3xl')}>Cuánto cuesta, sin sorpresas</h2>
        <p className="mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
          Hoy solo reservas la valoración. Si después hace falta un plan completo,
          te lo recomiendo yo, tú decides y lo que ya pagaste se descuenta.
        </p>

        <PriceBreakdown className="mt-8" />

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <h3 className="text-lg font-bold text-vetkathia-text">Qué incluye la valoración</h3>
            <ul className="mt-3 grid gap-2">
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
            <p className="mt-3 text-sm text-vetkathia-muted">Pago con PayPal en Cal.com.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 lg:flex-col lg:items-start">
            <Button
              className="w-full sm:w-auto"
              onClick={() => trackPlanClick(valuation.name)}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
              to={bookingHref}
            >
              {bookingLabel}
            </Button>
            <TextLink
              className="self-center sm:self-auto"
              onClick={() => trackCTAClick('Comparar planes', 'home planes')}
              to="/planes"
            >
              Ver qué incluye cada plan
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. Sobre mí ---------- */

function About() {
  return (
    <section
      className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
      id="sobre-mi"
    >
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-16">
        <img
          alt={kathiaAlt}
          className="hidden aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_25%] lg:block"
          height="1200"
          loading="lazy"
          src={kathiaPhoto}
          width="900"
        />

        <div>
          <h2 className={h2Class}>
            Soy Kathia. Veterinaria, y me dedico a la alimentación de perros y gatos.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Te ayudo a decidir qué cambio tiene sentido para su caso, sin recetas
            universales, sin mensajes extremos y sin improvisar.
          </p>
          {collegiate ? (
            <p className="mt-4 text-sm font-semibold text-vetkathia-text">
              Veterinaria colegiada {collegiate}
            </p>
          ) : null}

          <h3 className="mt-9 text-sm font-semibold text-vetkathia-primary-dark">
            Mi forma de trabajar
          </h3>
          <dl className="mt-3 border-t border-vetkathia-text/80">
            {homeAboutMethod.map((item) => (
              <div
                className="grid gap-1 border-b border-vetkathia-border py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"
                key={item.title}
              >
                <dt className="font-semibold text-vetkathia-text">{item.title}</dt>
                <dd className="leading-7 text-vetkathia-text/85">{item.text}</dd>
              </div>
            ))}
          </dl>
          <TextLink
            className="mt-3"
            onClick={() => trackCTAClick('Conocer mi enfoque', 'home sobre mi')}
            to="/sobre-mi"
          >
            Conocer mi enfoque
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TextLink>
        </div>
      </div>
    </section>
  )
}

/* ---------- 7. Preguntas ---------- */

function Faq() {
  return (
    <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24" id="faq">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className={h2Class}>Antes de reservar</h2>
          <TextLink className="mt-3" to="/faq">
            Ver todas las preguntas
          </TextLink>
        </div>
        <Accordion
          defaultOpenFirst
          items={visibleHomeFaq}
          onItemOpen={(item) => trackFAQOpen(item.title)}
        />
      </div>
    </section>
  )
}

/* ---------- 8. Cierre ---------- */

function FinalCta() {
  return (
    <section
      className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10"
      data-hide-mobile-sticky
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
        <div className="flex-1">
          <h2 className={cn(h2Class, 'max-w-2xl')}>
            Cuéntame cómo come ahora. Lo vemos en 60&nbsp;minutos.
          </h2>
          <p className="mt-4 max-w-2xl leading-7 text-vetkathia-text/85">
            Reservas y pagas en Cal.com. Después rellenas un cuestionario para que
            prepare la cita.
          </p>
          <BookButton className="mt-7 w-full sm:w-auto" location="home final" />
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  useEffect(() => {
    trackViewHome()
  }, [])

  return (
    <>
      <SEOHead
        canonicalPath="/"
        description="Nutrición natural veterinaria online para perros y gatos, también senior. Valoración de 60 minutos por videollamada con Kathia, veterinaria colegiada."
        title="Nutrición natural veterinaria online | VetKathia"
      />
      <StructuredData
        data={createHomeStructuredData(
          visibleHomeFaq.map((item) => ({
            answer: item.content,
            question: item.title,
          })),
        )}
      />

      <Hero />
      <ForWho />
      <Method />
      <Valuation />
      <About />
      <TestimonialsSection />
      <Faq />
      <FinalCta />
    </>
  )
}
