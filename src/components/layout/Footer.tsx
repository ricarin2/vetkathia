import {
  HeartPulse,
} from 'lucide-react'
import type { ComponentType, ReactNode, SVGProps } from 'react'
import { Link } from 'react-router'

import {
  legalNavigation,
  mainNavigation,
  siteConfig,
  type SiteSocialLink,
} from '../../data/site'
import {
  hasPublicTestimonialCases,
} from '../../data/testimonials'
import { useCurrentYear } from '../../hooks/useCurrentYear'
import { trackCTAClick, trackWhatsAppClick } from '../../lib/analytics'
import { cn } from '../../lib/cn'
import { openCookiePreferences } from '../../lib/googleAnalytics'
import { getWhatsAppHref } from '../../lib/integrations'
import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { Button, Container, Input } from '../ui'

type FooterSocialItem = {
  href: string
  label: SiteSocialLink['label']
}

type SocialIconComponent = ComponentType<SVGProps<SVGSVGElement>>

const socialIcons: Partial<Record<SiteSocialLink['label'], SocialIconComponent>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  TikTok: TikTokIcon,
  YouTube: YouTubeIcon,
}

const trustLogos = [
  {
    alt: 'Universidad Alfonso X el Sabio',
    displayHeight: 40,
    height: 94,
    src: '/images/logos/uax.webp',
    width: 300,
  },
  {
    alt: 'Colegio Oficial de Veterinarios de Madrid',
    displayHeight: 44,
    height: 75,
    src: '/images/logos/colegio-veterinarios-madrid.webp',
    width: 268,
  },
  {
    alt: 'Naturcanin',
    displayHeight: 30,
    height: 39,
    src: '/images/logos/naturcanin.svg',
    width: 203,
  },
]

export function Footer() {
  const currentYear = useCurrentYear()
  const showCasesLink = hasPublicTestimonialCases
  const footerNavigation = [
    ...mainNavigation.map((item) =>
      item.label === 'Planes' ? { ...item, href: '/planes' } : item,
    ),
    ...(showCasesLink
      ? [
          {
            href: '/casos',
            label: 'Historias reales',
          },
        ]
      : []),
    {
      href: '/test-alimentacion',
      label: 'Test de alimentación',
    },
  ]
  const availableSocialLinks = (siteConfig.socialLinks ?? []).filter(
    (item) => item.href && item.href !== '#',
  )
  const hasSocialLinks = availableSocialLinks.length > 0
  const newsletter = siteConfig.newsletter
  const showNewsletter = Boolean(newsletter?.enabled && newsletter.providerUrl)
  const contactEmail = siteConfig.contact.email.trim()

  const whatsappHref = getWhatsAppHref()

  return (
    <footer className="border-t border-vetkathia-border/55 bg-[linear-gradient(180deg,#FFFDFB_0%,#FFF5F0_100%)]">
      {/* ¿Necesitas ayuda? Contacto directo antes de reservar */}
      <div className="bg-vetkathia-accent/15">
        <Container className="grid items-center gap-8 py-12 sm:py-14 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
          <div className="text-center lg:text-left">
            <h2 className="font-sans text-[1.875rem] font-extrabold leading-[1.1] tracking-[-0.035em] text-vetkathia-text sm:text-4xl">
              ¿Necesitas ayuda?
            </h2>
            <p className="mx-auto mt-3 max-w-md leading-7 text-vetkathia-text/85 lg:mx-0">
              Si tienes dudas antes de reservar, escríbeme y te respondo yo.
            </p>
            <div className="mt-6 flex flex-col items-center gap-2 lg:items-start">
              {whatsappHref ? (
                <a
                  className="inline-flex min-h-14 items-center gap-2.5 rounded-full border border-vetkathia-border bg-white px-7 text-lg font-semibold text-vetkathia-text transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60"
                  href={whatsappHref}
                  onClick={() => {
                    trackCTAClick('WhatsApp', 'footer ayuda')
                    trackWhatsAppClick('footer ayuda')
                  }}
                  rel="noreferrer"
                  target="_blank"
                >
                  <WhatsAppIcon aria-hidden="true" className="h-6 w-6 text-[#1f9d55]" />
                  Escríbeme por WhatsApp
                </a>
              ) : null}
              {contactEmail ? (
                <a
                  className="inline-flex min-h-11 items-center font-semibold text-vetkathia-text"
                  href={`mailto:${contactEmail}`}
                >
                  {whatsappHref ? 'o ' : ''}
                  <span className="ml-1 text-vetkathia-primary-dark underline decoration-1 underline-offset-4">
                    escríbeme un email
                  </span>
                </a>
              ) : null}
            </div>
          </div>
          <img
            alt="Perros y gatos esperando tranquilos"
            className="mx-auto w-full max-w-sm rounded-[1.75rem] lg:max-w-md"
            height="629"
            loading="lazy"
            sizes="(min-width: 1024px) 28rem, 24rem"
            src="/images/ayuda-perro-gato-800.webp"
            srcSet="/images/ayuda-perro-gato-400.webp 400w, /images/ayuda-perro-gato-800.webp 800w"
            width="800"
          />
        </Container>
      </div>

      <Container className="py-6 sm:py-10 lg:py-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-[1.1fr_0.7fr_0.7fr_1.25fr] lg:gap-9">
          <div className="col-span-2 max-w-md lg:col-span-1">
            <Link
              className="inline-flex items-center gap-3 rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
              to="/"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-vetkathia-primary text-white shadow-[0_14px_34px_rgba(232,62,115,0.2)]">
                <HeartPulse className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-serif text-2xl font-semibold leading-none text-vetkathia-text">
                  {siteConfig.name}
                </span>
                <span className="mt-1 block text-xs font-semibold text-vetkathia-muted">
                  Nutrición veterinaria online
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-vetkathia-muted sm:text-base sm:leading-7">
              Videoconsulta con Kathia, veterinaria, para revisar y mejorar la
              alimentación de tu perro o gato.
            </p>
          </div>

          <div className="col-span-2 lg:col-span-1 lg:order-4">
            <div className="grid gap-5">
              {hasSocialLinks ? <FooterSocialLinks links={availableSocialLinks} /> : null}

              <FooterContact email={contactEmail} />

              {showNewsletter && newsletter ? (
                <NewsletterBlock
                  hasSocialLinks={hasSocialLinks}
                  newsletter={newsletter}
                />
              ) : null}
            </div>
          </div>

          <FooterColumn title="Enlaces">
            {footerNavigation.map((item) => (
              <FooterLink href={item.href} key={item.href}>
                {item.label}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Legal">
            {legalNavigation.map((item) => (
              <FooterLink href={item.href} key={item.href}>
                {item.label}
              </FooterLink>
            ))}
            <CookiePreferencesLink />
          </FooterColumn>
        </div>
      </Container>

      {/* Formación y colaboraciones: logos facilitados y aprobados por el titular. */}
      <div className="border-t border-vetkathia-border/45">
        <Container className="flex flex-col items-center gap-5 py-7 lg:flex-row lg:justify-between lg:gap-10">
          <p className="text-center text-sm font-semibold text-vetkathia-muted lg:text-left">
            Formación, colegiación y colaboraciones
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-12">
            {trustLogos.map((logo) => (
              <li key={logo.src}>
                <img
                  alt={logo.alt}
                  className="w-auto object-contain"
                  style={{ height: logo.displayHeight }}
                  height={logo.height}
                  loading="lazy"
                  src={logo.src}
                  width={logo.width}
                />
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <div className="border-t border-vetkathia-border/45">
        <Container className="py-4 sm:py-5">
          <p className="max-w-4xl text-sm leading-6 text-vetkathia-muted sm:leading-6">
            © {currentYear} VetKathia. Contenido informativo y
            servicio online de nutrición. No sustituye urgencias veterinarias ni
            seguimiento clínico habitual.
          </p>
        </Container>
      </div>
    </footer>
  )
}

/** Reabre el aviso de Cookiebot; si no ha cargado, lleva a la política de cookies. */
function CookiePreferencesLink() {
  return (
    <Link
      className="inline-flex min-h-11 w-fit items-center rounded-xl px-2 text-sm font-semibold text-vetkathia-muted transition-[background-color,color] duration-200 hover:bg-white/80 hover:text-vetkathia-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
      onClick={(event) => {
        if (openCookiePreferences()) event.preventDefault()
      }}
      to="/cookies#cambiar-tu-eleccion"
    >
      Preferencias de cookies
    </Link>
  )
}

function FooterContact({ email }: { email: string }) {
  if (!email) return null

  return (
    <div>
      <h2 className="text-sm font-semibold text-vetkathia-primary-dark">
        Contacto
      </h2>
      <a
        className="mt-1 inline-flex min-h-11 w-fit items-center rounded-xl px-2 text-sm font-semibold text-vetkathia-muted transition-[background-color,color] duration-200 hover:bg-white/80 hover:text-vetkathia-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
        href={`mailto:${email}`}
      >
        {email}
      </a>
    </div>
  )
}

function FooterColumn({
  children,
  title,
}: {
  children: ReactNode
  title: string
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-vetkathia-primary-dark">
        {title}
      </h2>
      <div className="mt-3 grid gap-0 lg:mt-4 lg:gap-0.5">{children}</div>
    </div>
  )
}

function FooterLink({
  children,
  href,
}: {
  children: ReactNode
  href: string
}) {
  const isExternal = href.startsWith('http')

  if (isExternal) {
    return (
      <a
        className="inline-flex min-h-11 w-fit items-center rounded-xl px-2 text-sm font-semibold text-vetkathia-muted transition-[background-color,color] duration-200 hover:bg-white/80 hover:text-vetkathia-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
        href={href}
        rel="noreferrer"
        target="_blank"
      >
        {children}
      </a>
    )
  }

  return (
    <Link
      className="inline-flex min-h-11 w-fit items-center rounded-xl px-2 text-sm font-semibold text-vetkathia-muted transition-[background-color,color] duration-200 hover:bg-white/80 hover:text-vetkathia-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
      to={href}
    >
      {children}
    </Link>
  )
}

function FooterSocialLinks({
  links,
}: {
  links: FooterSocialItem[]
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-vetkathia-primary-dark">
        Redes
      </h2>
      <div className="mt-3 flex flex-wrap gap-2 lg:mt-4">
        {links.map((item) => {
          const Icon = socialIcons[item.label]
          const isExternal = item.href?.startsWith('http') ?? false
          const iconContent = Icon ? (
            <Icon className="h-5 w-5" aria-hidden="true" />
          ) : (
            <span className="text-xs font-bold">{item.label}</span>
          )
          const classes =
            'inline-flex h-11 w-11 items-center justify-center rounded-full border border-vetkathia-border/45 bg-white/78 text-vetkathia-text shadow-[0_10px_24px_rgba(59,39,36,0.045)] transition-[background-color,border-color,color,transform] duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25'

          return (
            <a
              aria-label={item.label}
              className={`${classes} hover:-translate-y-0.5 hover:border-vetkathia-primary/45 hover:bg-white hover:text-vetkathia-primary-dark`}
              href={item.href}
              key={item.href}
              rel={isExternal ? 'noreferrer' : undefined}
              target={isExternal ? '_blank' : undefined}
            >
              {iconContent}
            </a>
          )
        })}
      </div>
    </div>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect
        height="14.8"
        rx="4.4"
        stroke="currentColor"
        strokeWidth="1.8"
        width="14.8"
        x="4.6"
        y="4.6"
      />
      <circle
        cx="12"
        cy="12"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="16.45" cy="7.55" fill="currentColor" r="1.15" />
    </svg>
  )
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M13.35 21v-7.3h2.48l.4-3.08h-2.88V8.94c0-.83.24-1.4 1.47-1.4h1.55V4.78A20.4 20.4 0 0 0 14.1 4c-2.25 0-3.8 1.35-3.8 3.86v2.76H7.75v3.08h2.55V21h3.05Z"
        fill="currentColor"
      />
    </svg>
  )
}

function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M21.1 8.05a3.25 3.25 0 0 0-2.3-2.28C16.78 5.25 12 5.25 12 5.25s-4.78 0-6.8.52A3.25 3.25 0 0 0 2.9 8.05 33.95 33.95 0 0 0 2.38 12c0 1.34.17 2.66.52 3.95a3.25 3.25 0 0 0 2.3 2.28c2.02.52 6.8.52 6.8.52s4.78 0 6.8-.52a3.25 3.25 0 0 0 2.3-2.28c.35-1.29.52-2.61.52-3.95 0-1.34-.17-2.66-.52-3.95Z"
        fill="currentColor"
      />
      <path d="m10.15 15.05 4.85-3.04-4.85-3.06v6.1Z" fill="#FFFDFB" />
    </svg>
  )
}

function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M15.15 4c.27 2.17 1.55 3.63 3.65 4.08v3.05a7.34 7.34 0 0 1-3.52-.95v5.42A5.38 5.38 0 0 1 9.9 21a5.13 5.13 0 0 1-4.7-3.07 5.05 5.05 0 0 1 1.1-5.54 5.36 5.36 0 0 1 5.18-1.3v3.16a2.2 2.2 0 0 0-2.24.3 2.08 2.08 0 0 0-.83 2.03A2.2 2.2 0 0 0 10.6 18.3a2.16 2.16 0 0 0 2.13-2.23V4h2.42Z"
        fill="currentColor"
      />
    </svg>
  )
}

function NewsletterBlock({
  hasSocialLinks,
  newsletter,
}: {
  hasSocialLinks: boolean
  newsletter: NonNullable<typeof siteConfig.newsletter>
}) {
  const hasProvider = Boolean(newsletter.providerUrl)

  if (!hasProvider) return null

  return (
    <div
      className={cn(
        'rounded-[1.45rem] border border-vetkathia-border/36 bg-white/74 p-4 shadow-[0_16px_42px_rgba(59,39,36,0.045)] sm:p-5',
        !hasSocialLinks && 'lg:mt-0',
      )}
    >
      <h2 className="font-sans text-lg font-extrabold leading-tight text-vetkathia-text">
        {newsletter.title}
      </h2>
      <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
        {newsletter.description}
      </p>

      <form
        action={newsletter.providerUrl}
        className="mt-4 grid gap-3"
        method="post"
      >
        <Input
          autoComplete="email"
          label="Email"
          name="email"
          placeholder={newsletter.placeholder}
          required
          type="email"
        />
        <Button fullWidth type="submit">
          Recibir guía
        </Button>
        <p className="text-xs leading-5 text-vetkathia-muted">
          Aceptas recibir comunicaciones de VetKathia. Puedes darte de baja
          cuando quieras. Consulta la{' '}
          <Link
            className="font-semibold text-vetkathia-primary-dark underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
            to="/privacidad"
          >
            privacidad
          </Link>
          .
        </p>
      </form>
    </div>
  )
}
