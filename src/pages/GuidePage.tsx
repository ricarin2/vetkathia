import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'

import { BookingButton } from '../components/common/BookingButton'
import { MarkdownBlocks } from '../components/common/MarkdownBlocks'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Button } from '../components/ui/button'
import { aboutCredentials } from '../data/about'
import { guideList, guides, guidesUpdated, type GuideSlug } from '../data/guides'
import { valuationPrice } from '../data/plans'
import { createGuidePageStructuredData } from '../data/structuredData'
import { trackCTAClick } from '../lib/analytics'
import { parseMarkdown, slugify, toFaqItems, toPlainText } from '../lib/markdown'

const h2Class =
  'mt-12 text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl'
const linkClass =
  'font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text'

const faqTitle = 'Preguntas frecuentes'

function FaqList({ items }: { items: ReturnType<typeof toFaqItems> }) {
  return (
    <div className="mt-4 divide-y divide-vetkathia-border border-y border-vetkathia-border">
      {items.map(({ blocks, question }) => (
        <details className="group" key={question}>
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
            <h3
              className="text-lg font-bold leading-snug text-vetkathia-text"
              id={slugify(question)}
            >
              {question}
            </h3>
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-vetkathia-primary-dark transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="pb-5 [&>p:first-child]:mt-0">
            <MarkdownBlocks blocks={blocks} />
          </div>
        </details>
      ))}
    </div>
  )
}

/** El texto llega de src/content/guias. Las dos últimas secciones son la llamada a la acción y las fuentes. */
export function GuidePage({ content, slug }: { content: string; slug: GuideSlug }) {
  const guide = guides[slug]
  const { intro, sections } = parseMarkdown(content)
  const body = sections.slice(0, -2)
  const [nextStep, sources] = sections.slice(-2)
  const faqItems = toFaqItems(body.find((section) => section.title === faqTitle)?.blocks ?? [])

  const tableOfContents = (
    <ul className="mt-1 divide-y divide-vetkathia-border">
      {body.map((section) => (
        <li key={section.id}>
          <a
            className="flex min-h-11 items-center py-2 leading-6 text-vetkathia-text hover:text-vetkathia-primary-dark hover:underline hover:underline-offset-4"
            href={`#${section.id}`}
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <>
      <SEOHead
        canonicalPath={guide.path}
        description={guide.description}
        ogType="article"
        title={guide.seoTitle}
      />
      <StructuredData
        data={createGuidePageStructuredData(
          guide,
          faqItems.map(({ blocks, question }) => ({
            answer: blocks.map(toPlainText).join(' '),
            question,
          })),
        )}
      />

      <article className="px-5 pb-16 pt-6 sm:px-8 sm:pt-10 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-2xl lg:grid lg:max-w-5xl lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-between lg:gap-12">
          <div className="min-w-0 text-[1.0625rem]">
          <Link className={`inline-flex min-h-11 items-center ${linkClass}`} to="/guias">
            Todas las guías
          </Link>
          <h1 className="mt-2 font-sans text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            {guide.heading}
          </h1>

          <div className="mt-5 flex items-center gap-3">
            <img
              alt=""
              className="aspect-square w-11 shrink-0 rounded-full object-cover object-top"
              height="44"
              src="/images/kathia-vet-192.webp"
              width="44"
            />
            <p className="text-sm leading-5 text-vetkathia-muted">
              Por{' '}
              <Link className={linkClass} to="/sobre-mi">
                Kathia Sovero
              </Link>
              , veterinaria
              <br />
              Actualizada el <time dateTime={guidesUpdated.iso}>{guidesUpdated.label}</time>
            </p>
          </div>

          <section
            aria-labelledby="respuesta-rapida"
            className="mt-6 rounded-2xl bg-white p-5 shadow-card sm:p-6"
          >
            <h2 className="text-lg font-extrabold text-vetkathia-text" id="respuesta-rapida">
              Respuesta rápida
            </h2>
            <div className="[&>p:first-child]:mt-2">
              <MarkdownBlocks blocks={intro} />
            </div>
          </section>

          <details className="group mt-4 rounded-2xl border border-vetkathia-border px-5 lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-bold text-vetkathia-text [&::-webkit-details-marker]:hidden">
              Qué encontrarás en esta guía
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 text-vetkathia-primary-dark transition-transform group-open:rotate-180"
              />
            </summary>
            <nav aria-label="Índice de la guía" className="pb-2">
              {tableOfContents}
            </nav>
          </details>

          {body.map((section) => (
            <section aria-labelledby={section.id} key={section.id}>
              <h2 className={h2Class} id={section.id}>
                {section.title}
              </h2>
              {section.title === faqTitle ? (
                <FaqList items={faqItems} />
              ) : (
                <MarkdownBlocks blocks={section.blocks} />
              )}
            </section>
          ))}

          <section
            aria-labelledby={nextStep.id}
            className="mt-14 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8"
          >
            <h2
              className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text"
              id={nextStep.id}
            >
              {nextStep.title}
            </h2>
            <MarkdownBlocks blocks={nextStep.blocks} />
            <div className="mt-6 grid gap-3">
              <Button
                fullWidth
                onClick={() => trackCTAClick('Hacer el test', `guía ${slug}`)}
                size="lg"
                to="/test-alimentacion"
              >
                Hacer el test gratis
              </Button>
              <BookingButton fullWidth size="lg" variant="outline">
                Reservar valoración · {valuationPrice}
              </BookingButton>
            </div>
          </section>

          <section aria-labelledby="autora" className="mt-10 text-base leading-7">
            <h2 className="text-lg font-extrabold text-vetkathia-text" id="autora">
              Quién firma esta guía
            </h2>
            <p className="mt-2 text-vetkathia-text/90">
              Kathia Sovero, veterinaria colegiada n.º {aboutCredentials.licenseNumber}, con{' '}
              {aboutCredentials.postgraduate.name} ({aboutCredentials.postgraduate.university}).
            </p>
            <p className="mt-3 text-vetkathia-text/90">
              Los datos vienen de los estudios y guías que enlazamos. {guide.criteria} son
              recomendaciones profesionales suyas, no resultados de un estudio.
            </p>
            <p className="mt-3 text-vetkathia-text/90">
              Esta guía es informativa. No sustituye a tu veterinario habitual ni sirve para
              urgencias.
            </p>
          </section>

          <details className="mt-8 rounded-2xl border border-vetkathia-border bg-white/60 px-5 py-4">
            <summary className="cursor-pointer font-semibold text-vetkathia-text">
              Fuentes de esta guía
            </summary>
            <div className="text-sm [&_li]:leading-6">
              <MarkdownBlocks blocks={sources.blocks} />
            </div>
          </details>

          <h2 className={h2Class}>Otras guías</h2>
          <ul className="mt-4 divide-y divide-vetkathia-border border-y border-vetkathia-border">
            {guideList
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <li className="py-4" key={item.slug}>
                  <Link className={`text-lg leading-7 ${linkClass}`} to={item.path}>
                    {item.heading}
                  </Link>
                  <p className="mt-1 leading-7 text-vetkathia-muted">{item.summary}</p>
                </li>
              ))}
          </ul>
          </div>

          <aside className="hidden lg:block">
            <nav aria-label="Índice de la guía" className="sticky top-28 text-[0.9375rem]">
              <p className="font-bold text-vetkathia-text">En esta guía</p>
              {tableOfContents}
            </nav>
          </aside>
        </div>
      </article>
    </>
  )
}
