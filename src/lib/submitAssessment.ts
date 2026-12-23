import { symptomOptions } from '../data/assessment'
import { phoneCountries } from '../data/phoneCountries'
import type { AssessmentFormValues } from './assessmentSchema'
import { getIntegrationStatus, integrations } from './integrations'

const submitDelayMs = 650

// Nadie rellena los 5 pasos del cuestionario en menos de esto: un envío más
// rápido es casi seguro un bot. Se avisa en vez de descartarlo en silencio.
const minFillTimeMs = 5000

export type AssessmentSpamChecks = {
  /** Valor del campo trampa `_gotcha` (oculto: una persona lo deja vacío). */
  honeypot: string
  /** Momento (ms) de la primera interacción con el formulario; 0 si no se conoce. */
  startedAt: number
}

/** Une prefijo y número; si la persona ya escribió el prefijo (+ o 00), no lo repite. */
function withPhonePrefix(phone: string, country?: string) {
  if (/^(\+|00)/.test(phone)) return phone

  const prefix = phoneCountries.find(({ code }) => code === country)?.prefix
  return prefix ? `${prefix} ${phone}` : phone
}

/**
 * Deja solo lo que la persona ve al enviar: quita los detalles de preguntas que
 * cambió a «No» y une cada síntoma con su explicación en una sola línea.
 */
function toPayload({ phoneCountry, symptomDetails, ...values }: AssessmentFormValues) {
  const onlyIf = (condition: boolean, value?: string) => (condition ? value : '')

  return {
    ...values,
    activityTime: onlyIf(values.activity === 'sí', values.activityTime),
    activityType: onlyIf(values.activity === 'sí', values.activityType),
    amountMethod: onlyIf(values.controlsAmount === 'sí', values.amountMethod),
    currentFoodOther: onlyIf(values.currentFood === 'Otra', values.currentFoodOther),
    diagnosticConditions: onlyIf(
      values.hasDiagnosis === 'sí',
      values.diagnosticConditions,
    ),
    homeOther: onlyIf(values.home === 'Otro', values.homeOther),
    idealWeight: onlyIf(values.knowsIdealWeight === 'sí', values.idealWeight),
    medication: onlyIf(values.hasMedication === 'sí', values.medication),
    otherAnimals: onlyIf(values.livesWithAnimals === 'sí', values.otherAnimals),
    phone: withPhonePrefix(values.phone, phoneCountry),
    recentBloodworkDetails: onlyIf(
      values.recentBloodwork === 'sí',
      values.recentBloodworkDetails,
    ),
    symptoms: symptomOptions
      .filter(({ label }) => values.symptoms?.includes(label))
      .map(({ id, label }) => {
        const detail = symptomDetails?.[id]
        return detail ? `${label}: ${detail}` : label
      }),
  }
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
      ...toPayload(values),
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
