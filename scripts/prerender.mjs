// Genera HTML estático para las rutas públicas a partir del build de Vite.
// Se ejecuta después de `vite build`: renderiza cada ruta en Node, coloca las
// etiquetas SEO (title, meta, canonical) en el <head> y guarda una copia
// limpia de la plantilla como `spa.html` para el resto de rutas.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { build } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')
const ssrDir = join(root, 'node_modules', '.vetkathia-prerender')

const fallbackHeadPattern =
  /<!--vetkathia-head-fallback-start-->[\s\S]*?<!--vetkathia-head-fallback-end-->/
const headMarker = '<!--vetkathia-head-->'
const appMarker = '<!--vetkathia-app-->'

await build({
  configFile: join(root, 'vite.config.ts'),
  logLevel: 'warn',
  build: {
    emptyOutDir: true,
    outDir: ssrDir,
    ssr: join(root, 'src', 'entry-server.tsx'),
  },
})

const { prerenderRoutes, render } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(join(distDir, 'index.html'), 'utf8')

if (!template.includes(headMarker) || !template.includes(appMarker)) {
  throw new Error('index.html no contiene los marcadores de prerender')
}

// Plantilla sin contenido para rutas que no se prerenderizan (checkout,
// formulario, gracias...). Se copia también como archivo propio de cada ruta.
await writeFile(join(distDir, 'spa.html'), template)

// React 19 emite al principio las etiquetas "hoistable" (title, meta, link)
// que declaran las páginas; las separamos para moverlas al <head>.
function splitHoistedTags(html) {
  const match = html.match(
    /^(?:<(?:title|meta|link)\b[^>]*>(?:[^<]*<\/title>)?)+/,
  )
  const hoisted = match ? match[0] : ''
  // React añade preloads de las imágenes sin `loading="lazy"`. Se conserva
  // solo el de la imagen principal (fetchPriority="high", la del LCP); el
  // resto son fotos bajo el pliegue que competirían con ella.
  const head = hoisted.replace(/<link rel="preload" as="image"[^>]*>/g, (tag) =>
    /fetchPriority="high"/i.test(tag) ? tag : '',
  )
  return { body: html.slice(hoisted.length), head }
}

for (const route of prerenderRoutes) {
  const { body, head } = splitHoistedTags(await render(route))

  if (!head.includes('<title>')) {
    throw new Error(`La ruta ${route} no ha generado <title>`)
  }

  const html = template
    .replace(fallbackHeadPattern, '')
    .replace(headMarker, head)
    .replace(appMarker, body)
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`
  const target = join(distDir, file)

  await mkdir(dirname(target), { recursive: true })
  await writeFile(target, html)
  console.log(`prerender: ${route} -> dist/${file}`)
}

// Rutas del embudo que dependen de la URL o del estado (no se prerenderizan):
// se sirven como archivo propio con la plantilla SPA para no depender del rewrite.
const spaShellRoutes = [
  'solicitar-valoracion',
  'contratar',
  'checkout',
  'pago-completado',
  'pago-cancelado',
  'gracias',
]

for (const route of spaShellRoutes) {
  await writeFile(join(distDir, `${route}.html`), template)
  console.log(`spa: /${route} -> dist/${route}.html`)
}

await rm(ssrDir, { force: true, recursive: true })
