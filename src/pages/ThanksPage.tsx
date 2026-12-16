import { CheckCircle2 } from 'lucide-react'
import { useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Button } from '../components/ui'
import { trackCTAClick, trackThankYouView } from '../lib/analytics'
import { integrations } from '../lib/integrations'
import { getSelectedPlan } from '../lib/planCheckout'
import { BookingButton } from '../components/common/BookingButton'
import { valuationPrice } from '../data/plans'

const nextSteps = [
  'Comprueba que lo has enviado al menos 24 horas antes de tu cita.',
  'Si tienes análisis o informes, envíamelos por email a hola@vetkathia.com o por WhatsApp antes de la cita.',
  'Validaré la reserva antes de revisar el caso.',
  'Si falta algún dato o hace falta atención presencial, te lo diré con claridad.',
]

export function ThanksPage() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const selectedPlan = getSelectedPlan(searchParams.get('plan'))
  // Solo se confirma el envío si llegamos desde un envío correcto del cuestionario.
  const wasSent = Boolean(
    (location.state as { questionnaireSent?: boolean } | null)?.questionnaireSent,
  )

  useEffect(() => {
    if (!wasSent) return
    trackThankYouView({
      planKey: selectedPlan ?? undefined,
    })
  }, [selectedPlan, wasSent])

  return (
    <>
      <SEOHead
        canonicalPath="/gracias"
        description="Cuestionario recibido en VetKathia. Revisaré la información enviada para preparar la valoración."
        noindex
        title={wasSent ? 'Cuestionario recibido | VetKathia' : 'Cuestionario nutricional | VetKathia'}
      />

      <section className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
        <div className="mx-auto max-w-3xl">
          {wasSent ? (
            <>
              <CheckCircle2
                className="h-10 w-10 text-vetkathia-primary-dark"
                aria-hidden="true"
              />
              <h1 className="mt-4 font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.25rem]">
                Cuestionario recibido
              </h1>
              <p className="mt-4 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
                Gracias. Con esta información prepararé tu valoración nutricional.
              </p>

              <h2 className="mt-10 text-xl font-bold text-vetkathia-text">Qué pasa ahora</h2>
              <ol className="mt-3 border-t border-vetkathia-text/80">
                {nextSteps.map((step, index) => (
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

              <p className="mt-8 border-l-2 border-vetkathia-primary pl-4 text-sm leading-6 text-vetkathia-text">
                Si tu animal tiene síntomas graves, no esperes a la cita: contacta con
                tu veterinario habitual o con un servicio de urgencias.
              </p>

              <Button
                className="mt-8 w-full sm:w-auto"
                onClick={() => trackCTAClick('Volver al inicio', 'gracias')}
                size="lg"
                to="/"
              >
                Volver al inicio
              </Button>
            </>
          ) : (
            <>
              <h1 className="font-sans text-[2.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-vetkathia-text sm:text-[3.25rem]">
                Cuestionario nutricional
              </h1>
              <p className="mt-4 text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
                Aquí no consta ningún cuestionario enviado. Si ya reservaste y aún
                no lo has rellenado, escríbeme a{' '}
                <a
                  className="font-semibold text-vetkathia-primary-dark underline decoration-1 underline-offset-2"
                  href={`mailto:${integrations.contactEmail}`}
                >
                  {integrations.contactEmail}
                </a>{' '}
                y te lo envío.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <BookingButton
                  onClick={() => trackCTAClick('Reservar valoración inicial', 'gracias sin envío')}
                  size="lg"
                >
                  Reservar valoración · {valuationPrice}
                </BookingButton>
                <Button
                  onClick={() => trackCTAClick('Volver al inicio', 'gracias sin envío')}
                  size="lg"
                  to="/"
                  variant="outline"
                >
                  Volver al inicio
                </Button>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  )
}
