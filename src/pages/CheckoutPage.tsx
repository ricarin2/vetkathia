import { AlertTriangle, ExternalLink, Mail } from 'lucide-react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Button } from '../components/ui'
import { trackCTAClick } from '../lib/analytics'
import { getIntegrationStatus, integrations } from '../lib/integrations'

const nextSteps = [
  'Eliges día y hora de la videollamada de 60 minutos en Cal.com.',
  'Pagas allí mismo con PayPal. VetKathia no recibe tus datos de pago.',
  'Te llega el acceso al cuestionario para que prepare la cita.',
]

export function CheckoutPage() {
  const integrationStatus = getIntegrationStatus()
  // La reserva solo se habilita con Cal.com configurado y las legales listas.
  const canBook = integrationStatus.calComConfigured && integrationStatus.legalReady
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
              Reserva tu valoración nutricional
            </h1>
            <p className="mt-4 max-w-xl text-[1.05rem] leading-7 text-vetkathia-text/85 sm:text-lg sm:leading-8">
              Una videocita de 60&nbsp;minutos para revisar la alimentación de tu
              perro o gato con criterio veterinario.
            </p>

            {/* Ficha de reserva: precio, pasos y botón, lo primero en móvil */}
            <article className="mt-7 rounded-[1.75rem] bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl font-bold text-vetkathia-text sm:text-2xl">
                  Valoración Nutricional
                </h2>
                <p className="font-sans text-[2.5rem] font-extrabold leading-none tabular-nums tracking-[-0.035em] text-vetkathia-text">
                  59&nbsp;€
                </p>
              </div>

              <ol className="mt-5 border-t border-vetkathia-text/80">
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
                  href={integrations.calComBookingUrl}
                  onClick={() =>
                    trackCTAClick('Reservar valoración inicial', 'contratar cal.com')
                  }
                  rel="noreferrer"
                  rightIcon={<ExternalLink className="h-5 w-5" aria-hidden="true" />}
                  size="lg"
                  target="_blank"
                >
                  Elegir hora y pagar · 59&nbsp;€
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
                Solo si tu caso lo requiere, te lo recomiendo tras la videocita. Los
                59&nbsp;€ de la valoración se descuentan del total.
              </p>
              <dl className="mt-4 border-t border-vetkathia-text/80">
                {[
                  ['Plan Personalizado · 89 € total', '+30 €'],
                  ['Con Acompañamiento · 129 € total', '+70 €'],
                ].map(([label, value]) => (
                  <div
                    className="flex items-baseline justify-between gap-4 border-b border-vetkathia-border py-3"
                    key={label}
                  >
                    <dt className="text-sm text-vetkathia-muted">{label}</dt>
                    <dd className="font-semibold text-vetkathia-text">{value}</dd>
                  </div>
                ))}
              </dl>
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
