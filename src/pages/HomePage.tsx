import {
  ArrowRight,
  Check,
  ClipboardCheck,
  HeartPulse,
  ShieldCheck,
  Video,
} from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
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

const heroFacts = [
  { description: 'Online, desde casa', icon: Video, label: 'Videocita 60\u00a0min' },
  { description: 'Valoración inicial', icon: ClipboardCheck, label: '59\u00a0€' },
  { description: 'También senior', icon: HeartPulse, label: 'Perros y gatos' },
  { description: 'Sin recetas estándar', icon: ShieldCheck, label: 'Plan adaptado' },
]

const forWhoRows = [
  {
    text: 'Cambian sus necesidades, su digestión y a veces su apetito. Revisamos qué le conviene ahora.',
    title: 'Tu perro o gato se hace mayor',
  },
  {
    text: 'Su alimentación se plantea desde sus necesidades como especie, no como la de un perro pequeño.',
    title: 'Tienes un gato',
  },
  {
    text: 'Digestiones sensibles, sobrepeso, alergias o un diagnóstico previo. Siempre valorando si necesita atención clínica antes.',
    title: 'Ya tiene un problema o digiere mal',
  },
]

const dietOptions = [
  'Comida cocinada',
  'Alimentación mixta',
  'BARF',
  'Natural comercial',
  'Transición gradual',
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

/**
 * La "ficha": filas separadas por líneas finas, etiqueta a la izquierda y dato
 * a la derecha, como una historia clínica en papel. Sustituye a chips y tarjetas.
 */
function Ficha({
  className,
  rows,
}: {
  className?: string
  rows: Array<{ label: string; value: ReactNode }>
}) {
  return (
    <dl className={cn('border-t border-vetkathia-text/80', className)}>
      {rows.map((row) => (
        <div
          className="flex items-baseline justify-between gap-4 border-b border-vetkathia-border py-3"
          key={row.label}
        >
          <dt className="text-sm text-vetkathia-muted">{row.label}</dt>
          <dd className="text-right font-semibold text-vetkathia-text">{row.value}</dd>
        </div>
      ))}
    </dl>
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

          <p className="mt-4 max-w-xl text-[1rem] leading-[1.6] text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Te ayudo a mejorar la alimentación de tu perro o gato con un plan
            realista, adaptado a su especie, edad, salud, digestión y rutina.
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <BookButton className="w-full sm:w-auto" location="hero" />
            <TextLink className="max-sm:hidden" to="#como-funciona">
              Cómo funciona
            </TextLink>
          </div>

          <div className="mt-5 flex items-center gap-3 text-sm text-vetkathia-muted">
            <img
              alt=""
              className="aspect-square h-11 w-11 shrink-0 rounded-full object-cover object-[50%_18%] ring-2 ring-white"
              height="44"
              src={kathiaPhoto}
              width="44"
            />
            <p className="leading-5">
              <strong className="font-semibold text-vetkathia-text">Kathia</strong>
              {collegiate ? <>, veterinaria colegiada {collegiate}</> : ', veterinaria'}
              {publicTestimonialCases.length > 0 ? (
                <>
                  <br />
                  <a
                    className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2 hover:text-vetkathia-text"
                    href="#casos"
                  >
                    {publicTestimonialCases.length}&nbsp;historias reales de familias
                  </a>
                </>
              ) : null}
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-vetkathia-border pt-5 lg:mt-10">
            {heroFacts.map(({ description, icon: Icon, label }) => (
              <li className="flex items-start gap-2.5" key={label}>
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.95rem] font-semibold leading-tight text-vetkathia-text">
                    {label}
                  </p>
                  <p className="mt-0.5 text-[0.85rem] leading-5 text-vetkathia-muted">
                    {description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative -mx-5 overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:rounded-[2rem]">
          <img
            alt={kathiaAlt}
            className="aspect-[4/3] w-full object-cover object-[50%_22%] sm:aspect-[16/10] lg:aspect-[4/5] lg:object-[50%_30%]"
            decoding="async"
            height="1200"
            src={kathiaPhoto}
            width="900"
          />
          <figcaption className="absolute bottom-3 left-5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-vetkathia-text sm:left-4">
            Kathia, veterinaria colegiada
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- 2. Para quién es ---------- */

function ForWho() {
  return (
    <section className="bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className={cn(h2Class, 'max-w-3xl')}>¿Es para vosotros?</h2>
        <ul className="mt-8 border-t border-vetkathia-text/80 lg:grid lg:grid-cols-3 lg:divide-x lg:divide-vetkathia-border lg:border-b lg:border-b-vetkathia-border">
          {forWhoRows.map((row) => (
            <li
              className="border-b border-vetkathia-border py-5 lg:border-b-0 lg:px-8 lg:py-8 lg:first:pl-0 lg:last:pr-0"
              key={row.title}
            >
              <h3 className="text-xl font-bold tracking-[-0.01em] text-vetkathia-text">
                {row.title}
              </h3>
              <p className="mt-2 leading-7 text-vetkathia-text/85">{row.text}</p>
            </li>
          ))}
        </ul>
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
          <p className="mt-5 text-sm leading-6 text-vetkathia-muted">
            Según el caso: {dietOptions.join(' · ')}.
          </p>
        </div>

        <div>
          <ol>
            {trustBenefits.map((step, index) => (
              <li
                className="relative grid grid-cols-[2.75rem_1fr] gap-4 pb-8 last:pb-0"
                key={step.title}
              >
                {index < trustBenefits.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[1.35rem] top-12 w-px bg-vetkathia-border"
                  />
                ) : null}
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-vetkathia-text/80 bg-vetkathia-background font-sans text-lg font-extrabold tabular-nums text-vetkathia-text">
                  {index + 1}
                </span>
                <div className="pt-2">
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
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start lg:gap-16">
        <div>
          <h2 className={h2Class}>Siempre se empieza por la valoración</h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            En 60&nbsp;minutos revisamos su caso. Si después hace falta un plan
            completo, te lo recomiendo yo y tú decides.
          </p>

          <article className="mt-8 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8">
            <div className="flex items-end justify-between gap-4">
              <h3 className="text-xl font-bold text-vetkathia-text sm:text-2xl">
                {valuation.name}
              </h3>
              <p className="font-sans text-[2.5rem] font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text">
                {valuation.price.replace(' ', '\u00a0')}
              </p>
            </div>
            <Ficha
              className="mt-5"
              rows={[
                { label: 'Duración', value: '60\u00a0min' },
                { label: 'Formato', value: 'Videollamada' },
                { label: 'Antes de la cita', value: 'Cuestionario' },
                { label: 'Pago', value: 'PayPal en Cal.com' },
              ]}
            />
            <ul className="mt-5 grid gap-2">
              {valuation.includes.slice(2).map((item) => (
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
          </article>
        </div>

        <div className="lg:pt-4">
          <h3 className="text-xl font-bold text-vetkathia-text">Y después</h3>
          <p className="mt-2 leading-7 text-vetkathia-text/85">
            Solo si tu caso lo necesita, te recomiendo un plan completo. Nunca es
            automático.
          </p>
          <Ficha
            className="mt-5"
            rows={[
              { label: 'Plan Personalizado · 89\u00a0€ total', value: '+30\u00a0€' },
              { label: 'Con Acompañamiento · 129\u00a0€ total', value: '+70\u00a0€' },
            ]}
          />
          <TextLink
            className="mt-3"
            onClick={() => trackCTAClick('Comparar planes', 'home planes')}
            to="/planes"
          >
            Ver qué incluye cada plan
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TextLink>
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
