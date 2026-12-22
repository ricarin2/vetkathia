export type PlanKey = 'valuation' | 'personalized' | 'accompaniment'

/*
 * Fuente única de precios (decisión de Ricardo, 16/12/2026). Todo lo que muestre
 * un importe lo lee de aquí: tarjetas, tabla, FAQ, metadatos, analítica y email
 * del test. La valoración se queda en 59 € hasta 10 valoraciones pagadas o 5
 * reseñas públicas (entonces, 69 €). No es un «precio de lanzamiento».
 */
export const valuationAmount = 59

/** Importe en euros con espacio fino que no se parte: «59 €». */
export function euros(amount: number) {
  return `${amount}\u00a0€`
}

/** «59 €» de la valoración, para botones y textos. */
export const valuationPrice = euros(valuationAmount)

/** Días que vale el descuento de la valoración, desde la videollamada. */
export const valuationCreditDays = 30

export type Plan = {
  /** Importe total en euros (con la valoración incluida). */
  amount: number
  /** Descripción para datos estructurados. */
  bestFor: string
  description: string
  /** Lo que paga de más quien ya hizo la valoración (planes posteriores). */
  extra?: string
  /** Respuesta a «¿Para quién?» en las tarjetas de precio. */
  forWho: string
  includes: string[]
  key: PlanKey
  /** Lo que no entra, para que la diferencia entre opciones quede clara. */
  notIncludes?: string[]
  name: string
  price: string
  /** Cuándo se contrata: primer paso o tras la videollamada. */
  when: string
}

function laterPlan(plan: Omit<Plan, 'extra' | 'price'>): Plan {
  return {
    ...plan,
    extra: euros(plan.amount - valuationAmount),
    price: euros(plan.amount),
  }
}

/*
 * Textos comunes: lo mismo se llama igual en todas las tarjetas, para que se vea
 * qué se repite y qué se añade (decisión de Ricardo, 22/12/2026).
 */
const valuationIncludes = [
  'Videollamada de 60\u00a0min',
  'Cuestionario previo para preparar la cita',
  'Revisamos lo que come y sus análisis, si los tienes',
  'Cuánto costaría al mes cada opción, aproximado',
]
const reportItem = 'Informe de 1 página: qué cambiar primero y ruta recomendada'

// Cada plan incluye la videollamada de valoración y se puede reservar directo en
// Cal.com (precio total). Quien ya hizo la valoración paga solo la diferencia, con
// el enlace que Kathia le envía tras la videollamada.
export const plans: Plan[] = [
  {
    amount: valuationAmount,
    bestFor:
      'Si tienes dudas, empieza por aquí: revisamos su caso antes de cambiar nada.',
    description:
      'Videollamada de 60 minutos para revisar lo que come y sus análisis, si los tienes, y cuánto costaría al mes cada opción.',
    forWho: 'Si tienes dudas con su comida, su peso o su digestión.',
    includes: valuationIncludes,
    key: 'valuation',
    notIncludes: [reportItem, 'Menú en PDF con cantidades exactas', 'Seguimiento por email'],
    name: 'Valoración Nutricional',
    price: valuationPrice,
    when: 'Primer paso',
  },
  laterPlan({
    amount: 109,
    bestFor:
      'Para animales sanos si lo tienes claro y te ves capaz de hacer el cambio por tu cuenta. Precio total con la valoración incluida.',
    description:
      'Valoración de 60 minutos más informe de 1 página, menú en PDF con cantidades exactas, calendario de transición, lista de compra, diario y 7 días de seguimiento por email.',
    forWho: 'Animales sanos, si te ves capaz de hacer el cambio por tu cuenta.',
    includes: [
      ...valuationIncludes,
      reportItem,
      'Menú en PDF con cantidades exactas, en máx. 7 días',
      'Calendario de 14 días para cambiar de comida poco a poco (transición)',
      'Lista de compra con 2–3 opciones por categoría',
      'Diario para apuntar su apetito y sus heces',
      '7 días de seguimiento solo por email',
    ],
    key: 'personalized',
    notIncludes: ['Revisión de su diario', 'Cambios del menú'],
    name: 'Plan Personalizado',
    when: 'Plan completo',
  }),
  laterPlan({
    amount: 149,
    bestFor:
      'Para seniors o digestión sensible sin un diagnóstico que condicione la dieta, con revisión de cómo lo lleva. Precio total con la valoración incluida.',
    description:
      'Plan Personalizado más revisión del diario los días 3, 7 y 14, 1 mes de seguimiento por email y hasta 2 cambios del menú.',
    forWho: 'Seniors o digestión sensible sin un diagnóstico que condicione la dieta.',
    includes: [
      'Todo lo del Plan Personalizado, y además:',
      'Reviso su diario los días 3, 7 y 14',
      '1 mes de seguimiento solo por email, de lunes a viernes de 10:00 a 19:00',
      'Hasta 2 cambios del menú si no le sienta bien',
    ],
    key: 'accompaniment',
    notIncludes: ['Menú adaptado a una enfermedad diagnosticada'],
    name: 'Plan con Acompañamiento',
    when: 'Plan con seguimiento',
  }),
]

export type PathologyPlan = {
  amount: number
  examples: string
  extra: string
  /** El precio se cierra tras la valoración: «desde». Sin compra directa. */
  fromPrice: boolean
  key: 'pathology-mild' | 'pathology-complex'
  name: string
  price: string
  /** Lo que necesita Kathia antes de la videollamada. */
  requirement: string
}

/**
 * Planes con patología: para animales con un diagnóstico de su veterinario que
 * condiciona la dieta. El cliente lo indica y Kathia lo confirma en la valoración.
 */
export const pathologyPlans: PathologyPlan[] = [
  {
    amount: 159,
    examples:
      'Enfermedad digestiva crónica, alergia o intolerancia alimentaria, obesidad, problemas articulares…',
    extra: euros(159 - valuationAmount),
    fromPrice: false,
    key: 'pathology-mild',
    name: 'Patología leve',
    price: euros(159),
    requirement: 'El diagnóstico de su veterinario y sus análisis, si los tienes.',
  },
  {
    amount: 229,
    examples:
      'Renal, hepática, pancreática, cardíaca, urinaria o cálculos, cáncer, autoinmunes, leishmania…',
    extra: `desde ${euros(229 - valuationAmount)}`,
    fromPrice: true,
    key: 'pathology-complex',
    name: 'Patología compleja',
    price: `desde ${euros(229)}`,
    requirement:
      'Analíticas recientes y el informe de su veterinario antes de la videollamada. El precio se cierra tras la valoración; si el caso no encaja, solo pagas la valoración.',
  },
]

/** Criterio para elegir entre Plan con Acompañamiento y plan con patología. */
export const pathologyCriterion =
  'Para cuando su veterinario le ha diagnosticado una enfermedad que condiciona la dieta.'

export const pathologyIncludes = [
  'Todo lo del Plan con Acompañamiento, y además:',
  'Revisión de sus análisis e informes veterinarios',
  'Menú en PDF adaptado a su diagnóstico, en máx. 10 días',
  'Informe para su veterinario habitual',
]

/** Revisión suelta para quien ya tiene su plan. Pago único, sin suscripción. */
export const reviewOffer = {
  amount: 49,
  description:
    'Para quien ya tiene su plan: revisamos cómo va y ajustamos el menú. Pago único, sin suscripción.',
  howTo: 'Escríbeme por email y te envío el enlace de pago.',
  name: 'Revisión puntual',
  price: euros(49),
}

/** Lo que se repite en todas las páginas: la valoración cuenta para el plan. */
export const valuationCreditNote = `Tu valoración cuenta: si contratas un plan en los ${valuationCreditDays} días siguientes a la videollamada, los ${valuationPrice} se descuentan y solo pagas la diferencia.`

export const priceNote = 'Precio final por animal. No hay cargos adicionales.'

export const alreadyValuedNote =
  '¿Ya hiciste la valoración? No reserves el plan aquí: Kathia te envía por email el enlace para pagar solo la diferencia.'

/** Las dos rutas de compra, en una frase (home, /planes, FAQ, llms.txt). */
export const twoRoutesNote = `Si tienes dudas, empieza por la valoración de ${valuationPrice}. Si lo tienes claro, reserva el plan directamente, con la valoración incluida. La patología compleja, solo tras la valoración.`

export const twoPetsNote =
  '¿Tienes dos? Cada animal necesita su propia valoración y su plan. Si conviven, podemos hacer las dos valoraciones seguidas el mismo día.'

/** Límites del mes de seguimiento (decisión de Ricardo, 16/12/2026). */
export const followUpRules = [
  'El mes empieza el día que recibes el PDF y dura 30 días naturales.',
  'Respondo en 1 día laborable, de lunes a viernes de 10:00 a 19:00.',
  'Los días 3, 7 y 14 me mandas el diario y una foto de las heces en un solo email.',
  'El resto de días, agrupa tus dudas en un email al día.',
  'Incluye hasta 2 cambios del menú.',
  'No es un canal de urgencias: si vomita a menudo, hay sangre, está apagado o deja de comer, llama a su veterinario.',
]

const [, personalizedPlan, accompanimentPlan] = plans

export const plansFaq = [
  {
    content:
      'Sí, todos los planes incluyen menú en PDF con cantidades exactas. La valoración sola no incluye menú, cantidades ni informe: sirve para revisar su caso y decidir el siguiente paso.',
    id: 'cantidades',
    title: '¿El plan incluye cantidades?',
  },
  {
    content: `Los planes con patología son para cuando su veterinario le ha diagnosticado una enfermedad que condiciona la dieta. Si es una patología compleja, necesito antes sus analíticas recientes y el informe de su veterinario, y el precio se cierra tras la valoración. Si el caso necesita antes atención clínica o no encaja, te lo digo con claridad y solo pagas la valoración.`,
    id: 'patologia',
    title: '¿Qué pasa si mi animal tiene una patología?',
  },
  {
    content: `El Plan con Acompañamiento y los planes con patología incluyen 1 mes de seguimiento solo por email. ${followUpRules.join(' ')} El Plan Personalizado incluye 7 días de seguimiento solo por email para dudas sobre el menú, sin revisión del diario ni cambios.`,
    id: 'seguimiento',
    title: '¿Cómo funciona el seguimiento?',
  },
  {
    content: `Sí: una ${reviewOffer.name.toLowerCase()} de ${reviewOffer.price}, pago único y sin suscripción. ${reviewOffer.howTo}`,
    id: 'revision',
    title: '¿Puedo pedir una revisión más adelante?',
  },
  {
    content: `Si tienes dudas, empieza por la Valoración Nutricional (${valuationPrice}). Si después de la videocita conviene un plan, los ${valuationPrice} se descuentan si lo contratas en los ${valuationCreditDays} días siguientes: el ${personalizedPlan.name} serían ${personalizedPlan.extra} más y el ${accompanimentPlan.name}, ${accompanimentPlan.extra} más. Si ya lo tienes claro, puedes reservar el plan directamente, con la valoración incluida. ${alreadyValuedNote}`,
    id: 'no-se-plan',
    title: '¿Qué plan elijo si tengo dudas?',
  },
  {
    content: `${priceNote} ${twoPetsNote}`,
    id: 'precio-animal',
    title: '¿El precio es por animal?',
  },
  {
    content:
      'Sí. Reservas y pagas con tarjeta en Cal.com la valoración sola o el plan con la valoración incluida. Después rellenas el cuestionario nutricional antes de la videocita.',
    id: 'pago-web',
    title: '¿Se paga antes de empezar?',
  },
]
