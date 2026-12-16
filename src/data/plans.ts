export type PlanKey = 'valuation' | 'personalized' | 'accompaniment'

export type Plan = {
  /** Descripción para datos estructurados. */
  bestFor: string
  description: string
  /** Lo que paga de más quien ya hizo la valoración (planes posteriores). */
  extra?: string
  /** «¿Es para mí?» en las tarjetas de precio. */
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

// Precios temporales. El plan posterior nunca es automático: Kathia lo
// recomienda tras la videollamada y el cliente decide.
export const plans: Plan[] = [
  {
    bestFor:
      'Es el primer paso para todos: revisamos su caso antes de cambiar nada.',
    description:
      'Videocita online de 60 minutos para revisar el punto de partida y orientarte con criterio profesional.',
    forWho:
      'Para empezar. Si tienes dudas con su comida, su peso o su digestión, o quieres cambiar de alimentación con criterio.',
    includes: [
      'Videollamada de 60\u00a0min con Kathia, veterinaria',
      'Cuestionario previo para preparar la cita',
      'Revisión de lo que come y cómo le sienta',
      'Revisión de sus análisis, si los tienes',
      'Qué cambiar primero y si necesita un plan',
    ],
    key: 'valuation',
    notIncludes: ['Plan de menú en PDF', 'Cantidades exactas', 'Revisión posterior'],
    name: 'Valoración Nutricional',
    price: '59 €',
    when: 'Primer paso',
  },
  {
    bestFor:
      'Se recomienda tras la videollamada si su caso necesita un plan completo. Precio total con la valoración incluida.',
    description:
      'Plan de alimentación completo con cantidades, guía de transición y recomendaciones prácticas, tras la valoración.',
    extra: '30\u00a0€',
    forWho:
      'Si en la valoración vemos que necesita una dieta completa hecha para su caso.',
    includes: [
      'La videollamada de valoración de 60\u00a0min',
      'Plan de menú hecho para su caso, en PDF, entregado en máx. 7 días',
      'Cantidades exactas',
      'Guía de transición paso a paso',
      'Recomendaciones prácticas para casa',
    ],
    key: 'personalized',
    notIncludes: ['Revisión posterior ni ajustes del plan'],
    name: 'Plan Personalizado',
    price: '89 €',
    when: 'Plan completo',
  },
  {
    bestFor:
      'Se recomienda tras la videollamada si además conviene revisar cómo lo lleva. Precio total con la valoración incluida.',
    description:
      'Plan personalizado completo más una revisión posterior y ajustes del plan, tras la valoración.',
    extra: '70\u00a0€',
    forWho:
      'Si además conviene revisar cómo lo lleva y ajustar: seniors, digestión sensible o cambios grandes.',
    includes: [
      'Todo lo del Plan Personalizado',
      '1 mes de seguimiento por email o WhatsApp',
      'Ajustes del plan según cómo responda',
    ],
    key: 'accompaniment',
    name: 'Plan con Acompañamiento',
    price: '129 €',
    when: 'Plan completo con seguimiento',
  },
]

/**
 * Valoración a domicilio en la Comunidad de Madrid (confirmada por Ricardo,
 * 16/12/2026). Es la misma valoración de 60 min, en casa del cliente. No tiene
 * evento de Cal.com: de momento se pide por WhatsApp.
 */
export const homeVisit = {
  area: 'Comunidad de Madrid',
  duration: '60\u00a0min',
  hours: 'De lunes a viernes, de 10:00 a 19:00',
  name: 'Valoración Nutricional a domicilio',
  price: '99\u00a0€',
  summary:
    'La misma valoración de 60\u00a0minutos, en tu casa: conozco a tu perro o gato en su entorno y revisamos juntos lo que come.',
  whatsappMessage: 'Hola, quiero pedir la valoración a domicilio en la Comunidad de Madrid',
}

export type PathologyPlan = {
  examples: string
  extra: string
  key: 'pathology-mild' | 'pathology-complex'
  name: string
  price: string
}

/**
 * Planes con patología (decisión de Ricardo, 15/12/2026). El cliente indica si
 * tiene alguna enfermedad y Kathia lo confirma en la valoración. Incluyen
 * valoración, revisión de analíticas, menú en PDF y 1 mes de seguimiento.
 */
export const pathologyPlans: PathologyPlan[] = [
  {
    examples: 'Digestiones crónicas, alergias o intolerancias, sobrepeso, problemas articulares…',
    extra: '80\u00a0€',
    key: 'pathology-mild',
    name: 'Patología leve',
    price: '139 €',
  },
  {
    examples: 'Renal, hepática, pancreática, cardíaca, urinaria o cálculos, cáncer, autoinmunes, leishmania…',
    extra: '140\u00a0€',
    key: 'pathology-complex',
    name: 'Patología compleja',
    price: '199 €',
  },
]

export const pathologyIncludes = [
  'La videollamada de valoración de 60\u00a0min',
  'Revisión de sus análisis e informes',
  'Plan de menú adaptado a su patología, en PDF, entregado en máx. 10 días',
  '1 mes de seguimiento por email o WhatsApp',
]

/** Lo que se repite en todas las páginas: los 59 € cuentan para el plan. */
export const valuationCreditNote =
  'Tu valoración cuenta: si después sigues con un plan, los 59\u00a0€ se descuentan y solo pagas la diferencia.'

export const plansFaq = [
  {
    content:
      'Sí, todos los planes incluyen menú en PDF con cantidades exactas. La valoración sola no incluye cantidades: sirve para revisar su caso y decidir qué cambiar primero.',
    id: 'cantidades',
    title: '¿El plan incluye cantidades?',
  },
  {
    content:
      'Primero se revisa el caso. Si la patología requiere atención clínica previa o coordinación con tu veterinario habitual, se indicará con claridad.',
    id: 'patologia',
    title: '¿Qué pasa si mi animal tiene una patología?',
  },
  {
    content:
      'Sí, 1 mes por email o WhatsApp en el Plan con Acompañamiento y en los planes con patología, con ajustes del plan según cómo responda. El Plan Personalizado incluye el menú completo, sin revisión posterior.',
    id: 'seguimiento',
    title: '¿Hay seguimiento?',
  },
  {
    content:
      'Sí, por videollamada para toda España (59 €). Si vives en la Comunidad de Madrid, también puedo hacer la misma valoración de 60 minutos en tu casa (99 €), de lunes a viernes de 10:00 a 19:00.',
    id: 'online',
    title: '¿La consulta es online o a domicilio?',
  },
  {
    content:
      'Empiezas por la Valoración Nutricional. Después de la videocita, si se recomienda un plan completo, los 59 € ya abonados se descuentan del precio total.',
    id: 'no-se-plan',
    title: '¿Qué plan elijo si tengo dudas?',
  },
  {
    content:
      'Sí. Primero reservas la valoración nutricional inicial y pagas con tarjeta en Cal.com. Después rellenas el cuestionario nutricional antes de la videocita.',
    id: 'pago-web',
    title: '¿Se paga antes de empezar?',
  },
]
