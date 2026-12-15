import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'

import { Footer } from './Footer'
import { Header } from './Header'
import { MobileStickyCTA } from './MobileStickyCTA'
import { WhatsAppButton } from './WhatsAppButton'
import { initGoogleAnalytics } from '../../lib/googleAnalytics'
import { scrollToHashTarget } from '../../lib/scrollToHashTarget'

export function MainLayout() {
  const { hash, pathname } = useLocation()

  useEffect(() => {
    initGoogleAnalytics()
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        scrollToHashTarget(hash)
        return
      }

      window.scrollTo({
        left: 0,
        top: 0,
      })
    })
    const timeout = window.setTimeout(() => {
      if (hash) {
        scrollToHashTarget(hash)
      }
    }, 80)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(timeout)
    }
  }, [hash, pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-vetkathia-background text-vetkathia-text">
      <a
        className="sr-only z-[60] rounded-full bg-vetkathia-primary-dark px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        href="#main-content"
      >
        Saltar al contenido
      </a>
      <Header />
      <main className="flex-1" id="main-content">
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <MobileStickyCTA />
      <WhatsAppButton />
    </div>
  )
}
