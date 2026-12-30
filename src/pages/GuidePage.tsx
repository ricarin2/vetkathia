import { Link } from 'react-router'

import { BookingButton } from '../components/common/BookingButton'
import { MarkdownBlocks } from '../components/common/MarkdownBlocks'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Button } from '../components/ui/button'
import { aboutCredentials } from '../data/about'
import { guideList, guides, guidesReviewed, type GuideSlug } from '../data/guides'
import { valuationPrice } from '../data/plans'
import { createGuidePageStructuredData } from '../data/structuredData'
import { trackCTAClick } from '../lib/analytics'
import { parseMarkdown } from '../lib/markdown'

const h2Class =
  'mt-12 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text sm:text-3xl'
const linkClass =
  'font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text'

/** El texto llega de src/content/guias. Las dos últimas secciones son la llamada a la acción y las fuentes. */
export function GuidePage({ content, slug }: { content: string; slug: GuideSlug }) {
  const guide = guides[slug]
  const { intro, sections } = parseMarkdown(content)
  const body = sections.slice(0, -2)
  const [nextStep, sources] = sections.slice(-2)

  return (
    <>
      <SEOHead
        canonicalPath={guide.path}
        description={guide.description}
        ogType="article"
        title={guide.seoTitle}
      />
      <StructuredData data={createGuidePageStructuredData(guide)} />

      <article className="px-5 pb-16 pt-6 sm:px-8 sm:pt-10 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-2xl">
          <Link className={`inline-flex min-h-11 items-center ${linkClass}`} to="/guias">
            Todas las guías
          </Link>
          <h1 className="mt-2 font-sans text-[2.125rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            {guide.heading}
          </h1>

          <div className="mt-6 flex items-start gap-4">
            <img
              alt=""
              className="aspect-square w-14 shrink-0 rounded-full object-cover object-top"
              height="56"
              src="/images/kathia-vet-192.webp"
              width="56"
            />
            <div className="text-sm leading-6 text-vetkathia-muted">
              <p>
                <Link className={linkClass} to="/sobre-mi">
                  Kathia Sovero
                </Link>
                , veterinaria colegiada n.º {aboutCredentials.licenseNumber}
              </p>
              <p>
                {aboutCredentials.postgraduate.name} ({aboutCredentials.postgraduate.university})
              </p>
              <p>
                Revisada el <time dateTime={guidesReviewed.iso}>{guidesReviewed.label}</time>
              </p>
            </div>
          </div>

          <div className="mt-7 rounded-2xl bg-vetkathia-surface px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
            <MarkdownBlocks blocks={intro} />
          </div>

          <nav aria-labelledby="indice" className="mt-8">
            <h2 className="font-bold text-vetkathia-text" id="indice">
              En esta guía
            </h2>
            <ul className="mt-1 divide-y divide-vetkathia-border">
              {body.map((section) => (
                <li key={section.id}>
                  <a
                    className="flex min-h-11 items-center py-2 leading-6 text-vetkathia-text underline decoration-vetkathia-border underline-offset-4 hover:text-vetkathia-primary-dark"
                    href={`#${section.id}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {body.map((section) => (
            <section aria-labelledby={section.id} key={section.id}>
              <h2 className={h2Class} id={section.id}>
                {section.title}
              </h2>
              <MarkdownBlocks blocks={section.blocks} />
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

          <p className="mt-6 text-sm leading-6 text-vetkathia-muted">
            Esta guía es informativa. No sustituye a tu veterinario habitual ni sirve para
            urgencias.
          </p>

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
      </article>
    </>
  )
}
