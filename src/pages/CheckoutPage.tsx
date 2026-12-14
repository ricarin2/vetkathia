import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router'

import { SEOHead } from '../components/common/SEOHead'
import { Badge, Button, Card, Container, Section } from '../components/ui'
import { trackCTAClick } from '../lib/analytics'
import { getIntegrationStatus, integrations } from '../lib/integrations'

const nextSteps = [
  {
    Icon: CalendarClock,
    label: 'Elige el horario de tu videollamada de 60 minutos.',
  },
  {
    Icon: ShieldCheck,
    label: 'Completa el pago seguro con PayPal dentro de Cal.com.',
  },
  {
    Icon: ClipboardList,
    label: 'Después recibirás el acceso al cuestionario nutricional.',
  },
]

export function CheckoutPage() {
  const integrationStatus = getIntegrationStatus()
  const canBook = integrationStatus.calComConfigured && integrationStatus.legalReady

  return (
    <>
      <SEOHead
        canonicalPath="/contratar"
        description="Reserva una valoración nutricional veterinaria online de 60 minutos para tu perro o gato."
        noindex
        title="Reservar valoración nutricional | VetKathia"
      />

      <Section className="pb-10 pt-10 sm:pt-14 lg:pt-18">
        <Container size="md">
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="soft">Primer paso</Badge>
            <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text sm:text-5xl lg:text-6xl">
              Reserva tu valoración nutricional inicial
            </h1>
            <p className="mt-6 text-lg leading-8 text-vetkathia-muted">
              Empieza con una videocita online de 60 minutos para revisar la
              alimentación de tu perro o gato con contexto y criterio veterinario.
            </p>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:items-start">
            <div className="grid gap-5">
              <Card className="border-vetkathia-border/80 bg-white/94 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-vetkathia-primary-dark">
                      Valoración Nutricional
                    </p>
                    <h2 className="mt-2 font-sans text-3xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text">
                      Videocita inicial de 60 minutos
                    </h2>
                  </div>
                  <p className="shrink-0 whitespace-nowrap font-sans text-5xl font-extrabold tabular-nums tracking-[-0.03em] leading-none text-vetkathia-primary-dark">
                    59 €
                  </p>
                </div>
                <ul className="mt-6 grid gap-3">
                  {[
                    'Pago previo con PayPal dentro de Cal.com.',
                    'Cuestionario nutricional posterior a la reserva.',
                    'Orientación profesional sobre el punto de partida.',
                  ].map((item) => (
                    <li className="flex gap-3" key={item}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-vetkathia-primary" aria-hidden="true" />
                      <span className="leading-6 text-vetkathia-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="border-vetkathia-border/80 bg-white/90 shadow-card">
                <h2 className="font-sans text-2xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text">
                  Si después necesitas un plan completo
                </h2>
                <p className="mt-3 leading-7 text-vetkathia-muted">
                  Tras la valoración, si el caso lo requiere, Kathia puede
                  recomendarte un Plan Personalizado o Acompañamiento. Los 59 €
                  de la valoración se descuentan del precio total.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-vetkathia-border bg-vetkathia-background/72 p-4">
                    <p className="font-semibold text-vetkathia-text">Plan Personalizado</p>
                    <p className="mt-1 text-sm leading-6 text-vetkathia-muted">
                      Total 89 € · después de la valoración, 30 € adicionales.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-vetkathia-border bg-vetkathia-background/72 p-4">
                    <p className="font-semibold text-vetkathia-text">Plan con Acompañamiento</p>
                    <p className="mt-1 text-sm leading-6 text-vetkathia-muted">
                      Total 129 € · después de la valoración, 70 € adicionales.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="border-vetkathia-primary/30 bg-vetkathia-surface/80 shadow-none">
                <div className="flex gap-3">
                  <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-vetkathia-primary-dark" aria-hidden="true" />
                  <p className="text-sm leading-6 text-vetkathia-text">
                    No es una revisión gratuita previa. Este servicio no sustituye
                    urgencias veterinarias, diagnóstico presencial ni el seguimiento
                    clínico habitual en casos complejos.
                  </p>
                </div>
              </Card>
            </div>

            <Card className="border-vetkathia-primary/35 bg-white/94 shadow-soft" tone="highlight">
              <h2 className="font-sans text-2xl font-extrabold tracking-[-0.03em] leading-tight text-vetkathia-text">
                Cómo reservar
              </h2>
              <ol className="mt-5 grid gap-4">
                {nextSteps.map(({ Icon, label }, index) => (
                  <li className="flex gap-3" key={label}>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-vetkathia-surface text-sm font-bold text-vetkathia-primary-dark">
                      {index + 1}
                    </span>
                    <div>
                      <Icon className="h-4 w-4 text-vetkathia-primary" aria-hidden="true" />
                      <p className="mt-1 text-sm leading-6 text-vetkathia-muted">{label}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="mt-6 text-sm leading-6 text-vetkathia-muted">
                Al continuar abrirás Cal.com, donde eliges horario y completas
                el pago. VetKathia no recibe datos de pago.
              </p>
              <p className="mt-3 text-sm leading-6 text-vetkathia-muted">
                Al reservar aceptas las <Link className="font-semibold text-vetkathia-primary-dark underline-offset-4 hover:underline" to="/condiciones">condiciones del servicio</Link> y la <Link className="font-semibold text-vetkathia-primary-dark underline-offset-4 hover:underline" to="/privacidad">política de privacidad</Link>.
              </p>

              {!integrationStatus.calComConfigured ? (
                <p className="mt-5 rounded-2xl border border-vetkathia-primary/30 bg-vetkathia-surface px-4 py-3 text-sm font-semibold leading-6 text-vetkathia-primary-dark">
                  La agenda online está preparándose. Vuelve pronto para reservar.
                </p>
              ) : !integrationStatus.legalReady ? (
                <p className="mt-5 rounded-2xl border border-vetkathia-primary/30 bg-vetkathia-surface px-4 py-3 text-sm font-semibold leading-6 text-vetkathia-primary-dark">
                  La reserva online se activará tras completar la revisión de los textos legales.
                </p>
              ) : null}

              <Button
                className="mt-6"
                disabled={!canBook}
                fullWidth
                href={integrations.calComBookingUrl}
                onClick={() => trackCTAClick('Reservar valoración inicial', 'contratar cal.com')}
                rightIcon={<ExternalLink className="h-5 w-5" aria-hidden="true" />}
                size="lg"
                target="_blank"
                rel="noreferrer"
              >
                Reservar valoración inicial
              </Button>
              <Button className="mt-3" fullWidth onClick={() => trackCTAClick('Ver planes', 'contratar')} to="/planes" variant="outline">
                Ver los planes completos
              </Button>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  )
}
