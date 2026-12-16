import type { IncomingMessage, ServerResponse } from 'node:http'

/*
 * Guarda el contacto que deja quien hace el test gratuito.
 *
 * 1) Brevo, si están BREVO_API_KEY y BREVO_LIST_ID (la clave solo vive en el servidor).
 *    Quien marca la casilla de consejos entra además en BREVO_MARKETING_LIST_ID.
 * 2) Si Brevo no está configurado o falla, Formspree como respaldo, para no perder el contacto.
 *
 * Nunca responde «ok» si no se ha guardado en ninguno de los dos.
 */

type RequestWithBody = IncomingMessage & { body?: unknown }

type LeadBody = {
  _gotcha?: unknown
  answers?: unknown
  email?: unknown
  marketingConsent?: unknown
  result?: unknown
  whatsapp?: unknown
}

type Lead = {
  answers: string
  email: string
  marketingConsent: boolean
  result: string
  submittedAt: string
  whatsapp: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const defaultFormspreeEndpoint = 'https://formspree.io/f/mgayyqyl'

function getEnv(name: string) {
  return process.env[name]?.trim() ?? ''
}

function sendJson(res: ServerResponse, statusCode: number, payload: Record<string, unknown>) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(payload))
}

async function readBody(req: RequestWithBody): Promise<LeadBody> {
  if (req.body && typeof req.body === 'object') return req.body as LeadBody

  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? (JSON.parse(raw) as LeadBody) : {}
}

function text(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function parseLead(body: LeadBody): Lead | null {
  const email = text(body.email, 254).toLowerCase()
  if (!emailPattern.test(email)) return null

  const whatsapp = text(body.whatsapp, 20).replace(/[^\d+]/g, '')
  if (whatsapp && whatsapp.replace(/\D/g, '').length < 9) return null

  return {
    answers: text(body.answers, 600),
    email,
    marketingConsent: body.marketingConsent === true,
    result: text(body.result, 80),
    submittedAt: new Date().toISOString(),
    whatsapp,
  }
}

function listId(name: string) {
  const id = Number.parseInt(getEnv(name), 10)
  return Number.isFinite(id) && id > 0 ? id : null
}

async function saveToBrevo(lead: Lead) {
  const apiKey = getEnv('BREVO_API_KEY')
  const mainList = listId('BREVO_LIST_ID')
  if (!apiKey || !mainList) return false

  const marketingList = listId('BREVO_MARKETING_LIST_ID')
  const listIds = lead.marketingConsent && marketingList ? [mainList, marketingList] : [mainList]
  // Atributos propios que hay que crear en Brevo (Contactos > Configuración > Atributos).
  const attributes = {
    ACEPTA_CONSEJOS: lead.marketingConsent,
    FECHA_TEST: lead.submittedAt.slice(0, 10),
    RESPUESTAS_TEST: lead.answers,
    RESULTADO_TEST: lead.result,
    WHATSAPP_TEST: lead.whatsapp,
  }

  const send = (withAttributes: boolean) =>
    fetch('https://api.brevo.com/v3/contacts', {
      body: JSON.stringify({
        ...(withAttributes ? { attributes } : {}),
        email: lead.email,
        listIds,
        updateEnabled: true,
      }),
      headers: {
        accept: 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      method: 'POST',
    })

  try {
    let response = await send(true)
    // Si falta algún atributo en la cuenta de Brevo, guarda al menos el email en la lista.
    if (response.status === 400) response = await send(false)
    if (!response.ok) {
      console.error('Brevo no guardó el contacto del test', response.status)
      return false
    }
    return true
  } catch (error) {
    console.error('Error al conectar con Brevo', error)
    return false
  }
}

async function saveToFormspree(lead: Lead) {
  const endpoint =
    getEnv('FORMSPREE_TEST_ENDPOINT') || getEnv('VITE_FORMSPREE_ENDPOINT') || defaultFormspreeEndpoint

  try {
    const response = await fetch(endpoint, {
      body: JSON.stringify({
        _subject: 'Nuevo contacto del test de alimentación',
        aceptaConsejos: lead.marketingConsent ? 'Sí' : 'No',
        email: lead.email,
        fecha: lead.submittedAt,
        origen: 'Test de alimentación',
        respuestas: lead.answers,
        resultado: lead.result,
        whatsapp: lead.whatsapp || 'No indicado',
      }),
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      method: 'POST',
    })
    if (!response.ok) console.error('Formspree no guardó el contacto del test', response.status)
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

  let body: LeadBody
  try {
    body = await readBody(req)
  } catch {
    sendJson(res, 400, { error: 'Datos no válidos.' })
    return
  }

  // Campo trampa para bots: si viene relleno, se responde ok sin guardar nada.
  if (text(body._gotcha, 200)) {
    sendJson(res, 200, { ok: true })
    return
  }

  const lead = parseLead(body)
  if (!lead) {
    sendJson(res, 400, { error: 'Revisa el email y el WhatsApp.' })
    return
  }

  const saved = (await saveToBrevo(lead)) || (await saveToFormspree(lead))
  if (!saved) {
    sendJson(res, 502, { error: 'No se ha podido guardar.' })
    return
  }

  sendJson(res, 200, { ok: true })
}
