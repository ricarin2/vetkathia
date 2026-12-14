import {
  ArrowRight,
  Check,
  ClipboardCheck,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Video,
} from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router'

import { StructuredData } from '../components/common/StructuredData'
import { SEOHead } from '../components/common/SEOHead'
import { TestimonialsSection } from '../components/sections/TestimonialsSection'
import { Accordion } from '../components/ui'
import { kathiaProfile } from '../data/about'
import { homeFaq, homePlans, trustBenefits } from '../data/home'
import { createHomeStructuredData } from '../data/structuredData'
import {
  trackCTAClick,
  trackFAQOpen,
  trackPlanClick,
  trackViewHome,
} from '../lib/analytics'
import { cn } from '../lib/cn'

const bookingHref = '/contratar?plan=valuation'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'

const visibleHomeFaqIds = [
  'no-se-plan',
  'pago-web',
  'cantidades',
  'veterinario',
  'gatos',
]

const visibleHomeFaq = visibleHomeFaqIds
  .map((id) => homeFaq.find((item) => item.id === id))
  .filter(Boolean) as typeof homeFaq

const heroFacts = [
  {
    description: 'Salud, edad y alimentación actual.',
    icon: Stethoscope,
    label: 'Caso real',
  },
  {
    description: 'Sin recetas estándar.',
    icon: ClipboardCheck,
    label: 'Plan adaptado',
  },
  {
    description: 'Cada etapa se valora distinto.',
    icon: HeartPulse,
    label: 'Edad y especie',
  },
  {
    description: 'Aplicable en casa.',
    icon: ShieldCheck,
    label: 'Cambio gradual',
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

/* ---------- Botones propios de la home ---------- */

function BookButton({
  children = 'Reservar valoración inicial',
  className,
  location,
  tone = 'pink',
}: {
  children?: ReactNode
  className?: string
  location: string
  tone?: 'pink' | 'light'
}) {
  return (
    <Link
      className={cn(
        'inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-7 text-base font-semibold transition-[transform,box-shadow,background-color] duration-200 hover:translate-y-[2px] active:translate-y-[4px] active:shadow-none motion-reduce:transition-none sm:text-[1.05rem]',
        tone === 'pink'
          ? 'bg-vetkathia-primary-dark text-white shadow-[0_4px_0_#3b2724] hover:shadow-[0_2px_0_#3b2724]'
          : 'bg-white text-vetkathia-text shadow-[0_4px_0_rgb(59_39_36/0.45)] hover:shadow-[0_2px_0_rgb(59_39_36/0.45)]',
        className,
      )}
      onClick={() => trackCTAClick('Reservar valoración inicial', location)}
      to={bookingHref}
    >
      {children}
      <ArrowRight className="h-5 w-5" aria-hidden="true" />
    </Link>
  )
}

function LineButton({
  children,
  className,
  location,
  to,
}: {
  children: ReactNode
  className?: string
  location: string
  to: string
}) {
  return (
    <Link
      className={cn(
        'inline-flex min-h-14 items-center justify-center rounded-full border-2 border-vetkathia-text px-7 text-base font-semibold text-vetkathia-text transition-colors duration-200 hover:bg-vetkathia-text hover:text-white sm:text-[1.05rem]',
        className,
      )}
      onClick={() => trackCTAClick(String(children), location)}
      to={to}
    >
      {children}
    </Link>
  )
}

function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-vetkathia-border bg-white px-3.5 py-1.5 text-sm font-semibold text-vetkathia-primary-dark',
        className,
      )}
    >
      {children}
    </p>
  )
}

/* Composición de fotos: en escritorio va junto al texto; en móvil, tras la franja */
function HeroPhotos() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:mr-0 lg:max-w-[23rem] xl:max-w-[25rem] lg:[@media(max-height:820px)]:max-w-[19rem]">
      <div
        aria-hidden="true"
        className="absolute -right-10 -top-8 -z-10 h-64 w-64 rounded-full bg-vetkathia-accent/30 sm:h-80 sm:w-80"
      />
      <div className="relative rotate-[2deg] overflow-hidden rounded-[2rem] bg-vetkathia-surface shadow-[0_30px_60px_rgb(59_39_36/0.16)] ring-[6px] ring-white">
        <img
          alt={kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'}
          className="aspect-[4/5] w-full object-cover object-[50%_20%]"
          decoding="async"
          fetchPriority="high"
          height="1448"
          src={kathiaPhoto}
          width="1086"
        />
      </div>

      <p className="absolute left-3 top-5 inline-flex -rotate-[3deg] items-center gap-2 rounded-full bg-vetkathia-text px-4 py-2 text-sm font-semibold text-white shadow-lg sm:-left-6">
        <Video className="h-4 w-4" aria-hidden="true" />
        Videocita de 60 min
      </p>

      <div className="absolute -bottom-6 -left-2 h-28 w-28 overflow-hidden rounded-full shadow-[0_20px_40px_rgb(59_39_36/0.2)] ring-[5px] ring-white sm:-left-10 sm:h-36 sm:w-36">
        <img
          alt="Cuenco de comida natural con ingredientes frescos"
          className="h-full w-full object-cover"
          src="/images/vetkathia-natural-food-bowl.jpg"
        />
      </div>
    </div>
  )
}

/* ---------- 1. Portada ---------- */

function Hero() {
  return (
    <section
      className="relative isolate flex flex-1 items-center overflow-hidden px-5 pb-8 pt-7 sm:px-8 sm:pb-12 sm:pt-12 lg:px-10 lg:py-10"
      id="nutricion"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Tag>
            <span className="h-2 w-2 rounded-full bg-vetkathia-primary" aria-hidden="true" />
            Nutrición natural veterinaria online
          </Tag>

          <h1 className="hero-display-font mt-4 font-sans tracking-[-0.035em] text-[2.35rem] font-extrabold leading-[1.02] text-vetkathia-text min-[380px]:text-[2.6rem] sm:text-[4rem] lg:text-[4rem] xl:text-[4.25rem] lg:[@media(max-height:820px)]:text-[3.4rem]">
            Nutrición natural veterinaria para{' '}
            <em className="not-italic text-vetkathia-primary-dark">perros y gatos</em>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
            Te ayudo a mejorar la alimentación de tu perro o gato con un plan de
            alimentación seguro, realista y adaptado a su especie, edad, salud,
            digestión y rutina.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <BookButton location="hero" />
            <LineButton location="hero" to="#planes">
              Ver planes
            </LineButton>
          </div>

          {kathiaProfile.collegiateNumber ? (
            <p className="mt-6 hidden items-center sm:flex gap-3 text-sm text-vetkathia-muted">
              <img
                alt=""
                className="aspect-square h-10 w-10 shrink-0 rounded-full object-cover object-[50%_18%] ring-2 ring-white"
                src={kathiaPhoto}
              />
              <span>
                <strong className="font-semibold text-vetkathia-text">Kathia</strong>,
                veterinaria colegiada nº {kathiaProfile.collegiateNumber}
              </span>
            </p>
          ) : null}
        </div>

        <div className="hidden lg:block">
          <HeroPhotos />
        </div>
      </div>
    </section>
  )
}

/* ---------- 2. Banda de confianza ---------- */

function FactsBand() {
  return (
    <section
      aria-label="Cómo se decide el plan de alimentación"
      className="bg-vetkathia-primary-dark px-5 py-5 text-white sm:px-8 sm:py-7 lg:px-10"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-4 sm:gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-white/20">
        {heroFacts.map(({ description, icon: Icon, label }) => (
          <li className="flex gap-2.5 sm:flex-col sm:gap-2 lg:flex-row lg:items-center lg:gap-4 lg:px-6 lg:first:pl-0" key={label}>
            <Icon className="h-6 w-6 shrink-0 text-[#FFC2D4]" aria-hidden="true" />
            <div>
              <p className="font-semibold leading-tight">{label}</p>
              <p className="mt-1 hidden text-sm leading-5 text-white/80 sm:block">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- 3. Problema + método ---------- */

function Method() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Tag>Antes de cambiar su alimentación</Tag>
          <h2 className="mt-4 font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-5xl lg:text-[3.6rem]">
            Mejorar su alimentación debería darte{' '}
            <em className="not-italic text-vetkathia-primary-dark">tranquilidad</em>, no más
            dudas.
          </h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
            Entre pienso, croquetas o alimento seco, BARF, comida cocinada,
            suplementos y recetas de internet, es normal no saber por dónde
            empezar. Aquí no se cambia por moda: primero reviso su caso y después
            defino un plan de alimentación seguro, realista y aplicable en casa.
          </p>
        </div>

        <ol className="rounded-[2rem] bg-[#FDE8EF] p-6 sm:p-10">
          {trustBenefits.map((step, index) => (
            <li
              className="relative grid grid-cols-[3.25rem_1fr] gap-4 pb-8 last:pb-0"
              key={step.title}
            >
              {index < trustBenefits.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-[1.6rem] top-14 w-0.5 bg-vetkathia-primary-dark/20"
                />
              ) : null}
              <span className="flex h-[3.25rem] w-[3.25rem] items-center justify-center rounded-full bg-white font-sans tracking-[-0.035em] text-2xl font-extrabold text-vetkathia-primary-dark shadow-[0_3px_0_rgb(190_24_93/0.25)]">
                {index + 1}
              </span>
              <div className="pt-2">
                <h3 className="text-xl font-semibold text-vetkathia-text">
                  {step.title}
                </h3>
                <p className="mt-1.5 leading-7 text-vetkathia-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- 4. Planes ---------- */

function Plans() {
  const [valuation, ...nextPlans] = homePlans

  return (
    <section
      className="scroll-mt-24 bg-vetkathia-surface px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28"
      data-hide-mobile-sticky
      id="planes"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <Tag>Planes</Tag>
          <h2 className="mt-4 font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-5xl lg:text-[3.6rem]">
            Elige el plan nutricional según lo que necesitas ahora
          </h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
            Puedes empezar con una valoración para saber por dónde ir, contratar
            un plan completo con cantidades y transición, o elegir acompañamiento
            si quieres aplicar los cambios con revisión posterior.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
          {/* Valoración: el primer paso */}
          <article className="flex flex-col rounded-[2rem] bg-vetkathia-text p-6 text-white sm:p-9">
            <p className="inline-flex w-fit rounded-full bg-[#FFC2D4] px-3 py-1 text-sm font-semibold text-vetkathia-text">
              Paso 1 · para todos los casos
            </p>
            <div className="mt-5 flex items-end justify-between gap-4">
              <h3 className="font-sans tracking-[-0.035em] text-[1.8rem] font-extrabold leading-[1.05] sm:text-5xl">
                {valuation.name}
              </h3>
              <p className="shrink-0 whitespace-nowrap font-sans tracking-[-0.035em] text-[2.4rem] font-extrabold leading-none sm:text-6xl">
                {valuation.price}
              </p>
            </div>
            <p className="mt-4 leading-7 text-white/80">{valuation.description}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {valuation.includes.map((item) => (
                <li className="flex gap-2.5" key={item}>
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FFC2D4]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <Link
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-vetkathia-text shadow-[0_4px_0_#be185d] transition-[transform,box-shadow] duration-200 hover:translate-y-[2px] hover:shadow-[0_2px_0_#be185d] sm:w-auto"
                onClick={() => trackPlanClick(valuation.name)}
                to={bookingHref}
              >
                {valuation.cta}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Planes posteriores */}
          <div className="flex flex-col gap-5">
            {nextPlans.map((plan, index) => (
              <article
                className="rounded-[2rem] border-2 border-vetkathia-text/10 bg-white p-5 sm:p-8"
                key={plan.name}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-vetkathia-primary-dark">
                      {plan.label}
                    </p>
                    <h3 className="mt-1 font-sans tracking-[-0.035em] text-[1.6rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-[2.2rem]">
                      {plan.name}
                    </h3>
                  </div>
                  <p className="shrink-0 whitespace-nowrap font-sans tracking-[-0.035em] text-[1.75rem] sm:text-[2.6rem] font-extrabold leading-none text-vetkathia-text">
                    {plan.price}
                  </p>
                </div>
                <p className="mt-3 leading-7 text-vetkathia-muted">{plan.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {plan.includes.map((item) => (
                    <li
                      className="rounded-full bg-vetkathia-surface px-3 py-1 text-sm text-vetkathia-text"
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm leading-6 text-vetkathia-muted">
                  Precio total. Si se recomienda después de la valoración,
                  abonarás {index === 0 ? '30 €' : '70 €'} adicionales.
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-vetkathia-text">
            Pago seguro · Cuestionario inicial · Revisión del caso
          </p>
          <Link
            className="text-base font-semibold text-vetkathia-primary-dark underline decoration-2 underline-offset-4 hover:text-vetkathia-text"
            onClick={() => trackCTAClick('Comparar planes', 'home planes')}
            to="/planes"
          >
            Comparar planes en detalle
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ---------- 5. No hay una única dieta ---------- */

function NoSingleDiet() {
  return (
    <section
      className="overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28"
      id="no-es-solo-barf"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Tag>Depende del caso</Tag>
          <h2 className="mt-4 font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-5xl lg:text-[3.6rem]">
            No hay una única dieta <em className="not-italic text-vetkathia-primary-dark">correcta.</em>
          </h2>
          <p className="mt-5 text-[1.05rem] leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
            Trabajo con perros y gatos que necesitan mejorar su alimentación:
            digestiones sensibles, sobrepeso, etapa senior, alergias o patologías
            ya diagnosticadas. En gatos, además, la estrategia se plantea desde
            sus necesidades como especie.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              'Comida cocinada',
              'Alimentación mixta',
              'BARF',
              'Natural comercial',
              'Transición gradual',
            ].map((option) => (
              <li
                className="rounded-full border-2 border-vetkathia-text/15 px-4 py-1.5 text-sm font-semibold text-vetkathia-text"
                key={option}
              >
                {option}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-6 text-vetkathia-muted">
            Según el caso, puede tener sentido una de estas opciones o una
            transición gradual desde lo que ya come.
          </p>
        </div>

        <figure className="relative mx-auto w-full max-w-md pb-14 lg:max-w-none">
          <div className="overflow-hidden rounded-[2rem] ring-[6px] ring-white shadow-[0_30px_60px_rgb(59_39_36/0.14)]">
            <img
              alt="Perros y gatos de distintas edades juntos"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
              src="/images/vetkathia-hero-pets-1200.jpg"
            />
          </div>
          <figcaption className="absolute bottom-0 right-3 max-w-[16rem] rotate-[-2deg] rounded-[1.5rem] bg-vetkathia-primary-dark p-5 text-white shadow-[0_20px_40px_rgb(190_24_93/0.3)] sm:-right-4">
            <p className="font-sans tracking-[-0.035em] text-2xl font-extrabold leading-tight">
              Una estrategia distinta para cada animal.
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---------- 6. Sobre mí ---------- */

function About() {
  return (
    <section
      className="bg-[#FFFDFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28"
      id="sobre-mi"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <img
            alt={kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'}
            className="aspect-square h-28 w-28 shrink-0 rounded-full object-cover object-[50%_18%] ring-[5px] ring-white shadow-[0_16px_32px_rgb(59_39_36/0.14)] sm:h-36 sm:w-36"
            loading="lazy"
            src={kathiaPhoto}
          />
          <div>
            <Tag>Sobre mí</Tag>
            <h2 className="mt-3 font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-5xl">
              Nutricionista veterinaria para perros y gatos.
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[1.05rem] leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
              Soy Kathia, veterinaria enfocada en nutrición natural para perros y
              gatos. Mi trabajo es ayudarte a decidir qué cambio alimentario tiene
              sentido para su caso, sin recetas universales, sin mensajes
              extremos y sin improvisar.
            </p>
            {kathiaProfile.collegiateNumber ? (
              <p className="mt-5 inline-flex rounded-full border-2 border-vetkathia-text px-4 py-1.5 text-sm font-semibold text-vetkathia-text">
                Veterinaria colegiada nº {kathiaProfile.collegiateNumber}
              </p>
            ) : null}
            <div className="mt-7">
              <LineButton location="home sobre mi" to="/sobre-mi">
                Conocer mi enfoque
              </LineButton>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-vetkathia-primary-dark">
              Mi forma de trabajar
            </h3>
            <dl className="mt-3 border-t-2 border-vetkathia-text">
              {homeAboutMethod.map((item) => (
                <div
                  className="grid gap-1 border-b border-vetkathia-border py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                  key={item.title}
                >
                  <dt className="font-semibold text-vetkathia-text">{item.title}</dt>
                  <dd className="leading-7 text-vetkathia-muted">{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 7. FAQ ---------- */

function Faq() {
  return (
    <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24" id="faq">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <h2 className="font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] text-vetkathia-text sm:text-5xl">
            Dudas frecuentes, respuestas claras.
          </h2>
          <p className="mt-4 text-vetkathia-muted">
            Preguntas frecuentes antes de elegir plan
          </p>
          <Link
            className="mt-4 inline-block font-semibold text-vetkathia-primary-dark underline decoration-2 underline-offset-4"
            to="/faq"
          >
            Ver todas las preguntas
          </Link>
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
    <section className="px-3 pb-6 sm:px-6" data-hide-mobile-sticky>
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-vetkathia-primary-dark px-6 py-14 text-center text-white sm:rounded-[2.5rem] sm:py-20">
        <h2 className="mx-auto max-w-3xl font-sans tracking-[-0.035em] text-[2.1rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
          Empieza por una valoración nutricional con contexto.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-7 text-white/85 sm:text-lg sm:leading-8">
          Reserva una videocita inicial de 60 minutos. Tras el pago y la reserva,
          completarás el cuestionario para que Kathia prepare la consulta con
          contexto.
        </p>
        <BookButton className="mt-8 w-full sm:w-auto" location="home final" tone="light" />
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
        description="Planes online de nutrición natural veterinaria para perros y gatos. Elige valoración, plan personalizado o acompañamiento y completa el cuestionario después de contratar."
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

      {/* Portada + franja ocupan la primera pantalla */}
      <div className="flex flex-col sm:min-h-[calc(100svh-4.85rem)]">
        <Hero />
        <FactsBand />
      </div>
      <div className="px-5 pb-6 pt-12 sm:px-8 lg:hidden">
        <HeroPhotos />
      </div>
      <Method />
      <Plans />
      <NoSingleDiet />
      <About />
      <TestimonialsSection />
      <Faq />
      <FinalCta />
    </>
  )
}
