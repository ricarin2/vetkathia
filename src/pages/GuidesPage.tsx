import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { guideList, guidesPageDescription } from '../data/guides'
import { createGuidesPageStructuredData } from '../data/structuredData'

export function GuidesPage() {
  return (
    <>
      <SEOHead
        canonicalPath="/guias"
        description={guidesPageDescription}
        title="Guías de alimentación para perros | VetKathia"
      />
      <StructuredData data={createGuidesPageStructuredData()} />

      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-sans text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            Guías de alimentación para perros
          </h1>
          <p className="mt-4 leading-7 text-vetkathia-text/85">
            Escritas con estudios que puedes consultar y con el criterio de Kathia, veterinaria.
            Cada guía separa lo que está demostrado de lo que es experiencia en consulta.
          </p>
          <ul className="mt-8 divide-y divide-vetkathia-border border-y border-vetkathia-border">
            {guideList.map((guide) => (
              <li className="py-6" key={guide.slug}>
                <h2 className="text-xl font-extrabold leading-snug tracking-[-0.02em] sm:text-2xl">
                  <Link
                    className="text-vetkathia-text underline decoration-vetkathia-accent decoration-2 underline-offset-4 hover:text-vetkathia-primary-dark"
                    to={guide.path}
                  >
                    {guide.heading}
                  </Link>
                </h2>
                <p className="mt-2 leading-7 text-vetkathia-muted">{guide.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
