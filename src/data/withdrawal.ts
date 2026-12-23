import { pathologyPlans, plans, reviewOffer } from './plans.js'

/*
 * Función de desistimiento en línea (art. 106 bis del texto refundido de la Ley de
 * consumidores, obligatoria desde el 25/01/2027). La ley fija los dos textos de los
 * botones: no los cambies ni añadas pasos o datos que no sean necesarios.
 */
export const withdrawalPath = '/desistir'
export const withdrawalLinkLabel = 'Desistir del contrato aquí'
export const withdrawalConfirmLabel = 'Confirmar desistimiento'

export const withdrawalServices: string[] = [
  ...plans.map((plan) => plan.name),
  ...pathologyPlans.map((plan) => plan.name),
  reviewOffer.name,
  'Otro o no lo recuerdo',
]

export type WithdrawalStatement = {
  /** Fecha de contratación (AAAA-MM-DD). Opcional: vacía si la persona no la recuerda. */
  contractDate: string
  email: string
  name: string
  service: string
}

export type WithdrawalField = keyof WithdrawalStatement

export const withdrawalLimits = { email: 254, name: 120 }

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const date = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value)
}

/** Mismas comprobaciones en la página y en el servidor. */
export function validateWithdrawal(statement: WithdrawalStatement) {
  const errors: Partial<Record<WithdrawalField, string>> = {}
  const { contractDate, email, name, service } = statement

  // Sin enlaces en el nombre: el acuse se envía al email indicado y no debe servir para spam.
  if (!name || name.length > withdrawalLimits.name || /https?:|www\.|[<>\r\n]/i.test(name)) {
    errors.name = 'Escribe tu nombre y apellidos.'
  }
  if (!emailPattern.test(email) || email.length > withdrawalLimits.email) {
    errors.email = 'Revisa el email: ahí te enviamos el acuse de recibo.'
  }
  if (!withdrawalServices.includes(service)) {
    errors.service = 'Elige el servicio que contrataste.'
  }
  if (contractDate && !isValidDate(contractDate)) {
    errors.contractDate = 'Revisa la fecha o déjala vacía.'
  }

  return errors
}

export function formatContractDate(value: string) {
  return value ? value.split('-').reverse().join('/') : 'No indicada'
}

/** Contenido de la declaración: lo que se revisa, se envía y se copia en el acuse. */
export function getWithdrawalSummary(statement: WithdrawalStatement) {
  return [
    { label: 'Nombre', value: statement.name },
    { label: 'Email', value: statement.email },
    { label: 'Servicio contratado', value: statement.service },
    { label: 'Fecha en que lo contrataste', value: formatContractDate(statement.contractDate) },
  ]
}

export const withdrawalDeclaration =
  'Comunico que desisto de mi contrato de prestación del siguiente servicio con Kathia Sovero Silva Santisteban (VetKathia).'
