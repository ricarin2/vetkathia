import {
  getWithdrawalSummary,
  withdrawalDeclaration,
  type WithdrawalStatement,
} from '../src/data/withdrawal.js'

/*
 * Emails del desistimiento en línea: el acuse de recibo que exige la ley (contenido de la
 * declaración, fecha y hora de presentación) y el aviso a Kathia. Sin nada comercial.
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

type EmailContent = {
  closing: string[]
  heading: string
  intro: string
  statement: WithdrawalStatement
  subject: string
  submittedAt: string
}

function buildEmail({ closing, heading, intro, statement, subject, submittedAt }: EmailContent) {
  const rows = [
    ...getWithdrawalSummary(statement),
    { label: 'Presentado el', value: submittedAt },
  ]

  const html = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${colors.background};font-family:Inter,Helvetica,Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${colors.background}">
    <tr><td align="center" style="padding:24px 12px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px">
        <tr><td style="padding:32px 28px">
          <p style="margin:0;font-family:Georgia,serif;font-size:22px;color:${colors.primaryDark}">VetKathia</p>
          <h1 style="margin:20px 0 0;font-size:26px;line-height:32px;font-weight:800;color:${colors.text}">${escapeHtml(heading)}</h1>
          <p style="margin:12px 0 0;font-size:16px;line-height:26px;color:${colors.text}">${escapeHtml(intro)}</p>
          <p style="margin:24px 0 8px;font-size:16px;line-height:26px;color:${colors.text}">«${escapeHtml(withdrawalDeclaration)}»</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${colors.text}">
            ${rows
              .map(
                (row) =>
                  `<tr><td style="padding:12px 0;border-bottom:1px solid ${colors.border};font-size:16px;line-height:24px;color:${colors.text}"><span style="font-size:14px;color:${colors.muted}">${escapeHtml(row.label)}</span><br><strong>${escapeHtml(row.value)}</strong></td></tr>`,
              )
              .join('')}
          </table>
          ${closing
            .map(
              (paragraph) =>
                `<p style="margin:20px 0 0;font-size:15px;line-height:24px;color:${colors.text}">${escapeHtml(paragraph)}</p>`,
            )
            .join('')}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`

  const text = [
    heading,
    '',
    intro,
    '',
    `«${withdrawalDeclaration}»`,
    '',
    ...rows.map((row) => `${row.label}: ${row.value}`),
    ...closing.flatMap((paragraph) => ['', paragraph]),
  ].join('\n')

  return { html, subject, text }
}

/** Acuse de recibo para la persona que desiste. */
export function buildWithdrawalAck(statement: WithdrawalStatement, submittedAt: string, siteUrl: string) {
  return buildEmail({
    closing: [
      'Kathia te escribirá a este email con el importe que te corresponde. La devolución se hace en un máximo de 14 días naturales desde hoy, con el mismo medio de pago y sin gastos para ti.',
      `Cómo se calcula está en las condiciones: ${siteUrl}/condiciones#derecho-de-desistimiento`,
      'Guarda este email como justificante. Si no has sido tú o hay algún dato mal, responde a este mensaje.',
    ],
    heading: 'Hemos recibido tu desistimiento',
    intro: 'Este es el acuse de recibo, con el contenido de lo que nos has comunicado y la fecha y la hora.',
    statement,
    subject: 'Acuse de recibo de tu desistimiento | VetKathia',
    submittedAt,
  })
}

/** Aviso para Kathia, con lo que tiene que hacer. */
export function buildWithdrawalNotice(statement: WithdrawalStatement, submittedAt: string) {
  return buildEmail({
    closing: [
      'Qué hacer: 1) busca la reserva en Cal.com con ese email y comprueba la fecha de pago (el plazo es de 14 días naturales); 2) si tiene una cita pendiente, cancélala; 3) escríbele con el importe que le corresponde; 4) haz la devolución en un máximo de 14 días naturales desde hoy, con el mismo medio de pago.',
      'La web intenta enviarle un acuse de recibo automático. Si respondes a este email, le escribes directamente a esa persona.',
    ],
    heading: 'Un cliente desiste del contrato',
    intro: 'Ha llegado por la página «Desistir del contrato aquí» de la web.',
    statement,
    subject: `Desistimiento: ${statement.name}`,
    submittedAt,
  })
}
