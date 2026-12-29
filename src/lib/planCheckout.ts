import { pathologyPlans, plans } from '../data/plans'
import { getIntegrationStatus } from './integrations'

export type PlanKey = 'valuation' | 'personalized' | 'accompaniment'

export const planLabels: Record<PlanKey, string> = {
  accompaniment: 'Plan con Acompañamiento',
  personalized: 'Plan Personalizado',
  valuation: 'Valoración Nutricional',
}

export const planCtaLabels: Record<PlanKey, string> = {
  accompaniment: 'Contratar acompañamiento',
  personalized: 'Contratar plan personalizado',
  valuation: 'Contratar valoración nutricional',
}

const planKeysByName: Record<string, PlanKey> = {
  'Plan con Acompañamiento': 'accompaniment',
  'Plan Personalizado': 'personalized',
  'Valoración Nutricional': 'valuation',
}

export function getPlanKeyFromName(planName: string): PlanKey {
  return planKeysByName[planName] ?? 'valuation'
}

/**
 * Servicios que se pueden haber reservado antes del cuestionario. La clave es la del
 * enlace de cada evento de Cal.com: /solicitar-valoracion?plan=<clave>&source=calcom.
 */
export const bookedServices: { key: string; name: string }[] = [
  ...plans.map(({ key, name }) => ({ key, name })),
  ...pathologyPlans.map(({ key, name }) => ({ key, name: `Plan con ${name.toLowerCase()}` })),
]

export function getBookedService(planKey: string | null) {
  return bookedServices.find(({ key }) => key === planKey) ?? null
}

export function getBookedServiceKey(serviceName: string) {
  return bookedServices.find(({ name }) => name === serviceName)?.key ?? ''
}

export function isCheckoutConfigured() {
  return getIntegrationStatus().canAcceptPayments
}
