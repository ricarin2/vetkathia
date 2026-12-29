import {
  ArrowRight,
  CalendarCheck,
  Cat,
  Dog,
  FileText,
  HeartPulse,
  Quote,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { PlanCards } from '../components/sections/PlanCards'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { Accordion } from '../components/ui'
import { aboutCredentials, aboutTrustPillars, kathiaProfile } from '../data/about'
import { homeFaq } from '../data/home'
import { createHomeStructuredData } from '../data/structuredData'
import { trackCTAClick, trackFAQOpen, trackViewHome } from '../lib/analytics'
import { cn } from '../lib/cn'
import { BookingButton } from '../components/common/BookingButton'
import { plans, valuationPrice } from '../data/plans'

/** Plan más barato, para el «desde» de la meta description. */
const [, cheapestPlan] = plans

const bookingLabel = `Reservar valoración · ${valuationPrice}`
const testHref = '/test-alimentacion'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-900.webp'
const kathiaSrcSet =
  '/images/kathia-vet-480.webp 480w, /images/kathia-vet-640.webp 640w, /images/kathia-vet-720.webp 720w, /images/kathia-vet-900.webp 900w'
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

function BookButton({
  className,
  label = bookingLabel,
  location,
}: {
  className?: string
  label?: string
  location: string
}) {
  return (
    <BookingButton
      className={className}
      onClick={() => trackCTAClick('Reservar valoración inicial', location)}
      rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
      size="lg"
    >
      {label}
    </BookingButton>
  )
}

function TestLink({ location, question = false }: { location: string; question?: boolean }) {
  return (
    <p className="flex flex-col items-center gap-0.5 text-center">
      {question ? (
        <span className="text-sm text-vetkathia-muted">¿No sabes si su comida es adecuada?</span>
      ) : null}
      <Link
        className={linkClass}
        onClick={() => trackCTAClick('Hacer el test', location)}
        to={testHref}
      >
        Haz el test de alimentación gratis (1&nbsp;min)
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    </p>
  )
}

/* ---------- 1. Hero ---------- */

/** Foto real de Kathia, sin maquetas: quién te va a atender. */
function HeroPhoto() {
  return (
    <figure className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      <img
        alt={kathiaAlt}
        className="aspect-[4/3] w-full rounded-[1.75rem] object-cover object-[50%_22%] shadow-[0_30px_60px_rgb(59_39_36/0.14)] lg:aspect-[5/5]"
        decoding="async"
        fetchPriority="high"
        height="1200"
        sizes="(min-width: 1024px) 34rem, min(calc(100vw - 2.5rem), 26rem)"
        src={kathiaPhoto}
        srcSet={kathiaSrcSet}
        width="900"
      />
      <figcaption className="absolute bottom-3 left-3 rounded-xl bg-white/95 px-3.5 py-2 text-left shadow-card sm:bottom-4 sm:left-4">
        <span className="block text-sm font-bold text-vetkathia-text">Kathia Sovero</span>
        <span className="block text-xs text-vetkathia-muted">
          Veterinaria · Videoconsulta de 60&nbsp;min
        </span>
      </figcaption>
    </figure>
  )
}

function Hero() {
  return (
    <section className="px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16" id="nutricion">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h1 className="mx-auto max-w-xl font-sans text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem] lg:mx-0 lg:text-[4rem]">
            Nutrición veterinaria online <span className="whitespace-nowrap">para <Accent>perros</Accent></span>{' '}
            <Accent>y&nbsp;gatos</Accent>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8 lg:mx-0">
            Te ayudo a mejorar la alimentación de tu perro o gato con criterio
            veterinario y un plan realista, adaptado a su especie, edad, salud,
            digestión y rutina.
          </p>
          <BookButton
            className="mt-7 w-full sm:w-auto"
            label="Reservar valoración"
            location="hero"
          />
          <div className="mt-4 lg:[&>p]:items-start">
            <TestLink location="hero" />
          </div>
        </div>

        <HeroPhoto />
      </div>
    </section>
  )
}

/* ---------- 2. Cómo funciona y cuánto cuesta ---------- */

const steps: Array<{ icon: LucideIcon; text: string; title: string }> = [
  {
    icon: CalendarCheck,
    text: 'La valoración sola o un plan que ya la incluye. Eliges día y hora y me cuentas su caso en un cuestionario.',
    title: 'Reservas tu cita',
  },
  {
    icon: Video,
    text: 'Revisamos qué come, cómo le sienta y qué cambiar primero.',
    title: 'Videollamada de 60 min',
  },
  {
    icon: FileText,
    text: `Si reservaste el plan, te envío el menú. Si solo hiciste la valoración, te digo si conviene un plan y los ${valuationPrice} se descuentan.`,
    title: 'Tu menú o tu siguiente paso',
  },
]

function HowItWorks() {
  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="como-funciona">
      <div className="mx-auto max-w-6xl">
        <SectionHeader intro={`Si tienes dudas, empieza por la valoración de ${valuationPrice}. Si lo tienes claro, reserva el plan con la valoración incluida.`}>
          Cómo funciona
        </SectionHeader>

        <ol className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-8 lg:mt-14 lg:gap-12">
          {steps.map(({ icon: Icon, text, title }, index) => (
            <li className="step-reveal relative flex gap-4 sm:flex-col sm:gap-3" key={title}>
              {/* Escritorio: línea que une los pasos. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-16 right-[-2rem] top-6 hidden h-px bg-vetkathia-border lg:block"
                />
              ) : null}
              <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-vetkathia-primary bg-vetkathia-cream text-vetkathia-primary-dark">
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

        {/* Los precios van en su propio bloque de color para separarlos de los pasos. */}
        <div
          className="-mx-3 mt-14 scroll-mt-24 rounded-[2rem] bg-vetkathia-accent/[0.12] px-4 pb-10 pt-9 sm:mx-0 sm:px-8 lg:mt-20 lg:rounded-[2.5rem] lg:px-12 lg:pb-12 lg:pt-12"
          id="planes"
        >
          <div className="text-center lg:mx-auto lg:max-w-2xl">
            <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-3xl lg:text-4xl">
              Qué incluye cada paso y cuánto cuesta
            </h3>
          </div>
          <PlanCards className="mt-6 lg:mt-8" compact location="home" />
        </div>
      </div>
    </section>
  )
}

/* ---------- 3. ¿Te suena? ---------- */

type CaseKey = 'perro' | 'gato' | 'senior'

const caseOptions: Array<{
  icon: LucideIcon
  key: CaseKey
  label: string
  note: string
  problems: string[]
}> = [
  {
    icon: Dog,
    key: 'perro',
    label: 'Perro',
    note: 'Muchas veces el problema no es el tipo de comida, sino las cantidades o un cambio hecho demasiado rápido. Antes de cambiar de dieta, miramos qué come hoy y cómo le sienta.',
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
    note: 'En gatos importa tanto qué comen como cómo se lo ofrecemos: la textura, el número de tomas y el agua. Pequeños ajustes en casa suelen marcar la diferencia.',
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
    note: 'Con los años cambian sus necesidades. Revisamos su peso, sus análisis y cualquier diagnóstico antes de tocar su dieta, sin prisas y paso a paso.',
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
    <section className={cn(sectionClass, 'rounded-t-[2.5rem] bg-vetkathia-surface lg:rounded-t-[4rem]')}>
      {/* Móvil: columna centrada. Escritorio: casos a la izquierda y nota de Kathia a la derecha. */}
      <div className="mx-auto max-w-4xl lg:grid lg:max-w-6xl lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
        <div>
          <div className="reveal mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
            <h2 className={h2Class}>
              ¿Te suena?
            </h2>
            <p className="mt-4 text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
              Elige tu caso.
            </p>
          </div>

          <div
            aria-label="Elige tu caso"
            className="mx-auto mt-8 grid max-w-md grid-cols-3 gap-2.5 sm:gap-3 lg:mx-0"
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

          <ul
            aria-live="polite"
            className="mt-6 border-t border-vetkathia-border text-left lg:mt-8"
            key={active}
          >
            {option.problems.map((problem, index) => (
              <li
                className="panel-in flex items-baseline gap-3 border-b border-vetkathia-border py-4 lg:items-center lg:gap-4"
                key={problem}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <span
                  aria-hidden="true"
                  className="relative top-[-2px] h-2 w-2 shrink-0 rounded-full bg-vetkathia-primary-dark lg:top-0"
                />
                <p className="font-semibold leading-6 text-vetkathia-text lg:text-lg">{problem}</p>
              </li>
            ))}
          </ul>

          <p className="reveal mx-auto mt-8 max-w-xl text-center text-[1.0625rem] leading-7 text-vetkathia-text/85 lg:mx-0 lg:text-left">
            Lo que come influye en cómo se siente cada día. En la
            valoración revisamos justo esto y te digo qué cambiar primero.
          </p>
          <div className="mt-3 text-center lg:text-left lg:[&>p]:items-start">
            <TestLink location="home te suena" question />
            <p className="mt-1 text-sm text-vetkathia-muted">
              <Link
                className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text"
                onClick={() => trackCTAClick('Calculadora de edad', 'home te suena')}
                to="/calculadora-edad-perro-gato"
              >
                Calcula su edad en años humanos
              </Link>
            </p>
          </div>
        </div>

        {/* Nota de Kathia: solo en escritorio, donde la columna derecha quedaba vacía.
            Imagen distinta a la del hero y «Soy Kathia» para no repetir la misma foto. */}
        <aside className="reveal relative hidden overflow-hidden rounded-[2rem] bg-white shadow-card lg:block lg:self-center">
          <figure>
            <img
              alt="Kathia con un cuenco de comida casera y un perro"
              className="aspect-[4/5] w-full object-cover"
              height="1125"
              loading="lazy"
              sizes="(min-width: 1024px) 28rem, 1px"
              src="/images/kathia-perro-480.webp"
              srcSet="/images/kathia-perro-480.webp 480w, /images/kathia-perro-900.webp 900w"
              width="900"
            />
          </figure>
          <div className="p-9 pt-7">
            <Quote aria-hidden="true" className="h-7 w-7 text-vetkathia-primary" />
            <p
              className="panel-in mt-3 text-xl font-medium leading-8 text-vetkathia-text"
              key={active}
            >
              {option.note}
            </p>
            <p className="mt-6 border-t border-vetkathia-border pt-4 text-sm text-vetkathia-muted">
              <span className="font-bold text-vetkathia-text">Kathia</span> · Veterinaria, nutrición de
              perros y gatos
            </p>
          </div>
        </aside>
      </div>
    </section>
  )
}

/* ---------- 4. Kathia ---------- */

function Guide() {
  const pillars = aboutTrustPillars.slice(0, 3)
  const credentials: { label: string; value: string }[] = [
    {
      label: 'Formación',
      value: aboutCredentials.degree,
    },
    {
      label: 'Formación en nutrición',
      value: `${aboutCredentials.postgraduate.name} · ${aboutCredentials.postgraduate.university}`,
    },
    ...(kathiaProfile.collegiateNumber
      ? [
          {
            label: 'Colegiada',
            value: `Colegio de Veterinarios de Madrid · n.º ${kathiaProfile.collegiateNumber}`,
          },
        ]
      : []),
    {
      label: 'Colabora con',
      value: 'Naturcanin, como asesora de nutrición',
    },
  ]

  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="sobre-mi">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-x-20 lg:gap-y-8">
        <div className="reveal text-center lg:col-start-2 lg:row-start-1 lg:self-end lg:text-left">
          <h2 className={h2Class}>
            Soy Kathia, veterinaria nutricionista
          </h2>
          <p className="mx-auto mt-4 max-w-md text-[0.9375rem] leading-6 text-vetkathia-text/85 sm:text-lg sm:leading-8 lg:mx-0">
            Ayudo a familias a alimentar mejor a su perro o gato, sobre todo si es
            senior o tiene la digestión delicada. Cada caso lo reviso yo.
          </p>

        </div>

        {/* Foto y datos verificables, sin iconos ni tarjetas: como una ficha impresa. */}
        <div className="reveal mx-auto w-full max-w-md lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center">
          <div className="grid grid-cols-[6.5rem_1fr] items-start gap-5 sm:grid-cols-[9rem_1fr] lg:grid-cols-[13rem_1fr] lg:gap-8">
            {/* En escritorio la foto con el yorkshire ya sale justo encima, en «¿Te suena?». */}
            <picture>
              <source media="(min-width: 1024px)" sizes="13rem" srcSet={kathiaSrcSet} />
              <img
                alt={kathiaAlt}
                className="aspect-[4/5] w-full rounded-2xl object-cover lg:object-[50%_18%]"
                height="600"
                loading="lazy"
                sizes="9rem"
                src="/images/kathia-perro-480.webp"
                srcSet="/images/kathia-perro-480.webp 480w, /images/kathia-perro-900.webp 900w"
                width="480"
              />
            </picture>
            <div className="min-w-0">
              <p className="text-xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-2xl">
                Kathia Sovero
              </p>
              <p className="text-[0.9375rem] text-vetkathia-muted">
                Veterinaria · Nutrición de perros y gatos
              </p>
              <dl className="mt-4 border-t border-vetkathia-text/80 text-left">
                {credentials.map(({ label, value }) => (
                  <div className="border-b border-vetkathia-border py-2.5" key={label}>
                    <dt className="text-[0.8125rem] text-vetkathia-muted">{label}</dt>
                    <dd className="font-semibold leading-6 text-vetkathia-text">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
        <div className="reveal lg:col-start-2 lg:row-start-2 lg:self-start">
          <ul className="mx-auto mt-0 grid max-w-2xl gap-5 text-left sm:grid-cols-3 sm:gap-6 lg:mx-0 lg:max-w-none lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-vetkathia-border">
            {pillars.map((pillar) => (
              <li
                className="border-t-2 border-vetkathia-primary pt-4 lg:grid lg:grid-cols-[13rem_1fr] lg:gap-6 lg:border-t-0 lg:border-vetkathia-border lg:py-4 lg:first:pt-0"
                key={pillar.title}
              >
                <h3 className="font-bold text-vetkathia-text">{pillar.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-6 text-vetkathia-text/85 lg:mt-0">
                  {pillar.text}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-center lg:mt-8 lg:text-left">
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
  return (
    <section className={cn(sectionClass, 'bg-white')} id="faq">
      <div className="mx-auto max-w-3xl">
        <SectionHeader>
          Dudas frecuentes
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
        >
          <h2 className={h2Class}>
            ¿Empezamos por su alimentación?
          </h2>
          <p className="mx-auto mt-3 max-w-md leading-7 text-vetkathia-text/85">
            Valoración de 60&nbsp;min por videollamada, {valuationPrice}. El plan, solo si
            lo necesita.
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
        description={`Consulta online de nutrición veterinaria para perros y gatos, también senior. 60 min con Kathia, veterinaria colegiada: ${valuationPrice}. Planes desde ${cheapestPlan.price}.`}
        title="Veterinaria nutricionista online para perros y gatos | VetKathia"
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
