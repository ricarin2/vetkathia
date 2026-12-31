import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { guideImage, guideList, guidesPageDescription } from '../data/guides'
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

      <section className="bg-white px-5 pb-16 pt-8 sm:px-8 sm:pt-12 lg:px-10 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-2xl">
          <h1 className="font-sans text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-5xl">
            Guías de alimentación para perros
          </h1>
          <p className="mt-4 leading-7 text-vetkathia-text/85">
            Respuestas claras para darle de comer mejor, con pasos que puedes seguir en casa y las
            fuentes que las respaldan.
          </p>
          <ul className="mt-8 space-y-10">
            {guideList.map((guide) => (
              <li key={guide.slug}>
                <Link className="group block sm:flex sm:items-center sm:gap-6" to={guide.path}>
                  <img
                    alt=""
                    className="aspect-[16/10] w-full object-cover sm:w-64 sm:shrink-0"
                    height="400"
                    src={guideImage(guide.slug, 640)}
                    width="640"
                  />
                  <div className="mt-4 sm:mt-0">
                    <h2 className="text-xl font-extrabold leading-snug tracking-[-0.02em] text-vetkathia-text group-hover:underline sm:text-2xl">
                      {guide.heading}
                    </h2>
                    <span className="mt-2 block leading-7 text-vetkathia-muted">{guide.summary}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
