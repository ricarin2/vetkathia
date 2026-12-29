import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Cat,
  ClipboardList,
  Dog,
  GraduationCap,
  Handshake,
  HeartPulse,
  MessageCircle,
  ShieldAlert,
  Stethoscope,
  Video,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import {
  aboutApproach,
  aboutCaseTypes,
  aboutCredentials,
  aboutLimits,
  aboutTrustPillars,
  kathiaProfile,
} from '../data/about'
import { pathologyPlans, plans, valuationPrice } from '../data/plans'
import {
  aboutPageDescription,
  createAboutPageStructuredData,
} from '../data/structuredData'
import { trackCTAClick } from '../lib/analytics'
import { cn } from '../lib/cn'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { BookingButton } from '../components/common/BookingButton'

const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-900.webp'
const kathiaSrcSet =
  '/images/kathia-vet-480.webp 480w, /images/kathia-vet-640.webp 640w, /images/kathia-vet-720.webp 720w, /images/kathia-vet-900.webp 900w'
const kathiaAlt =
  'Kathia Sovero, veterinaria nutricionista de VetKathia, con uniforme y fonendoscopio'

const bookingLabel = `Reservar valoración · ${valuationPrice}`

// Misma escala que la home.
const sectionClass = 'px-5 py-16 sm:px-8 lg:px-10 lg:py-24'
const h2Class =
  'font-sans text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-vetkathia-text sm:text-5xl'
const linkClass =
  'inline-flex min-h-11 items-center gap-1.5 font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 transition-colors hover:text-vetkathia-text'

function Accent({ children }: { children: ReactNode }) {
  return <em className="not-italic text-vetkathia-primary-dark">{children}</em>
}

/** Icono en círculo: el mismo recurso que «Cómo funciona» y «¿Te suena?» en la home. */
function IconCircle({ icon: Icon, tone = 'soft' }: { icon: LucideIcon; tone?: 'soft' | 'ring' }) {
  return (
    <span
      className={cn(
        'flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-vetkathia-primary-dark',
        tone === 'ring'
          ? 'border-2 border-vetkathia-primary bg-vetkathia-cream'
          : 'bg-vetkathia-accent/20',
      )}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
    </span>
  )
}

function BookButton({ className, location }: { className?: string; location: string }) {
  return (
    <BookingButton
      className={className}
      onClick={() => trackCTAClick('Reservar valoración inicial', location)}
      rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
      size="lg"
    >
      {bookingLabel}
    </BookingButton>
  )
}

/* ---------- 1. Portada ---------- */

function Hero() {
  return (
    <section className="px-5 pb-12 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-20 lg:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="text-center lg:text-left">
          <h1 className="mx-auto max-w-xl font-sans text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.5rem] lg:mx-0 lg:text-[4rem]">
            Soy Kathia, <Accent>veterinaria nutricionista</Accent>
          </h1>
          <p className="mx-auto mt-5 max-w-md text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8 lg:mx-0">
            Ayudo a familias a alimentar mejor a su perro o gato, sobre todo si
            es senior o tiene la digestión delicada. Sin dietas de moda: un plan
            realista, adaptado a su edad, su salud y vuestra rutina.
          </p>
          <BookButton className="mt-7 w-full sm:w-auto" location="sobre mi hero" />
          <p className="mt-3 text-sm text-vetkathia-muted">
            Videollamada de 60&nbsp;min. Cada caso lo reviso yo.
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <img
            alt={kathiaAlt}
            className="aspect-[4/3] w-full rounded-[1.75rem] object-cover object-[50%_22%] lg:aspect-[5/5]"
            decoding="async"
            fetchPriority="high"
            height="1200"
            sizes="(min-width: 1024px) 34rem, min(calc(100vw - 2.5rem), 26rem)"
            src={kathiaPhoto}
            srcSet={kathiaSrcSet}
            width="900"
          />
          <figcaption className="absolute bottom-3 left-3 rounded-xl bg-white px-3.5 py-2 text-left sm:bottom-4 sm:left-4">
            <span className="block text-sm font-bold text-vetkathia-text">Kathia Sovero</span>
            <span className="block text-xs text-vetkathia-muted">
              Veterinaria colegiada · Consulta online
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- 2. Datos verificables ---------- */

function Credentials() {
  const { postgraduate } = aboutCredentials
  const items: Array<{ detail?: string; icon: LucideIcon; label: string; value: string }> = [
    {
      icon: GraduationCap,
      label: 'Formación',
      value: aboutCredentials.degree,
    },
    {
      detail: `${postgraduate.title} · ${postgraduate.university}`,
      icon: BookOpen,
      label: 'Formación en nutrición',
      value: postgraduate.name,
    },
    ...(kathiaProfile.collegiateNumber
      ? [
          {
            icon: BadgeCheck,
            label: 'Colegiada',
            value: `Colegio de Veterinarios de Madrid, n.º\u00a0${kathiaProfile.collegiateNumber}`,
          },
        ]
      : []),
    {
      icon: Handshake,
      label: 'Colabora con',
      value: 'Naturcanin, como asesora de nutrición',
    },
    {
      icon: Video,
      label: 'Consulta',
      value: 'Online, por videollamada de 60\u00a0min',
    },
  ]

  return (
    <section aria-labelledby="datos" className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-vetkathia-accent/[0.12] px-5 py-8 sm:px-8 lg:rounded-[2.5rem] lg:px-12 lg:py-12">
        <h2 className="text-center text-2xl font-extrabold tracking-[-0.02em] text-vetkathia-text sm:text-3xl lg:text-left" id="datos">
          Quién te atiende
        </h2>
        <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-5 lg:gap-6">
          {items.map(({ detail, icon, label, value }) => (
            <div className="flex items-start gap-4 lg:flex-col lg:gap-3" key={label}>
              <IconCircle icon={icon} tone="ring" />
              <div>
                <dt className="text-sm text-vetkathia-muted">{label}</dt>
                <dd className="font-semibold leading-6 text-vetkathia-text">
                  {value}
                  {detail ? (
                    <span className="mt-1 block text-sm font-normal leading-5 text-vetkathia-muted">
                      {detail}
                    </span>
                  ) : null}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ---------- 3. Cómo trabajo ---------- */

const pillarIcons: LucideIcon[] = [Stethoscope, MessageCircle, ClipboardList]

function HowIWork() {
  const pillars = aboutTrustPillars.slice(0, 3)

  return (
    <section className={cn(sectionClass, 'scroll-mt-24 bg-white')} id="enfoque">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={h2Class}>Cómo trabajo</h2>
          <p className="mt-4 text-[1.0625rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Natural no significa improvisado. Antes de cambiar nada, miro el caso
            entero.
          </p>
        </div>

        <ul className="mx-auto mt-10 grid max-w-5xl gap-6 sm:grid-cols-3 sm:gap-8 lg:mt-14 lg:gap-12">
          {pillars.map((pillar, index) => (
            <li className="flex gap-4 sm:flex-col sm:gap-3" key={pillar.title}>
              <IconCircle icon={pillarIcons[index] ?? Stethoscope} tone="ring" />
              <div>
                <h3 className="text-lg font-bold text-vetkathia-text">{pillar.title}</h3>
                <p className="mt-1 leading-7 text-vetkathia-text/85">{pillar.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Enfoque con la foto de Kathia: un bloque de color, no una fila de tarjetas. */}
        <div className="-mx-3 mt-14 overflow-hidden rounded-[2rem] bg-vetkathia-surface sm:mx-0 lg:mt-20 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:rounded-[2.5rem]">
          <img
            alt="Kathia sujetando un cuenco de comida casera junto a un perro"
            className="aspect-[4/5] w-full object-cover object-[50%_8%] sm:aspect-[4/3] lg:aspect-auto lg:h-full"
            decoding="async"
            height="1125"
            loading="lazy"
            sizes="(min-width: 1024px) 26rem, 100vw"
            src="/images/kathia-perro-480.webp"
            srcSet="/images/kathia-perro-480.webp 480w, /images/kathia-perro-900.webp 900w"
            width="900"
          />
          <div className="px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
            <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl">
              Por qué no sigo una única dieta para todos
            </h3>
            <ul className="mt-5 grid gap-3">
              {aboutApproach.map((item) => (
                <li className="flex gap-3 leading-7 text-vetkathia-text/85" key={item}>
                  <span
                    aria-hidden="true"
                    className="relative top-[0.7rem] h-2 w-2 shrink-0 rounded-full bg-vetkathia-primary-dark"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 4. Con quién trabajo y qué no hago ---------- */

const caseIcons: LucideIcon[] = [Dog, Cat, HeartPulse, Stethoscope]

function Cases() {
  return (
    <section className={cn(sectionClass, 'rounded-t-[2.5rem] bg-vetkathia-surface lg:rounded-t-[4rem]')}>
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <h2 className={cn(h2Class, 'text-center lg:text-left')}>Con quién trabajo</h2>
          <ul className="mt-8 border-t border-vetkathia-border">
            {aboutCaseTypes.map((item, index) => (
              <li
                className="flex items-center gap-4 border-b border-vetkathia-border py-4"
                key={item}
              >
                <IconCircle icon={caseIcons[index] ?? Dog} />
                <p className="font-semibold leading-6 text-vetkathia-text lg:text-lg">{item}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 text-center lg:text-left">
            <Link
              className={linkClass}
              onClick={() => trackCTAClick('Hacer el test', 'sobre mi casos')}
              to="/test-alimentacion"
            >
              ¿Es su caso? Haz el test gratis
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className="self-start rounded-[1.75rem] border-2 border-vetkathia-border bg-white px-5 py-7 sm:px-8 lg:mt-2">
          <div className="flex items-center gap-3">
            <IconCircle icon={ShieldAlert} />
            <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-vetkathia-text">
              Lo que no hago
            </h2>
          </div>
          <ul className="mt-5 grid gap-3">
            {aboutLimits.map((item) => (
              <li className="flex gap-3 leading-7 text-vetkathia-text/85" key={item}>
                <span
                  aria-hidden="true"
                  className="relative top-[0.7rem] h-2 w-2 shrink-0 rounded-full bg-vetkathia-muted"
                />
                {item}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}

/* ---------- 5. Cómo empezamos ---------- */

function Closing() {
  const personalized = plans.find((plan) => plan.key === 'personalized')
  const accompaniment = plans.find((plan) => plan.key === 'accompaniment')
  const pathologyFrom = pathologyPlans[0]?.price

  return (
    <section className={cn(sectionClass, 'bg-white')}>
      <div className="mx-auto max-w-3xl rounded-[1.75rem] bg-vetkathia-surface px-4 py-10 text-center sm:px-10 lg:py-14">
        <h2 className={h2Class}>¿Revisamos lo que come?</h2>
        <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-7 text-vetkathia-text/85">
          Empezamos por la valoración: 60&nbsp;min por videollamada,{' '}
          {valuationPrice}. Si después necesita un plan, te lo recomiendo y
          tú decides.
        </p>
        {personalized && accompaniment ? (
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-vetkathia-muted">
            Planes: {personalized.price} o {accompaniment.price} en total (la valoración se descuenta)
            {pathologyFrom ? `; con patología, desde ${pathologyFrom}` : ''}.
          </p>
        ) : null}
        <BookButton className="mt-7 w-full sm:w-auto" location="sobre mi final" />
        <div className="mt-3 flex flex-col items-center justify-center gap-x-6 sm:flex-row">
          <Link className={linkClass} to="/planes">
            Ver planes y precios
          </Link>
          <Link className={linkClass} to="/casos">
            Leer historias reales
          </Link>
        </div>
      </div>
    </section>
  )
}

export function AboutPage() {
  return (
    <>
      <SEOHead
        canonicalPath="/sobre-mi"
        description={aboutPageDescription}
        title="Kathia Sovero, veterinaria nutricionista online | VetKathia"
      />
      <StructuredData data={createAboutPageStructuredData()} />

      <Hero />
      <Credentials />
      <HowIWork />
      <Cases />
      <Closing />
    </>
  )
}
