import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'

import { BookingButton } from '../components/common/BookingButton'
import { MarkdownBlocks } from '../components/common/MarkdownBlocks'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Button } from '../components/ui/button'
import { aboutCredentials } from '../data/about'
import { guideImage, guideList, guides, guideShareImage, guidesUpdated, type GuideSlug } from '../data/guides'
import { valuationPrice } from '../data/plans'
import { createGuidePageStructuredData } from '../data/structuredData'
import { useActiveSection } from '../hooks/useActiveSection'
import { trackCTAClick } from '../lib/analytics'
import { parseMarkdown, slugify, toFaqItems, toPlainText } from '../lib/markdown'

const h2Class =
  'mt-14 text-[1.625rem] font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl'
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

  const { activeId, selectSection } = useActiveSection(slug)

  const tableOfContents = (
    <ul className="mt-1">
      {body.map(({ id, title }) => (
        <li key={id}>
          <a
            aria-current={activeId === id ? 'location' : undefined}
            className="flex min-h-11 items-center border-l-[3px] border-vetkathia-border py-2 pl-3 leading-6 text-vetkathia-text hover:text-vetkathia-primary-dark aria-[current]:border-vetkathia-primary-dark aria-[current]:font-bold aria-[current]:text-vetkathia-primary-dark"
            href={`#${id}`}
            onClick={() => selectSection(id)}
          >
            {title}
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
        ogImage={guideShareImage(slug)}
        ogImageAlt={guide.imageAlt}
        ogImageHeight={900}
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

      <article className="bg-white px-5 pb-16 pt-4 sm:px-8 sm:pt-8 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-2xl lg:grid lg:max-w-5xl lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-between lg:gap-12">
          <div className="min-w-0 text-[1.0625rem] text-vetkathia-text/90 sm:text-lg">
          <nav aria-label="Ruta de la página" className="text-sm text-vetkathia-muted">
            <Link className="inline-flex min-h-11 items-center hover:underline" to="/">
              Inicio
            </Link>
            <span aria-hidden="true" className="mx-2">›</span>
            <Link className="inline-flex min-h-11 items-center hover:underline" to="/guias">
              Guías de alimentación
            </Link>
          </nav>
          <h1 className="font-sans text-[2rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-vetkathia-text sm:text-[2.75rem]">
            {guide.heading}
          </h1>
          <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
            Por{' '}
            <Link className={linkClass} to="/sobre-mi">
              Kathia Sovero
            </Link>
            , veterinaria · <time dateTime={guidesUpdated.iso}>{guidesUpdated.label}</time>
          </p>
          <div className="mt-5 sm:max-w-md">
          <img
            alt={guide.imageAlt}
            className="aspect-[4/3] w-full object-cover"
            fetchPriority="high"
            height="900"
            sizes="(min-width: 640px) 448px, 100vw"
            src={guideImage(slug, 1200)}
            srcSet={`${guideImage(slug, 640)} 640w, ${guideImage(slug, 1200)} 1200w`}
            width="1200"
          />
          </div>

          <section aria-label="Respuesta rápida" className="mt-6 [&>p:first-child]:mt-0 [&>p:first-child]:text-xl [&>p:first-child]:leading-[1.55] [&>p:first-child]:text-vetkathia-text">
            <MarkdownBlocks blocks={intro} />
          </section>

          <details className="group mt-6 border-y border-vetkathia-border lg:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-bold text-vetkathia-text [&::-webkit-details-marker]:hidden">
              Índice
              <ChevronDown
                aria-hidden="true"
                className="size-5 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <nav aria-label="Índice de la guía" className="pb-3">
              {tableOfContents}
            </nav>
          </details>

          {body.map((section) => (
            <section aria-labelledby={section.id} data-guide-section={section.id} key={section.id}>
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
            className="-mx-5 mt-14 bg-vetkathia-surface px-5 py-8 sm:mx-0 sm:p-8"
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
              Los datos llevan el enlace a su estudio o guía veterinaria. {guide.criteria} son la
              pauta profesional de Kathia.
            </p>
            <p className="mt-3 text-vetkathia-text/90">
              Esta guía es informativa. No sustituye a tu veterinario habitual ni sirve para
              urgencias.
            </p>
          </section>

          <details className="mt-8 border-y border-vetkathia-border py-4">
            <summary className="cursor-pointer font-semibold text-vetkathia-text">
              Fuentes de esta guía
            </summary>
            <div className="text-sm [&_li]:leading-6">
              <MarkdownBlocks blocks={sources.blocks} />
            </div>
          </details>

          <h2 className={h2Class}>Sigue leyendo</h2>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2">
            {guideList
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <li key={item.slug}>
                  <Link className="group block" to={item.path}>
                    <img
                      alt=""
                      className="aspect-[4/3] w-full object-cover"
                      height="480"
                      loading="lazy"
                      src={guideImage(item.slug, 640)}
                      width="640"
                    />
                    <span className="mt-3 block text-lg font-bold leading-snug text-vetkathia-text group-hover:underline">
                      {item.heading}
                    </span>
                  </Link>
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
