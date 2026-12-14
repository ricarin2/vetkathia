import { ArrowRight, HeartPulse, Menu } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Footer } from '../components/layout/Footer'
import { kathiaProfile } from '../data/about'
import { trustBenefits } from '../data/home'
import { plans } from '../data/plans'
import { trackCTAClick } from '../lib/analytics'
import { cn } from '../lib/cn'

/**
 * PROTOTIPO (no enlazado desde la web, noindex).
 * Maqueta la estructura de una referencia visual (nav en píldora, titular
 * gigante centrado, fotos flotantes, botón con canto inferior) con los
 * textos, colores y tipografías de VetKathia. No sustituye a HomePage.
 */

const bookingHref = '/contratar?plan=valuation'

const navItems = [
  { href: '/prototipo-home', label: 'Inicio', active: true },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#planes', label: 'Planes' },
  { href: '#sobre-mi', label: 'Sobre mí' },
]

function PrimaryPill({
  children,
  className,
  source,
  to = bookingHref,
}: {
  children: ReactNode
  className?: string
  source: string
  to?: string
}) {
  return (
    <Link
      className={cn(
        'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-vetkathia-primary-dark px-6 text-base font-semibold text-white shadow-[0_5px_0_#3b2724] transition-[transform,box-shadow,background-color] duration-200 hover:translate-y-[2px] hover:bg-[#a8134f] hover:shadow-[0_3px_0_#3b2724] active:translate-y-[5px] active:shadow-none motion-reduce:transition-none',
        className,
      )}
      onClick={() => trackCTAClick('Reservar valoración inicial', source)}
      to={to}
    >
      {children}
    </Link>
  )
}

function OutlinePill({
  children,
  className,
  href,
}: {
  children: ReactNode
  className?: string
  href: string
}) {
  return (
    <a
      className={cn(
        'inline-flex min-h-12 items-center justify-center rounded-full border-2 border-vetkathia-text px-6 text-base font-semibold text-vetkathia-text transition-colors duration-200 hover:bg-vetkathia-text hover:text-white',
        className,
      )}
      href={href}
    >
      {children}
    </a>
  )
}

function FloatingPhoto({
  alt,
  className,
  imgClassName,
  src,
}: {
  alt: string
  className?: string
  imgClassName?: string
  src: string
}) {
  return (
    <div
      className={cn(
        'pointer-events-none absolute overflow-hidden rounded-full shadow-[0_28px_50px_rgba(59,39,36,0.18)] ring-[6px] ring-white',
        className,
      )}
    >
      <img
        alt={alt}
        className={cn('h-full w-full object-cover', imgClassName)}
        src={src}
      />
    </div>
  )
}

function PrototypeNav() {
  return (
    <div className="sticky top-0 z-50 px-3 pt-2 sm:px-5">
      <header className="mx-auto flex max-w-[86rem] items-center justify-between gap-3 rounded-full border border-vetkathia-border bg-[#FFFDFB]/92 py-1.5 pl-3 pr-1.5 backdrop-blur-md sm:pl-5">
        <Link className="flex items-center gap-2" to="/prototipo-home">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-vetkathia-text text-white">
            <HeartPulse className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-serif text-2xl font-semibold leading-none">
            VetKathia
          </span>
        </Link>

        <nav
          aria-label="Navegación del prototipo"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <a
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'rounded-full px-4 py-2.5 text-[0.95rem] font-semibold transition-colors',
                item.active
                  ? 'bg-vetkathia-text text-white'
                  : 'text-vetkathia-text hover:bg-vetkathia-surface',
              )}
              href={item.href}
              key={item.label}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            className="hidden min-h-11 items-center rounded-full border-2 border-vetkathia-text px-4 text-[0.95rem] font-semibold text-vetkathia-text transition-colors hover:bg-vetkathia-text hover:text-white md:inline-flex"
            href="/faq"
          >
            Preguntas
          </a>
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-vetkathia-text px-4 text-[0.95rem] font-semibold text-white transition-colors hover:bg-black/80"
            onClick={() => trackCTAClick('Reservar valoración', 'prototype nav')}
            to={bookingHref}
          >
            Reservar
            <span className="hidden whitespace-nowrap rounded-full bg-[#FFD3E0] px-2 py-0.5 text-sm font-bold text-vetkathia-text sm:inline">
              59 €
            </span>
          </Link>
          <a
            aria-label="Ver secciones"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-vetkathia-text lg:hidden"
            href="#como-funciona"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </header>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-16 pt-10 sm:pt-14 lg:min-h-[calc(100svh-4.5rem)] lg:pb-10 lg:pt-6">
      {/* Decoración: trazos diagonales (arriba derecha) y forma suave (abajo izquierda) */}
      <svg
        aria-hidden="true"
        className="absolute -right-6 top-6 -z-10 hidden h-80 w-96 lg:block"
        viewBox="0 0 380 320"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            stroke="#FF8FB1"
            strokeLinecap="round"
            strokeOpacity="0.55"
            strokeWidth="10"
            x1={40 + i * 70}
            x2={110 + i * 62}
            y1={40 + (i % 2) * 12}
            y2={260 - i * 14}
          />
        ))}
      </svg>
      <div
        aria-hidden="true"
        className="absolute -bottom-32 -left-28 -z-10 hidden h-[22rem] w-[16rem] rounded-[8rem] bg-[#FFD3E0]/40 lg:block"
      />

      <div className="relative mx-auto max-w-[86rem]">
        {/* Fotos flotantes (solo escritorio) */}
        <FloatingPhoto
          alt=""
          className="left-[10%] top-[2%] hidden h-48 w-48 rotate-[-6deg] lg:block"
          src="/images/vetkathia-natural-food-bowl.jpg"
        />
        <FloatingPhoto
          alt=""
          className="left-[1%] top-[48%] hidden h-64 w-64 xl:left-[3%] lg:block"
          imgClassName="object-[30%_50%]"
          src="/images/vetkathia-hero-pets-800.jpg"
        />
        <FloatingPhoto
          alt=""
          className="right-[9%] top-[2%] hidden h-52 w-52 rotate-[5deg] lg:block"
          imgClassName="object-[50%_20%]"
          src={kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'}
        />
        <div
          aria-hidden="true"
          className="absolute right-[6%] top-[50%] hidden h-56 w-56 rotate-[8deg] flex-col items-center justify-center rounded-full bg-vetkathia-text text-center text-white shadow-[0_28px_50px_rgba(59,39,36,0.22)] lg:flex"
        >
          <span className="font-serif text-6xl font-semibold leading-none">
            60
          </span>
          <span className="mt-1 text-sm font-semibold">minutos online</span>
          <span className="mt-3 rounded-full bg-[#FFD3E0] px-3 py-1 text-sm font-bold text-vetkathia-text">
            Valoración 59 €
          </span>
        </div>

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center lg:pt-16">
          <p className="rounded-full border border-vetkathia-border bg-white/80 px-4 py-1.5 text-sm font-semibold text-vetkathia-primary-dark">
            Consulta 100 % online · España
          </p>

          <h1 className="mt-6 font-serif font-semibold text-vetkathia-text">
            <span className="block text-[3.6rem] leading-[0.86] tracking-[-0.02em] min-[390px]:text-[4.1rem] sm:text-[7rem] lg:text-[8.5rem] xl:text-[9.5rem]">
              Nutrición
            </span>
            <span className="block text-[3.6rem] italic leading-[0.95] tracking-[-0.02em] text-vetkathia-primary-dark min-[390px]:text-[4.1rem] sm:text-[7rem] lg:text-[8.5rem] xl:text-[9.5rem]">
              natural
            </span>
            <span className="mt-5 block font-sans text-sm font-semibold tracking-[0.14em] text-vetkathia-text sm:text-xl sm:tracking-[0.5em]">
              veterinaria para perros y gatos
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-vetkathia-muted sm:text-lg sm:leading-8">
            Te ayudo a mejorar la alimentación de tu perro o gato con un plan
            seguro, realista y adaptado a su especie, edad, salud y rutina.
          </p>

          <div className="mt-8 flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">
            <PrimaryPill className="w-full sm:w-auto" source="prototype hero">
              Reservar valoración inicial
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </PrimaryPill>
            <OutlinePill className="w-full sm:w-auto" href="#como-funciona">
              Ver cómo funciona
            </OutlinePill>
            <span className="text-sm text-vetkathia-muted">
              Para perros y gatos, también senior
            </span>
          </div>

          {/* Fotos en fila (móvil y tablet) */}
          <div className="mt-10 flex justify-center -space-x-5 lg:hidden">
            {[
              '/images/vetkathia-natural-food-bowl.jpg',
              '/images/vetkathia-hero-pets-800.jpg',
              kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg',
            ].map((src, i) => (
              <img
                alt=""
                className={cn(
                  'h-24 w-24 rounded-full object-cover shadow-[0_14px_28px_rgba(59,39,36,0.16)] ring-4 ring-white sm:h-32 sm:w-32',
                  i === 1 && 'relative z-10 -translate-y-3',
                  i === 2 && 'object-[50%_20%]',
                )}
                key={src}
                src={src}
              />
            ))}
          </div>

          <a
            aria-label="Bajar a cómo funciona"
            className="mt-10 hidden h-11 w-7 justify-center rounded-full border-2 border-vetkathia-text pt-2 lg:flex"
            href="#como-funciona"
          >
            <span className="h-2 w-1 animate-bounce rounded-full bg-vetkathia-text motion-reduce:animate-none" />
          </a>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section
      className="bg-vetkathia-text px-4 py-20 text-white sm:py-28"
      id="como-funciona"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="max-w-3xl font-serif text-5xl font-semibold leading-[0.95] sm:text-7xl">
          Antes de cambiar, <em className="text-[#FFB3C9]">revisa.</em>
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
          Entre pienso, BARF, comida cocinada y recetas de internet es normal no
          saber por dónde empezar. Aquí no se cambia por moda.
        </p>
        <ol className="mt-14 grid gap-10 border-t border-white/20 pt-10 md:grid-cols-3 md:gap-8">
          {trustBenefits.map((step, index) => (
            <li key={step.title}>
              <span className="font-serif text-6xl font-semibold leading-none text-[#FFB3C9]">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 leading-7 text-white/75">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Plans() {
  return (
    <section className="px-4 py-20 sm:py-28" id="planes">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-2xl font-serif text-5xl font-semibold leading-[0.95] sm:text-7xl">
            Un primer paso, y después lo que necesite.
          </h2>
          <p className="max-w-sm leading-7 text-vetkathia-muted">
            Todo empieza con la valoración. El plan posterior no es automático:
            lo recomiendo tras la videocita y tú decides.
          </p>
        </div>

        <ul className="mt-14 divide-y-2 divide-vetkathia-text/10 border-y-2 border-vetkathia-text">
          {plans.map((plan, index) => (
            <li
              className="grid gap-3 py-8 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-8"
              key={plan.name}
            >
              <span className="text-sm font-semibold text-vetkathia-muted">
                0{index + 1}
              </span>
              <div>
                <h3 className="font-serif text-3xl font-semibold sm:text-4xl">
                  {plan.name}
                </h3>
                <p className="mt-2 max-w-xl leading-7 text-vetkathia-muted">
                  {plan.description}
                </p>
              </div>
              <p className="font-serif text-4xl font-semibold sm:text-5xl">
                {plan.price}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <PrimaryPill source="prototype plans">
            Reservar valoración inicial
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </PrimaryPill>
          <OutlinePill href="/planes">Ver detalle de planes</OutlinePill>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="bg-vetkathia-surface px-4 py-20 sm:py-28" id="sobre-mi">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <img
          alt="Kathia, veterinaria de VetKathia"
          className="mx-auto aspect-square w-64 rounded-full object-cover object-[50%_20%] shadow-[0_28px_50px_rgba(59,39,36,0.16)] ring-8 ring-white sm:w-80"
          loading="lazy"
          src={kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-web.jpg'}
        />
        <div>
          <h2 className="font-serif text-5xl font-semibold leading-[0.95] sm:text-6xl">
            Soy Kathia.
          </h2>
          <p className="mt-6 text-lg leading-8 text-vetkathia-muted">
            Veterinaria enfocada en nutrición natural para perros y gatos. Mi
            trabajo es ayudarte a decidir qué cambio alimentario tiene sentido
            para su caso, sin recetas universales, sin mensajes extremos y sin
            improvisar.
          </p>
          {kathiaProfile.collegiateNumber ? (
            <p className="mt-5 inline-flex rounded-full border-2 border-vetkathia-text px-4 py-1.5 text-sm font-semibold">
              Veterinaria colegiada nº {kathiaProfile.collegiateNumber}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  )
}

function FinalCta() {
  return (
    <section className="px-4 py-20 text-center sm:py-28">
      <h2 className="mx-auto max-w-4xl font-serif text-5xl font-semibold leading-[0.95] sm:text-7xl">
        Natural no significa <em className="text-vetkathia-primary-dark">improvisado.</em>
      </h2>
      <p className="mx-auto mt-6 max-w-lg text-lg leading-8 text-vetkathia-muted">
        Reserva la videocita de 60 minutos y después completa el cuestionario.
      </p>
      <div className="mt-9 flex justify-center">
        <PrimaryPill source="prototype final">
          Reservar valoración inicial
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </PrimaryPill>
      </div>
    </section>
  )
}

export function PrototypeHomePage() {
  return (
    <div className="min-h-dvh bg-vetkathia-background text-vetkathia-text">
      <SEOHead
        canonicalPath="/"
        description="Prototipo de diseño de la home de VetKathia."
        noindex
        title="Prototipo home | VetKathia"
      />
      <PrototypeNav />
      <main id="main-content">
        <Hero />
        <HowItWorks />
        <Plans />
        <About />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
