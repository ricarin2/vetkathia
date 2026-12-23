import type { IncomingMessage, ServerResponse } from 'node:http'

import {
  getWithdrawalSummary,
  validateWithdrawal,
  type WithdrawalStatement,
} from '../src/data/withdrawal.js'
import { buildWithdrawalAck, buildWithdrawalNotice } from './_withdrawalEmail.js'

/*
 * Desistimiento en línea (art. 106 bis de la Ley de consumidores).
 *
 * 1) Aviso a Kathia por Brevo y, si no está configurado o falla, por Formspree.
 *    Si no llega por ninguno de los dos, se responde con error: nunca un falso éxito.
 * 2) Acuse de recibo a la persona (Brevo) con el contenido, la fecha y la hora. Si falla,
 *    el desistimiento ya consta: se responde ackSent: false para que la web lo diga.
 *
 * No se comprueba aquí si está en plazo: se registra siempre y lo revisa Kathia.
 */

type RequestWithBody = IncomingMessage & { body?: unknown }

const defaultFormspreeEndpoint = 'https://formspree.io/f/mgayyqyl'
const senderName = 'Kathia · VetKathia'

function getEnv(name: string) {
  return process.env[name]?.trim() ?? ''
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>) {
  res.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  })
  res.end(JSON.stringify(payload))
}

async function readBody(req: RequestWithBody): Promise<Record<string, unknown>> {
  if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>

  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  const parsed: unknown = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
  return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {}
}

function text(value: unknown) {
  return typeof value === 'string' ? value.trim() : ''
}

function formatSubmittedAt(date: Date) {
  const day = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'Europe/Madrid' })
  const time = new Intl.DateTimeFormat('es-ES', { timeStyle: 'medium', timeZone: 'Europe/Madrid' })
  return `${day.format(date)}, ${time.format(date)} (hora peninsular española)`
}

type OutgoingEmail = {
  content: { html: string; subject: string; text: string }
  replyTo: { email: string; name: string }
  tag: string
  to: string
}

async function sendWithBrevo({ content, replyTo, tag, to }: OutgoingEmail) {
  const apiKey = getEnv('BREVO_API_KEY')
  const senderEmail = getEnv('BREVO_SENDER_EMAIL')
  if (!apiKey || !senderEmail) return false

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      body: JSON.stringify({
        htmlContent: content.html,
        replyTo,
        sender: { email: senderEmail, name: getEnv('BREVO_SENDER_NAME') || senderName },
        subject: content.subject,
        tags: [tag],
        textContent: content.text,
        to: [{ email: to }],
      }),
      headers: {
        accept: 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      method: 'POST',
    })
    if (!response.ok) console.error('Brevo no envió el email', tag, response.status)
    return response.ok
  } catch (error) {
    console.error('Error al conectar con Brevo', tag, error)
    return false
  }
}

async function notifyWithFormspree(statement: WithdrawalStatement, submittedAt: string) {
  const endpoint = getEnv('VITE_FORMSPREE_ENDPOINT') || defaultFormspreeEndpoint
  const summary = Object.fromEntries(
    getWithdrawalSummary(statement).map(({ label, value }) => [label, value]),
  )

  try {
    const response = await fetch(endpoint, {
      body: JSON.stringify({
        ...summary,
        _subject: `Desistimiento: ${statement.name}`,
        email: statement.email,
        'Presentado el': submittedAt,
        origen: 'Desistir del contrato aquí',
      }),
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      method: 'POST',
    })
    if (!response.ok) console.error('Formspree no guardó el desistimiento', response.status)
    return response.ok
  } catch (error) {
    console.error('Error al conectar con Formspree', error)
    return false
  }
}

export default async function handler(req: RequestWithBody, res: ServerResponse) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Método no permitido.' })
    return
  }

  let body: Record<string, unknown>
  try {
    body = await readBody(req)
  } catch {
    sendJson(res, 400, { error: 'Datos no válidos.' })
    return
  }

  const statement: WithdrawalStatement = {
    contractDate: text(body.contractDate),
    email: text(body.email),
    name: text(body.name),
    service: text(body.service),
  }

  // Campo trampa para bots. Se responde con error, no con un «ok» falso: si lo rellenara
  // el navegador de una persona, tiene que saber que su desistimiento no ha quedado registrado.
  if (text(body._gotcha) || Object.keys(validateWithdrawal(statement)).length) {
    sendJson(res, 400, { error: 'Revisa los datos.' })
    return
  }

  const submittedAt = formatSubmittedAt(new Date())
  const siteUrl = (getEnv('SITE_URL') || getEnv('VITE_SITE_URL') || 'https://www.vetkathia.com').replace(/\/$/, '')
  const contactEmail = getEnv('CONTACT_EMAIL') || getEnv('VITE_CONTACT_EMAIL') || 'hola@vetkathia.com'

  const registered =
    (await sendWithBrevo({
      content: buildWithdrawalNotice(statement, submittedAt),
      replyTo: { email: statement.email, name: statement.name },
      tag: 'desistimiento-aviso',
      to: contactEmail,
    })) || (await notifyWithFormspree(statement, submittedAt))

  if (!registered) {
    sendJson(res, 502, { error: 'No se ha podido registrar.' })
    return
  }

  const ackSent = await sendWithBrevo({
    content: buildWithdrawalAck(statement, submittedAt, siteUrl),
    replyTo: { email: contactEmail, name: senderName },
    tag: 'desistimiento-acuse',
    to: statement.email,
  })

  sendJson(res, 200, { ackSent, ok: true, submittedAt })
}
