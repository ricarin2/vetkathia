import { StrictMode } from 'react'
import { prerender } from 'react-dom/static'
import { HelmetProvider } from 'react-helmet-async'
import { StaticRouter } from 'react-router'

import { AppRoutes } from './routes/AppRouter'

// Rutas públicas que se generan como HTML estático en el build para que
// buscadores, previsualizaciones de redes y rastreadores de IA vean el
// contenido sin ejecutar JavaScript.
export const prerenderRoutes = [
  '/',
  '/planes',
  '/sobre-mi',
  '/casos',
  '/faq',
  '/test-alimentacion',
  '/aviso-legal',
  '/privacidad',
  '/cookies',
  '/condiciones',
]

export async function render(url: string) {
  const { prelude } = await prerender(
    <StrictMode>
      <HelmetProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )

  return new Response(prelude).text()
}
