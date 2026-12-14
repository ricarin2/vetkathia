import {
  ArrowRight,
  CalendarCheck,
  Cat,
  Dog,
  FileText,
  Footprints,
  HeartPulse,
  Mic,
  Quote,
  Scale,
  Sprout,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { WhatsAppIcon } from '../components/common/WhatsAppIcon'
import { PriceBreakdown } from '../components/sections/PriceBreakdown'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { Accordion, Button, Ficha } from '../components/ui'
import { kathiaProfile } from '../data/about'
import { homeFaq } from '../data/home'
import { createHomeStructuredData } from '../data/structuredData'
import {
  trackCTAClick,
  trackFAQOpen,
  trackPlanClick,
  trackViewHome,
} from '../lib/analytics'
import { cn } from '../lib/cn'
import { getWhatsAppHref, integrations } from '../lib/integrations'

const bookingHref = '/contratar?plan=valuation'
const bookingLabel = 'Reservar valoración · 59 €'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'
const kathiaAlt = kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'

const visibleHomeFaqIds = ['no-se-plan', 'pago-web', 'online', 'gatos', 'veterinario']

const visibleHomeFaq = visibleHomeFaqIds
  .map((id) => homeFaq.find((item) => item.id === id))
  .filter(Boolean) as typeof homeFaq

/* ---------- Piezas comunes ---------- */

// Una sola escala: secciones 64 px (móvil) / 96 px (escritorio); títulos centrados.
const sectionClass = 'px-5 py-16 sm:px-8 lg:px-10 lg:py-24'
const h2Class =
  'font-sans text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-vetkathia-text sm:text-5xl'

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

/* ---------- 1. Hero: la promesa ---------- */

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

      {/* Esquema del plan (decorativo, sin datos reales) */}
      <div
        aria-hidden="true"
        className="float-soft absolute -bottom-1 right-3 w-[56%] max-w-[15rem] rounded-2xl border border-vetkathia-border bg-white p-4 shadow-card sm:right-6 lg:-right-6"
      >
        <p className="flex items-center gap-1.5 text-xs font-bold text-vetkathia-primary-dark">
          <FileText className="h-4 w-4" />
          Plan de alimentación
        </p>
        <div className="mt-3 grid gap-1.5">
          <span className="h-1.5 w-full rounded-full bg-vetkathia-border" />
          <span className="h-1.5 w-4/5 rounded-full bg-vetkathia-border" />
          <span className="h-1.5 w-3/5 rounded-full bg-vetkathia-border" />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5 text-[0.7rem] font-semibold text-vetkathia-text">
          <span className="rounded-full bg-vetkathia-surface px-2 py-0.5">Cantidades</span>
          <span className="rounded-full bg-vetkathia-surface px-2 py-0.5">Transición</span>
        </div>
      </div>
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
            Mejor alimentación, mejor día a día. Videoconsulta de 60&nbsp;minutos
            con Kathia, veterinaria.
          </p>
          <BookButton className="mt-7 w-full sm:w-auto" location="hero" />
        </div>

        <VideoCallVisual />
      </div>
    </section>
  )
}

/* ---------- 2. El problema: ¿Te suena? ---------- */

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
      </div>
    </section>
  )
}

/* ---------- 3. La guía: Kathia ---------- */

function Guide() {
  const rows = [
    { label: 'Profesión', value: 'Veterinaria' },
    ...(kathiaProfile.collegiateNumber
      ? [{ label: 'Nº de colegiada', value: kathiaProfile.collegiateNumber }]
      : []),
    { label: 'Me dedico a', value: 'Alimentación de perros y gatos' },
    { label: 'Consulta', value: 'Online, por videollamada' },
  ]

  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="sobre-mi">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <img
          alt={kathiaAlt}
          className="hidden aspect-[4/5] w-full rounded-[1.75rem] object-cover object-[50%_25%] lg:block"
          height="1200"
          loading="lazy"
          src={kathiaPhoto}
          width="900"
        />
        <div>
          <div className="reveal text-center lg:text-left">
            <h2 className={h2Class}>
              Soy Kathia, <Accent>veterinaria</Accent>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8 lg:mx-0">
              Me dedico a la alimentación de perros y gatos. Reviso su caso con
              criterio veterinario antes de cambiar nada.
            </p>
          </div>
          <Ficha className="reveal mx-auto mt-8 max-w-xl lg:mx-0" rows={rows} />
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-vetkathia-muted lg:mx-0">
            Estar colegiada significa que estoy inscrita como veterinaria y sujeta a
            su código deontológico.
          </p>
          <div className="mt-4 text-center lg:text-left">
            <TextLink
              onClick={() => trackCTAClick('Conocer mi enfoque', 'home sobre mi')}
              to="/sobre-mi"
            >
              Conocer mi enfoque
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. El camino: cómo funciona ---------- */

const steps: Array<{ icon: LucideIcon; text: ReactNode; title: ReactNode }> = [
  {
    icon: CalendarCheck,
    text: 'Pagas 59 € en Cal.com y rellenas un cuestionario.',
    title: 'Reservas y me cuentas su caso',
  },
  {
    icon: Video,
    text: '60 minutos para revisar qué come y cómo le sienta.',
    title: (
      <>
        Lo vemos en una <Accent>videollamada</Accent>
      </>
    ),
  },
  {
    icon: FileText,
    text: 'Y si necesita un plan completo, te lo recomiendo.',
    title: (
      <>
        Sabes <Accent>qué cambiar</Accent>
      </>
    ),
  },
]

function HowItWorks() {
  return (
    <section className={cn(sectionClass, 'scroll-mt-24')} id="como-funciona">
      <div className="mx-auto max-w-3xl">
        <SectionHeader>
          Cómo <Accent>funciona</Accent>
        </SectionHeader>

        <ol className="relative mx-auto mt-10 max-w-xl">
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-[1.6rem] top-8 w-0.5 rounded-full bg-vetkathia-border"
          />
          <span
            aria-hidden="true"
            className="steps-rail-fill absolute bottom-8 left-[1.6rem] top-8 w-0.5 rounded-full bg-vetkathia-primary"
          />
          {steps.map(({ icon: Icon, text, title }, index) => (
            <li
              className="step-reveal relative grid grid-cols-[3.25rem_1fr] gap-4 pb-5 last:pb-0"
              key={index}
            >
              <span className="relative z-10 flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full border-2 border-vetkathia-primary bg-vetkathia-cream text-vetkathia-primary-dark shadow-[0_0_0_6px_var(--color-vetkathia-background)]">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="rounded-[1.25rem] border border-vetkathia-border bg-vetkathia-cream px-5 py-4 transition-shadow duration-200 hover:shadow-card">
                <p className="text-xs font-bold text-vetkathia-muted">Paso {index + 1}</p>
                <h3 className="mt-0.5 text-xl font-bold text-vetkathia-text">{title}</h3>
                <p className="mt-1 leading-7 text-vetkathia-text/85">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- 5. El objetivo + historias ---------- */

const goals: Array<{ icon: LucideIcon; title: string }> = [
  { icon: Sprout, title: 'Digestiones más tranquilas' },
  { icon: Scale, title: 'Un peso adecuado para él' },
  { icon: Footprints, title: 'Energía para sus paseos y juegos' },
]

function Goals() {
  return (
    <section className={cn(sectionClass, 'bg-vetkathia-surface pb-0 lg:pb-0')}>
      <div className="mx-auto max-w-4xl">
        <SectionHeader>
          Lo que buscamos <Accent>juntos</Accent>
        </SectionHeader>
        <ul className="mt-8 grid gap-3 sm:grid-cols-3">
          {goals.map(({ icon: Icon, title }) => (
            <li
              className="reveal flex items-center gap-4 rounded-[1.25rem] bg-white p-5 shadow-card transition-transform duration-200 hover:-translate-y-0.5 sm:flex-col sm:text-center"
              key={title}
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-vetkathia-accent/20 text-vetkathia-primary-dark">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="text-lg font-bold leading-snug text-vetkathia-text">{title}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-6 text-vetkathia-muted">
          Cada animal es distinto: trabajamos hacia estos objetivos, sin prometer
          resultados.
        </p>
      </div>
    </section>
  )
}

/* ---------- 6. El precio ---------- */

function Price() {
  return (
    <section
      className={cn(sectionClass, 'scroll-mt-24')}
      data-hide-mobile-sticky
      id="planes"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro="Hoy solo reservas la valoración. Si después hace falta un plan completo, te lo recomiendo y lo que ya pagaste se descuenta.">
          Cuánto cuesta, <Accent>sin sorpresas</Accent>
        </SectionHeader>
        <PriceBreakdown className="reveal mt-10" />
        <div className="mt-8 flex flex-col items-center gap-2">
          <Button
            className="w-full sm:w-auto"
            onClick={() => trackPlanClick('Valoración Nutricional')}
            rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
            size="lg"
            to={bookingHref}
          >
            {bookingLabel}
          </Button>
          <TextLink
            onClick={() => trackCTAClick('Comparar planes', 'home planes')}
            to="/planes"
          >
            Ver qué incluye cada plan
          </TextLink>
        </div>
      </div>
    </section>
  )
}

/* ---------- 7. Dudas frecuentes ---------- */

function Faq() {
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
          <TextLink to="/faq">Ver todas las preguntas</TextLink>
        </div>
        <p className="mt-6 text-center text-sm leading-6 text-vetkathia-muted">
          No sustituye urgencias ni a tu veterinario habitual.
        </p>
      </div>
    </section>
  )
}

/* ---------- 8. Cierre ---------- */

function Closing() {
  const whatsappHref = getWhatsAppHref()

  return (
    <section className={cn(sectionClass, 'bg-vetkathia-accent/15')} data-hide-mobile-sticky>
      <div className="reveal mx-auto max-w-2xl text-center">
        <h2 className={h2Class}>
          ¿Empezamos por <Accent>su alimentación</Accent>?
        </h2>
        <BookButton className="mt-8 w-full sm:w-auto" location="home final" />
        <p className="mt-8 font-semibold text-vetkathia-text">¿Dudas antes de reservar?</p>
        <div className="mt-3 flex flex-col items-center gap-2">
          {whatsappHref ? (
            <a
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vetkathia-border bg-white px-6 font-semibold text-vetkathia-text shadow-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
              href={whatsappHref}
              rel="noreferrer"
              target="_blank"
            >
              <WhatsAppIcon aria-hidden="true" className="h-5 w-5 text-[#1f9d55]" />
              Escríbeme por WhatsApp
            </a>
          ) : null}
          <a
            className="inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
            href={`mailto:${integrations.contactEmail}`}
          >
            {whatsappHref ? 'o escríbeme un email' : `Escríbeme a ${integrations.contactEmail}`}
          </a>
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
        description="Nutrición veterinaria online para perros y gatos, también senior. Valoración de 60 minutos por videollamada con Kathia, veterinaria."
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
      <Problem />
      <Guide />
      <HowItWorks />
      <Goals />
      <TestimonialsSection
        className="pt-10 lg:pt-14"
        intro="Compartidas con permiso. Cada animal es distinto."
        title="Así les fue a otras familias"
      />
      <Price />
      <Faq />
      <Closing />
    </>
  )
}
