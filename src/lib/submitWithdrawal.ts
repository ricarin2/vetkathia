import type { WithdrawalStatement } from '../data/withdrawal'

export type WithdrawalReceipt = {
  /** El servidor de email ha aceptado el acuse de recibo. */
  ackSent: boolean
  /** Fecha y hora de presentación registradas por el servidor, en hora peninsular. */
  submittedAt: string
}

/**
 * Envía el desistimiento a /api/withdrawal. Lanza un error si el servidor no confirma
 * que ha quedado registrado: nunca se da por presentado sin esa respuesta.
 */
export async function submitWithdrawal(
  payload: WithdrawalStatement & { _gotcha: string },
): Promise<WithdrawalReceipt> {
  // En local (pnpm dev) no hay funciones de servidor: se simula el envío.
  if (import.meta.env.DEV) {
    await new Promise((resolve) => window.setTimeout(resolve, 600))
    return { ackSent: true, submittedAt: 'Simulación en local, sin enviar' }
  }

  const response = await fetch('/api/withdrawal', {
    body: JSON.stringify(payload),
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    method: 'POST',
  })
  const data = (await response.json().catch(() => ({}))) as Record<string, unknown>

  if (!response.ok || data.ok !== true || typeof data.submittedAt !== 'string') {
    throw new Error('No se ha podido registrar el desistimiento.')
  }

  return { ackSent: data.ackSent === true, submittedAt: data.submittedAt }
}
