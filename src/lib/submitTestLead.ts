export type TestLeadPayload = {
  _gotcha: string
  answers: string
  email: string
  marketingConsent: boolean
  result: string
  whatsapp: string
}

/**
 * Envía el contacto del test a /api/test-lead (Brevo, con Formspree de respaldo).
 * Lanza un error si no se ha guardado: nunca se da por enviado sin respuesta correcta.
 */
export async function submitTestLead(payload: TestLeadPayload) {
  // En local (pnpm dev) no hay funciones de servidor: se simula el envío.
  if (import.meta.env.DEV) {
    await new Promise((resolve) => window.setTimeout(resolve, 600))
    return
  }

  const response = await fetch('/api/test-lead', {
    body: JSON.stringify(payload),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    method: 'POST',
  })

  if (!response.ok) {
    throw new Error('No se ha podido guardar.')
  }
}
