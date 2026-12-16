import { AlertTriangle, ExternalLink, Mail } from 'lucide-react'
import { Link, useSearchParams } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Button } from '../components/ui'
import { trackBookingClick, trackCTAClick } from '../lib/analytics'
import { pathologyPlans, plans, priceNote, valuationCreditNote } from '../data/plans'
import {
  getCalComPlanUrl,
  getIntegrationStatus,
  integrations,
  type BookablePlanKey,
} from '../lib/integrations'

type Product = { deliveryDays?: number; key: BookablePlanKey; name: string; price: string }

const [valuation, personalized, accompaniment] = plans
const [pathologyMild, pathologyComplex] = pathologyPlans

// Lo que se puede reservar y pagar. Precios de src/data/plans.ts. La patología
// compleja no está: su precio se cierra tras la valoración.
const products: Product[] = [
  { key: 'valuation', name: valuation.name, price: valuation.price },
  { deliveryDays: 7, key: 'personalized', name: personalized.name, price: personalized.price },
  { deliveryDays: 7, key: 'accompaniment', name: accompaniment.name, price: accompaniment.price },
  {
    deliveryDays: 10,
    key: 'pathology-mild',
    name: `Plan con ${pathologyMild.name.toLowerCase()}`,
    price: pathologyMild.price,
  },
]

function getSteps(product: Product) {
  return [
    'Eliges día y hora de la videollamada de 60 minutos en Cal.com.',
    'Pagas allí mismo con tarjeta. VetKathia no recibe tus datos de pago.',
    'Te llega el acceso al cuestionario para que prepare la cita.',
    product.deliveryDays
      ? `Tras la videollamada recibes el menú en PDF en un máximo de ${product.deliveryDays} días.`
      : 'Tras la videollamada recibes el informe con qué cambiar primero y, si conviene, la recomendación de un plan.',
  ]
}

export function CheckoutPage() {
  const [searchParams] = useSearchParams()
  const requested = searchParams.get('plan')
  const isComplex = requested === pathologyComplex.key
  const product = products.find((item) => item.key === requested) ?? products[0]
  const isValuation = product.key === 'valuation'
  const integrationStatus = getIntegrationStatus()
  const bookingUrl = getCalComPlanUrl(product.key)
  // La reserva solo se habilita con el evento de Cal.com y las legales listas.
  const canBook = Boolean(bookingUrl) && integrationStatus.legalReady
  const contactEmail = integrations.contactEmail

  return (
    <>
      <SEOHead
        canonicalPath="/contratar"
        description="Reserva una valoración nutricional veterinaria online de 60 minutos para tu perro o gato."
        noindex
        title="Reservar valoración nutricional | VetKathia"
      />

      <section className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10 lg:pt-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
          <div>
            <h1 className="font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.25rem]">
              {isValuation ? 'Reserva tu valoración nutricional' : 'Reserva tu plan'}
            </h1>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
              {isValuation
                ? 'Una videocita de 60 minutos para revisar la alimentación de tu perro o gato con criterio veterinario.'
                : 'Incluye la videollamada de valoración de 60 minutos. Después recibes su plan.'}
            </p>

            {isComplex ? (
              <div
                className="mt-6 rounded-2xl bg-vetkathia-surface px-4 py-4 leading-6 text-vetkathia-text"
                role="note"
              >
                <p className="font-semibold">
                  El plan con patología compleja ({pathologyComplex.price}) empieza por la
                  valoración.
                </p>
                <p className="mt-1">{pathologyComplex.requirement}</p>
              </div>
            ) : null}

            {/* Ficha de reserva: precio, pasos y botón, lo primero en móvil */}
            <article className="mt-7 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl font-bold text-vetkathia-text sm:text-2xl">
                  {product.name}
                </h2>
                <p className="shrink-0 whitespace-nowrap font-sans text-[2.5rem] font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text">
                  {product.price}
                </p>
              </div>
              <p className="mt-2 text-sm leading-6 text-vetkathia-muted">{priceNote}</p>

              <ol className="mt-5 border-t border-vetkathia-text/80">
                {getSteps(product).map((step, index) => (
                  <li
                    className="flex gap-3 border-b border-vetkathia-border py-3"
                    key={step}
                  >
                    <span className="font-sans font-extrabold tabular-nums text-vetkathia-primary-dark">
                      {index + 1}
                    </span>
                    <span className="leading-6 text-vetkathia-text">{step}</span>
                  </li>
                ))}
              </ol>

              {!canBook ? (
                <div
                  className="mt-6 rounded-2xl bg-vetkathia-surface px-4 py-4 text-vetkathia-text"
                  role="status"
                >
                  <p className="font-semibold leading-6">
                    Estoy abriendo la agenda online.
                  </p>
                  {contactEmail ? (
                    <p className="mt-1 leading-6">
                      Escríbeme y te aviso en cuanto puedas reservar. También si tienes dudas antes.
                    </p>
                  ) : (
                    <p className="mt-1 leading-6">Vuelve pronto para reservar.</p>
                  )}
                </div>
              ) : null}

              {canBook ? (
                <Button
                  className="mt-6"
                  fullWidth
                  href={bookingUrl}
                  onClick={() => {
                    trackCTAClick(`Contratar ${product.name}`, 'contratar cal.com')
                    trackBookingClick(product.name)
                  }}
                  rel="noreferrer"
                  rightIcon={<ExternalLink className="h-5 w-5" aria-hidden="true" />}
                  size="lg"
                  target="_blank"
                >
                  Elegir hora y pagar · {product.price}
                </Button>
              ) : contactEmail ? (
                <Button
                  className="mt-4"
                  fullWidth
                  href={`mailto:${contactEmail}?subject=${encodeURIComponent('Avísame cuando abra la agenda')}`}
                  leftIcon={<Mail className="h-5 w-5" aria-hidden="true" />}
                  onClick={() => trackCTAClick('Avisarme por email', 'contratar email')}
                  size="lg"
                  variant="outline"
                >
                  Avisarme por email
                </Button>
              ) : (
                <Button className="mt-6" disabled fullWidth size="lg">
                  Reserva no disponible todavía
                </Button>
              )}

              <p className="mt-4 text-sm leading-6 text-vetkathia-muted">
                Al reservar aceptas las condiciones del servicio y la política de
                privacidad.
              </p>
              <p className="flex flex-wrap gap-x-5 text-sm">
                <Link
                  className="inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline underline-offset-2"
                  to="/condiciones"
                >
                  Condiciones
                </Link>
                <Link
                  className="inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline underline-offset-2"
                  to="/privacidad"
                >
                  Privacidad
                </Link>
              </p>
            </article>
          </div>

          <div className="grid gap-8 lg:pt-4">
            <div>
              <h2 className="text-xl font-bold text-vetkathia-text">
                Si después necesitas un plan completo
              </h2>
              <p className="mt-2 leading-7 text-vetkathia-text/85">
                Solo si su caso lo requiere, te lo propongo tras la videocita.{' '}
                {valuationCreditNote} El {personalized.name} serían{' '}
                {personalized.extra} más y el {accompaniment.name},{' '}
                {accompaniment.extra} más.
              </p>
              <Link
                className="mt-2 inline-flex min-h-11 items-center font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-4 hover:text-vetkathia-text"
                onClick={() => trackCTAClick('Ver planes', 'contratar')}
                to="/planes"
              >
                Ver qué incluye cada plan
              </Link>
            </div>

            <p className="flex gap-3 border-l-2 border-vetkathia-primary pl-4 text-sm leading-6 text-vetkathia-text">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary-dark"
                aria-hidden="true"
              />
              No es una revisión gratuita previa. No sustituye urgencias, diagnóstico
              presencial ni el seguimiento de tu veterinario habitual.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
