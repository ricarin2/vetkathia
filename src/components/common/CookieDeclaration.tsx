import { useEffect, useRef } from 'react'

const cookiebotId = '525f5ab1-bcb9-44e0-bab3-831877b71e4e'

/** Lista de cookies que genera Cookiebot tras escanear la web. Solo en cliente. */
export function CookieDeclaration() {
  const container = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = container.current
    if (!node || node.querySelector('#CookieDeclaration')) return

    const script = document.createElement('script')
    script.async = true
    script.id = 'CookieDeclaration'
    script.src = `https://consent.cookiebot.com/${cookiebotId}/cd.js`
    script.type = 'text/javascript'
    node.appendChild(script)

    return () => {
      node.innerHTML = ''
    }
  }, [])

  return (
    <div
      className="cookie-declaration mt-3 text-sm leading-6 text-vetkathia-muted [&_a]:text-vetkathia-primary-dark [&_a]:underline [&_table]:w-full [&_td]:py-1 [&_th]:py-1 [&_th]:text-left"
      ref={container}
    >
      <noscript>Activa JavaScript para ver la lista de cookies.</noscript>
    </div>
  )
}
