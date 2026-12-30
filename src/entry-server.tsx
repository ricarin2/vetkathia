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
  '/calculadora-edad-perro-gato',
  '/guias',
  '/guias/pienso-a-comida-natural',
  '/guias/alimentar-perro-senior',
  '/guias/comida-casera-perros',
  '/aviso-legal',
  '/privacidad',
  '/cookies',
  '/condiciones',
  '/desistir',
  // Ruta inventada: genera dist/404.html, que Vercel sirve con estado 404.
  '/404',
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
    // React 19.2 saca a un <div hidden> (que luego coloca con JavaScript) el
    // contenido de los Suspense grandes. Aquí no hay streaming: con un tamaño
    // infinito el contenido queda en su sitio, visible para rastreadores que
    // no ejecutan JavaScript.
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )

  return new Response(prelude).text()
}
