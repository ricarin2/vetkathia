import type { FieldErrors, Resolver } from 'react-hook-form'
import { z } from 'zod'

const requiredText = (message: string) => z.string().trim().min(1, message)

export const assessmentSchema = z.object({
  additionalComments: z.string().trim().optional(),
  activity: z.string().trim().optional(),
  activityTime: z.string().trim().optional(),
  activityType: z.string().trim().optional(),
  amountMethod: z.string().trim().optional(),
  birthDate: z.string().trim().optional(),
  controlsAmount: z.string().trim().optional(),
  currentFoodOther: z.string().trim().optional(),
  foodBrand: z.string().trim().optional(),
  hasDiagnosis: requiredText('Indica si tiene patologías diagnosticadas.'),
  hasMedication: requiredText('Indica si toma medicación.'),
  home: z.string().trim().optional(),
  homeOther: z.string().trim().optional(),
  idealWeight: z.string().trim().optional(),
  knowsIdealWeight: z.string().trim().optional(),
  livesWithAnimals: z.string().trim().optional(),
  mealsPerDay: z.string().trim().optional(),
  microchip: z.string().trim().optional(),
  otherAnimals: z.string().trim().optional(),
  recentBloodworkDetails: z.string().trim().optional(),
  sex: z.string().trim().optional(),
  treats: z.string().trim().optional(),
  mealTimes: z.array(z.string()).optional(),
  age: requiredText('Indica la edad aproximada.'),
  cityCountry: z.string().trim().optional(),
  calendlyScheduled: z
    .union([z.boolean(), z.literal('false'), z.literal('true')])
    .optional()
    .transform((value) => value === true || value === 'true'),
  checkoutPlan: z.string().trim().optional(),
  current_path: z.string().trim().optional(),
  currentFood: requiredText('Selecciona la alimentación actual.'),
  diagnosticConditions: z.string().trim().optional(),
  email: z
    .string()
    .trim()
    .min(1, 'Indica tu email.')
    .email('Introduce un email válido.'),
  fbclid: z.string().trim().optional(),
  first_touch_landing_page: z.string().trim().optional(),
  first_touch_referrer: z.string().trim().optional(),
  first_touch_timestamp: z.string().trim().optional(),
  gbraid: z.string().trim().optional(),
  gclid: z.string().trim().optional(),
  mainReason: requiredText('Selecciona el motivo principal.'),
  landing_page: z.string().trim().optional(),
  last_touch_landing_page: z.string().trim().optional(),
  last_touch_timestamp: z.string().trim().optional(),
  medication: z.string().trim().optional(),
  msclkid: z.string().trim().optional(),
  objective: requiredText('Selecciona el objetivo del cuestionario.'),
  petName: requiredText('Indica el nombre del animal.'),
  phone: requiredText('Indica tu teléfono.').min(
    6,
    'Introduce un teléfono válido.',
  ),
  phoneCountry: z.string().trim().optional(),
  privacyAccepted: z.boolean().refine((value) => value, {
    message: 'Debes aceptar la política de privacidad.',
  }),
  recentBloodwork: requiredText('Indica si le han hecho alguna prueba reciente.'),
  referrer: z.string().trim().optional(),
  selectedPlan: z.string().trim().optional(),
  stripeSessionId: z.string().trim().optional(),
  ttclid: z.string().trim().optional(),
  breed: z.string().trim().optional(),
  neutered: z.string().trim().optional(),
  name: requiredText('Indica tu nombre.'),
  species: requiredText('Selecciona si es perro o gato.'),
  symptomDetails: z.record(z.string(), z.string().trim().optional()).optional(),
  symptoms: z.array(z.string()).optional(),
  urgencyAccepted: z.boolean().refine((value) => value, {
    message: 'Debes confirmar que entiendes el aviso de urgencias.',
  }),
  utm_campaign: z.string().trim().optional(),
  utm_content: z.string().trim().optional(),
  utm_id: z.string().trim().optional(),
  utm_medium: z.string().trim().optional(),
  utm_source: z.string().trim().optional(),
  utm_term: z.string().trim().optional(),
  wbraid: z.string().trim().optional(),
  weight: requiredText('Indica el peso aproximado.'),
})

export type AssessmentFormValues = z.infer<typeof assessmentSchema>

export const assessmentResolver: Resolver<AssessmentFormValues> = async (
  values,
  _context,
  options,
) => {
  const result = assessmentSchema.safeParse(values)

  if (result.success) {
    return {
      errors: {},
      values: result.data,
    }
  }

  const validatedFields = options.names?.length
    ? new Set<string>(options.names)
    : null
  const fieldErrors = result.error.flatten().fieldErrors
  const filteredErrors = Object.entries(fieldErrors).filter(
    ([field]) => !validatedFields || validatedFields.has(field),
  )
  const errors = Object.fromEntries(
    filteredErrors.map(([field, messages]) => [
      field,
      {
        message: messages?.[0],
        type: 'validation',
      },
    ]),
  ) as FieldErrors<AssessmentFormValues>

  return {
    errors,
    values: filteredErrors.length ? {} : values,
  }
}
