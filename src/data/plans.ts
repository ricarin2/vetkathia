export const plans = [
  {
    bestFor:
      'Es el primer paso para todos: revisamos su caso antes de cambiar nada.',
    cta: 'Reservar valoración inicial',
    description:
      'Videocita online de 60 minutos para revisar el punto de partida y orientarte con criterio profesional.',
    includes: [
      'Videocita online de 60 minutos',
      'Cuestionario previo para preparar la cita',
      'Revisión de lo que come ahora y cómo le sienta',
      'Orientación sobre qué cambiar primero',
    ],
    name: 'Valoración Nutricional',
    notIncludes: [
      'Plan de alimentación completo',
      'Cantidades detalladas',
      'Seguimiento posterior',
    ],
    price: '59 €',
  },
  {
    bestFor:
      'Se recomienda tras la videollamada si su caso necesita un plan completo. Precio total con la valoración incluida.',
    cta: 'Empezar por valoración inicial',
    description:
      'Plan de alimentación completo con cantidades, guía de transición y recomendaciones prácticas, tras la valoración.',
    includes: [
      'Plan de alimentación individual',
      'Cantidades',
      'Guía de transición',
      'Recomendaciones prácticas',
    ],
    isRecommended: true,
    name: 'Plan Personalizado',
    notIncludes: ['Seguimiento ampliado', 'Canal de dudas definido'],
    price: '89 €',
  },
  {
    bestFor:
      'Se recomienda tras la videollamada si además conviene revisar cómo lo lleva. Precio total con la valoración incluida.',
    cta: 'Empezar por valoración inicial',
    description:
      'Plan personalizado completo más una revisión posterior y ajustes del plan, tras la valoración.',
    includes: [
      'Plan de alimentación individual',
      'Cantidades',
      'Guía de transición',
      'Revisión posterior',
      'Ajustes del plan',
    ],
    name: 'Plan con Acompañamiento',
    price: '129 €',
  },
]

export const plansFaq = [
  {
    content:
      'El plan personalizado y el plan con acompañamiento incluyen cantidades y un plan de alimentación claro. La valoración inicial no incluye un plan completo ni cantidades detalladas.',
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
      'Sí, en el Plan con Acompañamiento: incluye una revisión posterior y ajustes del plan. El Plan Personalizado incluye el plan completo, sin revisión posterior.',
    id: 'seguimiento',
    title: '¿Hay seguimiento?',
  },
  {
    content:
      'Sí. La consulta es online para revisar la información, resolver dudas y orientar el plan de alimentación de forma práctica.',
    id: 'online',
    title: '¿La consulta es online?',
  },
  {
    content:
      'Empiezas por la Valoración Nutricional. Después de la videocita, si se recomienda un plan completo, los 59 € ya abonados se descuentan del precio total.',
    id: 'no-se-plan',
    title: '¿Qué plan elijo si tengo dudas?',
  },
  {
    content:
      'Sí. Primero reservas la valoración nutricional inicial y completas el pago previo con PayPal en Cal.com. Después rellenas el cuestionario nutricional antes de la videocita.',
    id: 'pago-web',
    title: '¿Se paga antes de empezar?',
  },
]
