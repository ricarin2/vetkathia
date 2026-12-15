import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router'

import { aboutBlocks, aboutTrustPillars, kathiaProfile } from '../data/about'
import { createAboutPageStructuredData } from '../data/structuredData'
import { trackCTAClick } from '../lib/analytics'
import { cn } from '../lib/cn'
import { SEOHead } from '../components/common/SEOHead'
import { StructuredData } from '../components/common/StructuredData'
import { Ficha } from '../components/ui'
import { BookingButton } from '../components/common/BookingButton'
import { BookingLegalNote } from '../components/common/BookingLegalNote'

const bookingLabel = 'Reservar valoración · 59\u00a0€'
const kathiaPhoto = kathiaProfile.kathiaPhotoSrc ?? '/images/kathia-vet-900.webp'
const kathiaSrcSet =
  '/images/kathia-vet-480.webp 480w, /images/kathia-vet-640.webp 640w, /images/kathia-vet-720.webp 720w, /images/kathia-vet-900.webp 900w'
const kathiaAlt = kathiaProfile.kathiaPhotoAlt ?? 'Kathia, veterinaria de VetKathia'

const h2Class =
  'font-sans text-[2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-vetkathia-text sm:text-[2.75rem]'

export function AboutPage() {
  const profileRows = [
    { label: 'Profesión', value: 'Veterinaria nutricionista' },
    { label: 'Formación', value: 'Universidad Alfonso X el Sabio' },
    ...(kathiaProfile.collegiateNumber
      ? [
          {
            label: 'Colegiada',
            value: `Colegio de Madrid, n.º\u00a0${kathiaProfile.collegiateNumber}`,
          },
        ]
      : []),
    { label: 'Colabora con', value: 'Naturcanin' },
    { label: 'Me dedico a', value: 'Alimentación de perros y gatos' },
    { label: 'Consulta', value: 'Online, por videollamada' },
  ]

  return (
    <>
      <SEOHead
        canonicalPath="/sobre-mi"
        description="Kathia, veterinaria colegiada y nutricionista de perros y gatos, también senior. Consulta online por videollamada, adaptada a cada caso."
        title="Kathia, veterinaria nutricionista online | VetKathia"
      />
      <StructuredData data={createAboutPageStructuredData()} />

      {/* Portada */}
      <section className="px-5 pb-12 pt-8 sm:px-8 sm:pt-14 lg:px-10 lg:pb-20 lg:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="font-sans text-[2.35rem] font-extrabold leading-[1.03] tracking-[-0.035em] text-vetkathia-text min-[380px]:text-[2.6rem] sm:text-[3.5rem] lg:text-[3.9rem]">
              Soy Kathia, <em className="not-italic text-vetkathia-primary-dark">veterinaria nutricionista</em>
            </h1>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
              Me dedico a la alimentación natural de perros y gatos. Te ayudo a
              decidir con criterio, sin extremos y con un plan adaptado a su
              edad, salud y rutina.
            </p>
            <Ficha className="mt-7 max-w-xl" rows={profileRows} />
            <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <BookingButton
                className="w-full sm:w-auto"
                onClick={() => trackCTAClick('Reservar valoración inicial', 'sobre mi hero')}
                rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
                size="lg"
              >
                {bookingLabel}
              </BookingButton>
              <a
                className="inline-flex min-h-11 items-center self-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text sm:self-auto"
                href="#enfoque"
              >
                Conocer mi enfoque
              </a>
            </div>
            <BookingLegalNote className="mt-3 max-w-sm text-center sm:text-left" />
          </div>

          <figure className="-mx-5 overflow-hidden sm:mx-0 sm:rounded-[1.75rem] lg:rounded-[2rem]">
            <img
              alt={kathiaAlt}
              className="aspect-[4/3] w-full object-cover object-[50%_22%] sm:aspect-[16/10] lg:aspect-[4/5] lg:object-[50%_30%]"
              decoding="async"
              height="1200"
              loading="lazy"
              sizes="(min-width: 1024px) 28rem, (min-width: 640px) 36rem, 100vw"
              src={kathiaPhoto}
              srcSet={kathiaSrcSet}
              width="900"
            />
          </figure>
        </div>
      </section>

      {/* Enfoque */}
      <section
        className="scroll-mt-24 bg-vetkathia-surface px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
        id="enfoque"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className={cn(h2Class, 'text-center')}>
            Cómo <em className="not-italic text-vetkathia-primary-dark">trabajo</em>
          </h2>
          <ul className="mt-8 border-t border-vetkathia-text/80 lg:grid lg:grid-cols-4 lg:divide-x lg:divide-vetkathia-border lg:border-b lg:border-b-vetkathia-border">
            {aboutTrustPillars.map((pillar) => (
              <li
                className="border-b border-vetkathia-border py-5 lg:border-b-0 lg:px-6 lg:py-7 lg:first:pl-0 lg:last:pr-0"
                key={pillar.title}
              >
                <h3 className="text-lg font-bold text-vetkathia-text">{pillar.title}</h3>
                <p className="mt-2 leading-7 text-vetkathia-text/85">{pillar.text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-x-16">
            {aboutBlocks.map((block) => (
              <div key={block.title}>
                <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-vetkathia-text">
                  {block.title}
                </h2>
                <ul className="mt-4 grid gap-3">
                  {block.items.map((item) => (
                    <li className="flex gap-2.5 leading-7 text-vetkathia-text/85" key={item}>
                      <Check
                        className="mt-1 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={cn(h2Class)}>
            ¿Revisamos <em className="not-italic text-vetkathia-primary-dark">lo que come</em>?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
            Empieza por la valoración de 60&nbsp;minutos. Si después hace falta un
            plan completo, te lo recomiendo y tú decides.
          </p>
          <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center sm:gap-6">
            <BookingButton
              className="w-full sm:w-auto"
              onClick={() => trackCTAClick('Reservar valoración inicial', 'sobre mi final')}
              rightIcon={<ArrowRight className="h-5 w-5" aria-hidden="true" />}
              size="lg"
            >
              {bookingLabel}
            </BookingButton>
            <Link
              className="inline-flex min-h-11 items-center self-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text sm:self-auto"
              to="/planes"
            >
              Ver planes y precios
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
