import { useEffect, useRef, useState } from 'react'

/**
 * Apartado de la guía que se está leyendo, para marcarlo en el índice.
 * Tras un clic se respeta el apartado elegido hasta que termina el desplazamiento.
 */
export function useActiveSection(pageKey: string) {
  const [activeId, setActiveId] = useState<string>()
  const lockedUntil = useRef(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (Date.now() < lockedUntil.current) return
      const sections = document.querySelectorAll<HTMLElement>('[data-guide-section]')
      let current: string | undefined
      for (const section of sections) {
        if (section.getBoundingClientRect().top > 140) break
        current = section.dataset.guideSection
      }
      setActiveId(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [pageKey])

  const selectSection = (id: string) => {
    lockedUntil.current = Date.now() + 1000
    setActiveId(id)
  }

  return { activeId, selectSection }
}
