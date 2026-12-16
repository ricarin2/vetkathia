import type { AssessmentFormValues } from './assessmentSchema'
import { getIntegrationStatus, integrations } from './integrations'

const submitDelayMs = 650

// Nadie rellena los 4 pasos del cuestionario en menos de esto: un envío más
// rápido es casi seguro un bot. Se avisa en vez de descartarlo en silencio.
const minFillTimeMs = 5000

export type AssessmentSpamChecks = {
  /** Valor del campo trampa `_gotcha` (oculto: una persona lo deja vacío). */
  honeypot: string
  /** Momento (ms) de la primera interacción con el formulario; 0 si no se conoce. */
  startedAt: number
}

export async function submitAssessment(
  values: AssessmentFormValues,
  spamChecks: AssessmentSpamChecks = { honeypot: '', startedAt: 0 },
) {
  const integrationStatus = getIntegrationStatus()
  const endpoint = integrations.formEndpoint

  if (spamChecks.startedAt && Date.now() - spamChecks.startedAt < minFillTimeMs) {
    throw new Error(
      'Parece que el envío ha sido demasiado rápido. Revisa las respuestas y vuelve a enviarlo.',
    )
  }

  if (!integrationStatus.formConfigured) {
    if (!import.meta.env.DEV) {
      throw new Error(
        'Ahora mismo no puedo recibir el cuestionario por aquí. No se ha enviado nada.',
      )
    }

    await new Promise((resolve) => window.setTimeout(resolve, submitDelayMs))
    return
  }

  const response = await fetch(endpoint, {
    body: JSON.stringify({
      ...values,
      // Campo trampa de Formspree: si llega con valor, Formspree lo descarta.
      _gotcha: spamChecks.honeypot,
      submittedAt: new Date().toISOString(),
      source: 'VetKathia web',
    }),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('No se pudo enviar el cuestionario.')
  }
}
