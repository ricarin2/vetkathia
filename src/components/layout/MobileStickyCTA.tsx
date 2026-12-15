import { useEffect, useState } from 'react'
import { useLocation } from 'react-router'

import { WhatsAppIcon } from '../common/WhatsAppIcon'
import { trackCTAClick, trackWhatsAppClick } from '../../lib/analytics'
import { getWhatsAppHref } from '../../lib/integrations'
import { BookingButton } from '../common/BookingButton'

const SCROLL_THRESHOLD = 420
const STICKY_CTA_SPACE = '5.25rem'

export function MobileStickyCTA() {
  const { pathname } = useLocation()
  const [isNearFooter, setIsNearFooter] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const shouldHide =
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/contratar') ||
    pathname.startsWith('/pago-cancelado') ||
    pathname.startsWith('/pago-completado') ||
    pathname.startsWith('/solicitar-valoracion') ||
    pathname.startsWith('/gracias')

  useEffect(() => {
    if (shouldHide) {
      document.body.style.paddingBottom = ''
      return
    }

    const updateVisibility = () => {
      const isMobile = window.matchMedia('(max-width: 767px)').matches
      const footer = document.querySelector('footer')
      const hero = document.getElementById('nutricion')
      const plans = document.getElementById('planes')
      const footerTop = footer?.getBoundingClientRect().top ?? Infinity
      const nearFooter = footerTop < window.innerHeight - 12
      const plansTop = plans?.getBoundingClientRect().top ?? Infinity
      const isInsidePlans =
        plansTop < window.innerHeight * 0.72 &&
        (plans?.getBoundingClientRect().bottom ?? 0) > 96
      const hasLeftHero = hero
        ? hero.getBoundingClientRect().bottom < 72
        : window.scrollY > SCROLL_THRESHOLD
      const isReadingProtectedContent = [
        ...document.querySelectorAll<HTMLElement>('[data-hide-mobile-sticky]'),
      ].some((element) => {
        const rect = element.getBoundingClientRect()

        return rect.top < window.innerHeight - 72 && rect.bottom > 72
      })

      setIsNearFooter(nearFooter)
      setIsVisible(
        isMobile &&
          hasLeftHero &&
          !isInsidePlans &&
          !nearFooter &&
          !isReadingProtectedContent,
      )
    }

    const animationFrame = window.requestAnimationFrame(updateVisibility)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    window.addEventListener('resize', updateVisibility)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('scroll', updateVisibility)
      window.removeEventListener('resize', updateVisibility)
      document.body.style.paddingBottom = ''
    }
  }, [shouldHide, pathname])

  useEffect(() => {
    if (shouldHide || isNearFooter || !isVisible) {
      document.body.style.paddingBottom = ''
      return
    }

    document.body.style.paddingBottom = STICKY_CTA_SPACE

    return () => {
      document.body.style.paddingBottom = ''
    }
  }, [isNearFooter, isVisible, shouldHide])

  if (shouldHide) return null

  const whatsappHref = getWhatsAppHref()

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-vetkathia-border/35 bg-vetkathia-background/88 px-4 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_30px_rgba(59,39,36,0.065)] backdrop-blur md:hidden ${
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-full opacity-0'
      } transition-[opacity,transform] duration-[450ms] ease-out motion-reduce:transition-none`}
      aria-hidden={!isVisible}
      inert={!isVisible}
    >
      <div className="flex items-center gap-2.5">
      <BookingButton
        className="flex-1"
        fullWidth
        onClick={() =>
          trackCTAClick('Reservar valoración inicial', 'mobile sticky cta')
        }
        size="md"
      >
        Reservar valoración · 59&nbsp;€
      </BookingButton>
      {whatsappHref ? (
        <a
          aria-label="Escribir por WhatsApp"
          className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-vetkathia-border bg-white text-[#1f9d55] shadow-card focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-vetkathia-primary-dark/60 active:scale-95"
          href={whatsappHref}
          onClick={() => trackWhatsAppClick('barra movil')}
          rel="noreferrer"
          target="_blank"
        >
          <WhatsAppIcon aria-hidden="true" className="h-6 w-6" />
        </a>
      ) : null}
      </div>
    </div>
  )
}
