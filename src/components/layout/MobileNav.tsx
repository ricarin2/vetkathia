import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'

import { mainNavigation } from '../../data/site'
import { hasPublicTestimonialCases } from '../../data/testimonials'
import { trackCTAClick } from '../../lib/analytics'
import { integrations } from '../../lib/integrations'
import { BookingButton } from '../common/BookingButton'
import { valuationPrice } from '../../data/plans'

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        triggerRef.current?.focus()
        return
      }

      if (event.key === 'Tab') {
        const focusableItems = menuRef.current?.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])',
        )
        if (!focusableItems?.length) return

        const firstItem = focusableItems[0]
        const lastItem = focusableItems[focusableItems.length - 1]

        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault()
          lastItem.focus()
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault()
          firstItem.focus()
        }
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null

      if (!target) return

      const isInsideMenu = menuRef.current?.contains(target)
      const isTrigger = triggerRef.current?.contains(target)

      if (!isInsideMenu && !isTrigger) {
        setIsOpen(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <div className="lg:hidden">
      <button
        aria-controls="mobile-navigation"
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Cerrar navegación' : 'Abrir navegación'}
        className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-vetkathia-border bg-white/90 text-vetkathia-text transition-[background-color,border-color] duration-[450ms] ease-out hover:bg-vetkathia-surface focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
        onClick={() => setIsOpen((current) => !current)}
        ref={triggerRef}
        type="button"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Portal: el header usa backdrop-blur, que convierte a sus hijos fixed en relativos a él */}
      {isOpen ? createPortal(
        <div
          className="fixed inset-x-0 bottom-0 top-16 z-50 flex flex-col overflow-y-auto overscroll-contain bg-vetkathia-background px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-4 motion-safe:animate-[mobile-nav-in_200ms_ease-out] sm:top-[4.75rem] sm:px-8"
          id="mobile-navigation"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navegación móvil"
        >
          <nav aria-label="Navegación móvil" className="border-t border-vetkathia-text/80">
            {[
              ...mainNavigation,
              ...(hasPublicTestimonialCases
                ? [{ href: '/casos', label: 'Historias de familias' }]
                : []),
            ].map((item) => (
              <Link
                className="flex min-h-14 items-center border-b border-vetkathia-border text-xl font-bold tracking-[-0.01em] text-vetkathia-text transition-colors duration-200 hover:text-vetkathia-primary-dark focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-vetkathia-primary-dark/25"
                key={item.href}
                onClick={() => setIsOpen(false)}
                to={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8">
            <BookingButton
              fullWidth
              onClick={() => {
                trackCTAClick('Reservar valoración inicial', 'mobile nav')
                setIsOpen(false)
              }}
              size="lg"
            >
              Reservar valoración · {valuationPrice}
            </BookingButton>
            {integrations.contactEmail ? (
              <p className="mt-4 text-center text-sm text-vetkathia-muted">
                ¿Dudas? Escríbeme a{' '}
                <a
                  className="font-semibold text-vetkathia-primary-dark underline underline-offset-2"
                  href={`mailto:${integrations.contactEmail}`}
                >
                  {integrations.contactEmail}
                </a>
              </p>
            ) : null}
          </div>
        </div>,
        document.body,
      ) : null}
    </div>
  )
}
