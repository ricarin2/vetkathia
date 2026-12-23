import {
  followUpRules,
  pathologyPlans,
  plans,
  priceNote,
  reviewOffer,
  valuationCreditNote,
} from './plans'

const [valuation, personalized, accompaniment] = plans

const plansLink = { href: '/planes', label: 'Ver qué incluye cada plan y su precio' }
const [pathologyMild, pathologyComplex] = pathologyPlans

export type FaqItem = {
  content: string
  id: string
  /** Enlace interno bajo la respuesta; no forma parte del texto del JSON-LD. */
  link?: { href: string; label: string }
  title: string
}

export type FaqCategory = {
  id: string
  title: string
  description: string
  items: FaqItem[]
}

export const faqCategories: FaqCategory[] = [
  {
    description: 'Dudas habituales antes de decidir si VetKathia encaja con tu caso.',
    id: 'antes-de-contratar',
    items: [
      {
        content:
          `Si tienes dudas, empieza por la Valoración Nutricional de 60 minutos: tras la videocita te digo si conviene un Plan Personalizado, con Acompañamiento o con patología, y tú decides. ${valuationCreditNote} Si ya lo tienes claro, puedes reservar el plan directamente, con la valoración incluida. La patología compleja, solo tras la valoración.`,
        id: 'no-se-plan',
        link: plansLink,
        title: '¿Qué plan elijo si tengo dudas?',
      },
      {
        content:
          'El servicio es online y está pensado para personas hispanohablantes. Los precios se muestran en euros; según tu país, tu banco o método de pago puede aplicar conversión de divisa.',
        id: 'pais-hispanohablante',
        title: '¿Puedo contratar desde cualquier país?',
      },
      {
        content:
          'Sí. Puedes contratar aunque tu perro o gato coma pienso, croquetas, concentrado o alimento seco. La idea es revisar el punto de partida y valorar si conviene mejorar cantidades, rutina, composición, transición o tipo de dieta sin hacer cambios bruscos.',
        id: 'sigue-con-pienso',
        title:
          '¿Puedo contratar si mi perro o gato come pienso, croquetas, concentrado o alimento seco?',
      },
      {
        content:
          'No. VetKathia no es solo BARF. Trabajo nutrición natural veterinaria con opciones como dieta cocinada, mixta, BARF, natural comercial o una mejora gradual de lo que ya come tu perro o gato.',
        id: 'solo-barf',
        title: '¿VetKathia es solo BARF?',
      },
      {
        content:
          'Sí. Puedes pedir ayuda para un gato. Los gatos tienen necesidades nutricionales propias y no deben tratarse como perros pequeños; por eso el plan de alimentación debe adaptarse a su especie, edad, salud, digestión y rutina.',
        id: 'gatos',
        title: '¿También trabajas con gatos?',
      },
      {
        content:
          'Sí. Puede ser adecuado para perros o gatos senior, especialmente si quieres revisar digestión, peso, apetito, rutina, tipo de dieta o transición. En animales mayores conviene actuar con prudencia y revisar el contexto veterinario.',
        id: 'seniors',
        title: '¿Es adecuado para perros o gatos senior?',
      },
    ],
    title: 'Antes de contratar',
  },
  {
    description: 'Qué incluye cada opción y qué puedes esperar de cada plan.',
    id: 'planes-entregables',
    items: [
      {
        content:
          `La Valoración Nutricional (${valuation.price}) es la videollamada de 60 minutos: revisamos lo que come y sus análisis, si los tienes, y cuánto costaría al mes cada opción. El Plan Personalizado (${personalized.price} en total) añade un informe de 1 página con qué cambiar primero y la ruta recomendada, el menú en PDF con cantidades y la lista de compra. El Plan con Acompañamiento (${accompaniment.price}) suma el calendario de transición de 14 días, el diario, que reviso los días 3, 7 y 14, 1 mes de seguimiento solo por email y hasta 2 cambios del menú. Si su veterinario le ha diagnosticado una enfermedad que condiciona la dieta, el plan con patología (${pathologyMild.price}, o ${pathologyComplex.price} si es compleja, con precio cerrado tras la valoración) adapta el menú a su diagnóstico e incluye también 1 mes de seguimiento. ${priceNote}`,
        id: 'diferencia-planes',
        link: plansLink,
        title: '¿Qué diferencia hay entre la valoración y los planes?',
      },
      {
        content:
          'Sí, en todos los planes: menú en PDF con cantidades exactas, lista de compra e informe con qué cambiar primero. El calendario de transición de 14 días va a partir del Plan con Acompañamiento. La valoración sola no incluye menú, cantidades ni informe: sirve para revisar su caso y decidir el siguiente paso.',
        id: 'cantidades',
        title: '¿Recibiré cantidades y recomendaciones claras?',
      },
      {
        content:
          `Sí, a partir del Plan con Acompañamiento: ese plan y los planes con patología incluyen 1 mes de seguimiento solo por email. El Plan Personalizado no incluye seguimiento. ${followUpRules.join(' ')} Más adelante puedes pedir una ${reviewOffer.name.toLowerCase()} de ${reviewOffer.price}, pago único.`,
        id: 'seguimiento-personalizado',
        title: '¿Hay seguimiento después del plan?',
      },
    ],
    title: 'Planes y entregables',
  },
  {
    description: 'Qué ocurre después del pago y qué información se necesita.',
    id: 'despues-del-pago',
    items: [
      {
        content:
          'Si tienes dudas, eliges día y hora de la Valoración Nutricional en Cal.com y la pagas allí con tarjeta; tras la videocita te digo si conviene un plan y tú decides. Si ya lo tienes claro, reservas el plan directamente en Cal.com por su precio total, con la valoración incluida. En los dos casos rellenas el cuestionario nutricional al menos 24 horas antes de la videocita. La patología compleja empieza siempre por la valoración.',
        id: 'contratacion-online',
        title: '¿Cómo funciona la contratación online?',
      },
      {
        content:
          'Sí. Primero reservas y pagas en Cal.com la valoración sola o el plan con la valoración incluida. Después rellenas el cuestionario. No se revisa el caso gratis antes de reservar.',
        id: 'pago-web',
        title: '¿Se paga antes de completar el cuestionario?',
      },
      {
        content:
          'Necesitarás tus datos de contacto, datos básicos del animal, alimentación actual, objetivo, rutina y cualquier información de salud relevante. Si hay diagnósticos, medicación, síntomas, analíticas o análisis recientes, puedes indicarlo para revisar el caso con más contexto.',
        id: 'cuestionario-info',
        title: '¿Qué información necesito para el cuestionario?',
      },
      {
        content:
          'El menú en PDF te llega por email en un máximo de 7 días desde la videollamada, o de 10 días en los planes con patología. El mes de seguimiento empieza al entregar el plan.',
        id: 'plazo',
        title: '¿Cuánto tarda en llegar el plan?',
      },
      {
        content:
          'Si quieres revisar más de un animal, lo ideal es contratar el servicio pensando en cada caso por separado, porque especie, edad, salud, rutina y alimentación pueden cambiar mucho entre animales.',
        id: 'mas-de-un-animal',
        title: '¿Puedo contratar para más de un perro o gato?',
      },
    ],
    title: 'Proceso después del pago',
  },
  {
    description: 'Alcance veterinario, prudencia clínica y situaciones no adecuadas.',
    id: 'patologias-limites',
    items: [
      {
        content:
          'Puedo ayudarte a revisar la alimentación desde un enfoque nutricional, pero si hay síntomas activos, diagnóstico o empeoramiento, el seguimiento con tu veterinario habitual es imprescindible. Puede ser necesario priorizar atención clínica, pruebas o coordinación veterinaria antes de ajustar la alimentación.',
        id: 'patologias',
        title: '¿Qué pasa si mi animal tiene una patología diagnosticada?',
      },
      {
        content:
          'No. Este servicio no sustituye a tu veterinario habitual, especialmente si hay patologías, medicación, pruebas pendientes o síntomas activos. El objetivo es aportar orientación nutricional dentro de límites claros.',
        id: 'veterinario-habitual',
        title: '¿Esto sustituye a mi veterinario habitual?',
      },
      {
        content:
          'No. La nutrición natural no promete curar enfermedades ni ofrece garantías de resultado médico. Puede ayudar a revisar y adaptar la alimentación con criterio, pero no sustituye diagnóstico, tratamiento ni seguimiento clínico cuando hacen falta.',
        id: 'cura-enfermedades',
        title: '¿La nutrición natural cura enfermedades?',
      },
      {
        content:
          'No es adecuado como primera vía si hay urgencias, empeoramiento rápido, dolor intenso, vómitos repetidos, dificultad respiratoria, sangrado, convulsiones, anorexia marcada o cualquier síntoma que requiera exploración presencial.',
        id: 'casos-no-adecuados',
        title: '¿Qué casos no son adecuados para este servicio online?',
      },
      {
        content:
          'Si es una urgencia, no esperes a una consulta de nutrición. Contacta con tu veterinario habitual o con un servicio veterinario de urgencias.',
        id: 'urgencias',
        title: '¿Qué hago si es una urgencia?',
      },
    ],
    title: 'Patologías y límites del servicio',
  },
  {
    description: 'Pago, cita, cambios y tratamiento básico de datos.',
    id: 'citas-datos',
    items: [
      {
        content:
          'La valoración y los planes se pagan con tarjeta dentro de Cal.com. Si después pagas la diferencia de un plan, Kathia te envía un enlace de pago. VetKathia no recibe ni almacena datos de pago.',
        id: 'pago',
        title: '¿VetKathia guarda mis datos de pago?',
      },
      {
        content:
          'Puedes cambiar o cancelar la cita siguiendo las opciones disponibles en la confirmación de Cal.com. Si necesitas moverla, lo ideal es hacerlo con la mayor antelación posible para liberar ese horario. Si lo que quieres es desistir del contrato, tienes 14 días naturales desde que reservas y pagas: hazlo con el enlace «Desistir del contrato aquí» del pie de la web.',
        id: 'cancelar-cita',
        title: '¿Puedo cambiar o cancelar mi cita?',
      },
      {
        content:
          'Los datos de contacto y la información del cuestionario se usan para preparar la valoración. VetKathia no envía datos clínicos a Cal.com ni a la pasarela de pago; el cuestionario se gestiona mediante el formulario configurado para ese fin.',
        id: 'datos',
        title: '¿Cómo se tratan mis datos?',
      },
    ],
    title: 'Citas, cambios y datos',
  },
]

export const faqItems = faqCategories.flatMap((category) => category.items)
