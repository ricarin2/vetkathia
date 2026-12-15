import {
  ArrowRight,
  CalendarCheck,
  Cat,
  Dog,
  FileText,
  HeartPulse,
  Mic,
  Quote,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { WhatsAppIcon } from '../components/common/WhatsAppIcon'
import { PlanCards } from '../components/sections/PlanCards'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { Accordion, Button } from '../components/ui'
import { kathiaProfile } from '../data/about'
import { homeFaq } from '../data/home'
import { createHomeStructuredData } from '../data/structuredData'
import { trackCTAClick, trackFAQOpen, trackViewHome } from '../lib/analytics'
import { cn } from '../lib/cn'
import { getWhatsAppHref, integrations } from '../lib/integrations'

const bookingHref = '/contratar?plan=valuation'
const bookingLabel = 'Reservar valoración · 59 €'
const testHref = '/test-alimentacion'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'
const kathiaAlt = kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'

// Las dudas que más frenan la reserva, en el orden en que surgen.
const visibleHomeFaqIds = [
  'como-funciona',
  'valoracion-o-plan',
  'sigue-con-pienso',
  'gatos',
  'veterinario',
]

const visibleHomeFaq = visibleHomeFaqIds
  .map((id) => homeFaq.find((item) => item.id === id))
  .filter(Boolean) as typeof homeFaq

/* ---------- Piezas comunes ---------- */

// Una sola escala: secciones 64 px (móvil) / 96 px (escritorio).
const sectionClass = 'px-5 py-16 sm:px-8 lg:px-10 lg:py-24'
const h2Class =
  'font-sans text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-vetkathia-text sm:text-5xl'
const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text'

/** Palabra clave en rosa: el mismo acento en toda la web. */
function Accent({ children }: { children: ReactNode }) {
  return <em className="not-italic text-vetkathia-primary-dark">{children}</em>
}

function SectionHeader({
  children,
  intro,
}: {
  children: ReactNode
  intro?: ReactNode
}) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <h2 className={h2Class}>{children}</h2>
      {intro ? (
        <p className="mt-4 text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
          {intro}
        </p>
      ) : null}
    </div>
  )
}

function BookButton({ className, location }: { className?: string; location: string }) {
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

function TestLink({ location }: { location: string }) {
  return (
    <Link
      className={linkClass}
      onClick={() => trackCTAClick('Hacer el test', location)}
      to={testHref}
    >
      Haz el test gratuito (1&nbsp;min)
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </Link>
  )
}

/* ---------- 1. Hero ---------- */

/** Kathia en una videollamada y, asomando, el esquema de un plan: lo que se compra. */
function VideoCallVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] pb-8 lg:max-w-none">
      <div className="overflow-hidden rounded-[1.75rem] bg-vetkathia-text shadow-[0_30px_60px_rgb(59_39_36/0.18)]">
        <div className="flex items-center justify-between px-4 py-2.5 text-xs font-semibold text-white/90">
          <span className="inline-flex items-center gap-2">
            <span className="live-dot h-2 w-2 rounded-full bg-vetkathia-accent" aria-hidden="true" />
            En línea
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Video className="h-4 w-4" aria-hidden="true" />
            Videoconsulta · 60&nbsp;min
          </span>
        </div>
        <img
          alt={kathiaAlt}
          className="aspect-[4/3] w-full object-cover object-[50%_22%] lg:aspect-[5/5]"
          decoding="async"
          fetchPriority="high"
          height="1200"
          src={kathiaPhoto}
          width="900"
        />
        <div className="flex items-center justify-center gap-3 py-3" aria-hidden="true">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
            <Mic className="h-4 w-4" />
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white">
            <Video className="h-4 w-4" />
          </span>
          <span className="h-9 w-14 rounded-full bg-vetkathia-primary" />
        </div>
      </div>

      {/* Comida natural: lo que se trabaja en la consulta */}
      <figure className="float-soft absolute -bottom-1 right-3 w-[46%] max-w-[13rem] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-card sm:right-6 lg:-right-6">
        <img
          alt="Bol de comida natural para perros y gatos"
          className="aspect-[5/4] w-full object-cover"
          decoding="async"
          height="560"
          loading="lazy"
          src="/images/comida-natural-bol.jpg"
          width="680"
        />
      </figure>
    </div>
  )
}

function Hero() {
  return (
    <section className="px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16" id="nutricion">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h1 className="mx-auto max-w-xl font-sans text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem] lg:mx-0 lg:text-[4rem]">
            Nutrición veterinaria online para <Accent>perros&nbsp;y&nbsp;gatos</Accent>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8 lg:mx-0">
            Te ayudo a mejorar la alimentación de tu perro o gato con un plan
            seguro, realista y adaptado a su especie, edad, salud, digestión y
            rutina.
          </p>
          <BookButton className="mt-7 w-full sm:w-auto" location="hero" />
          <div className="mt-2">
            <TestLink location="hero" />
          </div>
        </div>

        <VideoCallVisual />
      </div>
    </section>
  )
}

/* ---------- 2. Cómo funciona y cuánto cuesta ---------- */

const steps: Array<{ icon: LucideIcon; text: string; title: string }> = [
  {
    icon: CalendarCheck,
    text: 'Eliges día y hora. Después me cuentas su caso en un cuestionario.',
    title: 'Reservas la valoración',
  },
  {
    icon: Video,
    text: 'Revisamos qué come, cómo le sienta y qué cambiar primero.',
    title: 'Videollamada de 60 min',
  },
  {
    icon: FileText,
    text: 'Si su caso lo pide, te propongo un plan. Los 59 € se descuentan.',
    title: 'Plan, solo si lo necesita',
  },
]

function HowItWorks() {
  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="como-funciona">
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro="Hoy solo reservas la valoración. El plan llega después, si hace falta, y tú decides.">
          Cómo <Accent>funciona</Accent>
        </SectionHeader>

        <ol className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-8">
          {steps.map(({ icon: Icon, text, title }, index) => (
            <li className="step-reveal flex gap-4 sm:flex-col sm:gap-3" key={title}>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-vetkathia-primary bg-vetkathia-cream text-vetkathia-primary-dark">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-vetkathia-text">
                  <span className="tabular-nums text-vetkathia-primary-dark">{index + 1}.</span>{' '}
                  {title}
                </h3>
                <p className="mt-1 leading-7 text-vetkathia-text/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="scroll-mt-24 pt-12 lg:pt-16" data-hide-mobile-sticky id="planes">
          <PlanCards compact location="home" />
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. ¿Te suena? ---------- */

type CaseKey = 'perro' | 'gato' | 'senior'

const caseOptions: Array<{ icon: LucideIcon; key: CaseKey; label: string; problems: string[] }> = [
  {
    icon: Dog,
    key: 'perro',
    label: 'Perro',
    problems: [
      'Cambias de pienso y nada le sienta bien.',
      'Heces blandas, gases o digestiones flojas a menudo.',
      'Lees de BARF, cocinada, pienso… y no sabes qué es mejor para él.',
    ],
  },
  {
    icon: Cat,
    key: 'gato',
    label: 'Gato',
    problems: [
      'Come poco o es muy selectivo.',
      'Ha ganado peso y no sabes cuánto darle.',
      'Te han dicho que bebe poco y no sabes cómo ayudarle.',
    ],
  },
  {
    icon: HeartPulse,
    key: 'senior',
    label: 'Senior',
    problems: [
      'Come con menos ganas que antes.',
      'Ha perdido o ganado peso con los años.',
      'Tiene un diagnóstico y no sabes qué debe comer ahora.',
    ],
  },
]

function Problem() {
  const [active, setActive] = useState<CaseKey>('perro')
  const option = caseOptions.find((item) => item.key === active) ?? caseOptions[0]

  return (
    <section className={cn(sectionClass, 'bg-vetkathia-surface')}>
      <div className="mx-auto max-w-4xl">
        <SectionHeader intro="Elige tu caso.">
          ¿Te <Accent>suena</Accent>?
        </SectionHeader>

        <div
          aria-label="Elige tu caso"
          className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-2.5 sm:gap-3"
          role="group"
        >
          {caseOptions.map(({ icon: Icon, key, label }) => {
            const isActive = active === key
            return (
              <button
                aria-pressed={isActive}
                className={cn(
                  'flex cursor-pointer flex-col items-center gap-2 rounded-[1.25rem] border-2 px-2 pb-3 pt-4 text-base font-semibold transition-[background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60 active:scale-[0.98]',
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

        <ul aria-live="polite" className="mt-6 grid gap-3 sm:grid-cols-3" key={active}>
          {option.problems.map((problem, index) => (
            <li
              className="panel-in flex gap-3 rounded-[1.25rem] bg-white p-5 shadow-card"
              key={problem}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <Quote className="h-5 w-5 shrink-0 text-vetkathia-primary" aria-hidden="true" />
              <p className="font-semibold leading-6 text-vetkathia-text">{problem}</p>
            </li>
          ))}
        </ul>

        <p className="reveal mx-auto mt-8 max-w-xl text-center text-[1.0625rem] leading-7 text-vetkathia-text/85">
          Es normal. Lo que come influye en <Accent>cómo se siente cada día</Accent>, y no
          hay una dieta que sirva para todos.
        </p>
        <div className="mt-3 text-center">
          <TestLink location="home te suena" />
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. Kathia ---------- */

function Guide() {
  const secondPhoto = kathiaProfile.kathiaSecondPhotoSrc

  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="sobre-mi">
      <div
        className={cn(
          'mx-auto grid max-w-6xl gap-10 lg:items-center lg:gap-16',
          secondPhoto ? 'lg:grid-cols-[0.8fr_1.2fr]' : 'max-w-3xl',
        )}
      >
        {secondPhoto ? (
          <img
            alt={kathiaProfile.kathiaSecondPhotoAlt ?? kathiaAlt}
            className="aspect-[4/5] w-full rounded-[1.75rem] object-cover"
            height="1200"
            loading="lazy"
            src={secondPhoto}
            width="900"
          />
        ) : null}
        <div className={cn('reveal', secondPhoto ? 'text-center lg:text-left' : 'text-center')}>
          <h2 className={h2Class}>
            Soy Kathia, <Accent>veterinaria</Accent>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Me dedico a la alimentación de perros y gatos. Antes de cambiar nada,
            reviso su caso con criterio veterinario y sin radicalismos: pienso,
            cocinada, mixta o BARF, según lo que le encaje.
          </p>
          {kathiaProfile.collegiateNumber ? (
            <p className="mt-5 inline-flex rounded-full border border-vetkathia-border bg-vetkathia-cream px-4 py-2 text-sm font-semibold text-vetkathia-text">
              Veterinaria colegiada · N.º {kathiaProfile.collegiateNumber}
            </p>
          ) : null}
          <div className="mt-3">
            <Link
              className={linkClass}
              onClick={() => trackCTAClick('Conocer mi enfoque', 'home sobre mi')}
              to="/sobre-mi"
            >
              Conocer mi enfoque
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 6. Dudas y cierre ---------- */

function FaqAndClosing() {
  const whatsappHref = getWhatsAppHref()

  return (
    <section className={cn(sectionClass, 'bg-white')} id="faq">
      <div className="mx-auto max-w-3xl">
        <SectionHeader>
          Dudas <Accent>frecuentes</Accent>
        </SectionHeader>
        <Accordion
          className="mt-8"
          items={visibleHomeFaq}
          onItemOpen={(item) => trackFAQOpen(item.title)}
        />
        <div className="mt-4 text-center">
          <Link className={linkClass} to="/faq">
            Ver todas las preguntas
          </Link>
        </div>

        <div
          className="reveal mt-12 rounded-[1.75rem] bg-vetkathia-surface px-4 py-10 text-center sm:px-10"
          data-hide-mobile-sticky
        >
          <h2 className={h2Class}>
            ¿Empezamos por <Accent>su alimentación</Accent>?
          </h2>
          <BookButton className="mt-7 w-full sm:w-auto" location="home final" />
          <p className="mt-6 font-semibold text-vetkathia-text">¿Dudas antes de reservar?</p>
          <div className="mt-2 flex flex-col items-center gap-2">
            {whatsappHref ? (
              <a
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vetkathia-border bg-white px-6 font-semibold text-vetkathia-text transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-card focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                <WhatsAppIcon aria-hidden="true" className="h-5 w-5 text-[#1f9d55]" />
                Escríbeme por WhatsApp
              </a>
            ) : null}
            <a className={linkClass} href={`mailto:${integrations.contactEmail}`}>
              {whatsappHref ? 'o escríbeme un email' : `Escríbeme a ${integrations.contactEmail}`}
            </a>
          </div>
          <p className="mt-6 text-sm leading-6 text-vetkathia-muted">
            No sustituye urgencias ni a tu veterinario habitual.
          </p>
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
        description="Nutrición veterinaria online: dietas naturales personalizadas para tu perro o gato, según su edad, salud y digestión. Valoración de 60 min: 59 €."
        title="Nutrición veterinaria online para perros y gatos | VetKathia"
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
      <HowItWorks />
      <Problem />
      <Guide />
      <TestimonialsSection title="Así les fue a otras familias" />
      <FaqAndClosing />
    </>
  )
}
