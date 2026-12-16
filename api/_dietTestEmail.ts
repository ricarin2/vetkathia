import {
  type DietTestQuestion,
  type DietTestResult,
  dietTestSources,
} from '../src/data/dietTest.js'
import { valuationAmount } from '../src/data/plans.js'

/*
 * Email con el resultado del test que recibe quien lo hace (lo pide al dejar su email).
 * Solo el resultado, el porqué y las fuentes, más el enlace a la valoración que también
 * ve en la web. Nada de promociones: eso solo con la casilla de consejos.
 */

const colors = {
  background: '#fff9f6',
  border: '#eadbd2',
  muted: '#7a625c',
  primaryDark: '#be185d',
  text: '#3b2724',
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export type DietTestEmailInput = {
  bookingUrl: string
  contactEmail: string
  reasons: DietTestQuestion[]
  result: DietTestResult
  siteUrl: string
}

export function buildDietTestEmail({
  bookingUrl,
  contactEmail,
  reasons,
  result,
  siteUrl,
}: DietTestEmailInput) {
  const subject = `Tu resultado del test de alimentación: ${result.title}`

  const reasonsHtml = reasons.length
    ? `<h2 style="margin:28px 0 8px;font-size:17px;color:${colors.text}">Por qué lo decimos</h2>
       <ul style="margin:0;padding-left:20px;color:${colors.text};font-size:15px;line-height:24px">
         ${reasons
           .map(
             (reason) =>
               `<li style="margin:0 0 10px"><strong>${escapeHtml(reason.text)}</strong><br>${escapeHtml(reason.why)}</li>`,
           )
           .join('')}
       </ul>`
    : ''

  const sourcesHtml = dietTestSources
    .map(
      (source) =>
        `<li style="margin:0 0 6px"><a href="${source.href}" style="color:${colors.primaryDark}">${escapeHtml(source.label)}</a></li>`,
    )
    .join('')

  const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${colors.background};font-family:Inter,Helvetica,Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.background}">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px">
        <tr><td style="padding:32px 28px">
          <p style="margin:0;font-family:Georgia,serif;font-size:22px;color:${colors.primaryDark}">VetKathia</p>
          <p style="margin:20px 0 4px;font-size:14px;font-weight:600;color:${colors.muted}">Tu resultado del test</p>
          <h1 style="margin:0;font-size:28px;line-height:32px;font-weight:800;color:${colors.text}">${escapeHtml(result.title)}</h1>
          <p style="margin:12px 0 0;font-size:16px;line-height:26px;color:${colors.text}">${escapeHtml(result.text)}</p>
          ${reasonsHtml}
          <p style="margin:28px 0 12px;font-size:16px;line-height:24px;color:${colors.text}">
            Si quieres revisarlo con Kathia: <strong>Valoración Nutricional, 60&nbsp;min por videollamada, ${valuationAmount}&nbsp;€.</strong>
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:999px;background:${colors.primaryDark}">
            <a href="${bookingUrl}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none">Reservar valoración</a>
          </td></tr></table>
          <p style="margin:12px 0 0;font-size:14px;line-height:22px;color:${colors.muted}">
            ¿Dudas? Responde a este email y te contesto yo.
          </p>
          <hr style="margin:28px 0 20px;border:none;border-top:1px solid ${colors.border}">
          <p style="margin:0 0 8px;font-size:14px;font-weight:600;color:${colors.text}">En qué se basa el test</p>
          <ul style="margin:0;padding-left:20px;font-size:14px;line-height:22px">${sourcesHtml}</ul>
          <p style="margin:20px 0 0;font-size:13px;line-height:20px;color:${colors.muted}">
            Es orientativo: no sustituye la exploración de tu veterinario. Si los síntomas son repentinos o intensos, acude a tu veterinario o a urgencias.
          </p>
          <p style="margin:12px 0 0;font-size:12px;line-height:18px;color:${colors.muted}">
            Recibes este email porque has hecho el test en <a href="${siteUrl}/test-alimentacion" style="color:${colors.muted}">vetkathia.com</a> y nos has dejado tu dirección. Para que borremos tus datos, escribe a ${escapeHtml(contactEmail)}. <a href="${siteUrl}/privacidad" style="color:${colors.muted}">Privacidad</a>.
          </p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  const text = [
    `Tu resultado del test: ${result.title}`,
    '',
    result.text,
    ...(reasons.length
      ? ['', 'Por qué lo decimos:', ...reasons.map((reason) => `- ${reason.text} ${reason.why}`)]
      : []),
    '',
    `Valoración Nutricional (60 min por videollamada, ${valuationAmount} €): ${bookingUrl}`,
    '',
    'En qué se basa el test:',
    ...dietTestSources.map((source) => `- ${source.label}: ${source.href}`),
    '',
    'Es orientativo: no sustituye la exploración de tu veterinario. Si los síntomas son repentinos o intensos, acude a tu veterinario o a urgencias.',
    `Para que borremos tus datos, escribe a ${contactEmail}. Privacidad: ${siteUrl}/privacidad`,
  ].join('\n')

  return { html, subject, text }
}
