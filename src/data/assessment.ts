export const currentFoodOptions = [
  'Pienso / croquetas / concentrado / alimento seco',
  'Lata/húmeda',
  'Natural comercial',
  'Cocinada casera',
  'BARF',
  'Mixta',
  'Otra',
]

export const mainReasonOptions = [
  'Quiero mejorar su alimentación',
  'Es senior',
  'Tiene digestiones sensibles',
  'Tiene una patología',
  'Quiero pasar a comida natural',
  'Tiene sobrepeso',
  'Ha perdido músculo',
  'Tengo dudas con cantidades',
  'Otro',
]

export const objectiveOptions = [
  'Valoración inicial',
  'Plan personalizado',
  'Plan con acompañamiento',
]

export const yesNoOptions = [
  { label: 'Sí', value: 'sí' },
  { label: 'No', value: 'no' },
]

export const homeOptions = ['Piso', 'Casa', 'Exterior', 'Otro']

export const mealTimeOptions = ['Mañana', 'Mediodía', 'Noche', 'Todo el día']

export const amountMethodOptions = ['Vaso medidor', 'Pesándolo', 'A ojo']

export const noSymptomsOption = 'Ninguno relevante'

// `id` es la clave del detalle en `symptomDetails`; no puede llevar puntos ni espacios.
export const symptomOptions: { hint?: string; id: string; label: string }[] = [
  { id: 'peso', label: 'Cambios en el peso' },
  { id: 'apetito', label: 'Cambios en el apetito' },
  { id: 'agua', label: 'Cambios en el consumo de agua' },
  { id: 'comportamiento', label: 'Cambios de comportamiento' },
  { id: 'sueno', label: 'Cambios en el sueño' },
  {
    hint: 'manchas, enrojecimiento, olor',
    id: 'piel',
    label: 'Problemas en la piel',
  },
  {
    hint: 'brillo, pérdida, seborrea, olor',
    id: 'pelaje',
    label: 'Problemas en el pelaje',
  },
  { id: 'picor', label: 'Picor (prurito)' },
  {
    hint: 'sarro, mal aliento, gingivitis, caída de dientes',
    id: 'boca',
    label: 'Problemas bucales',
  },
  { id: 'vomitos', label: 'Vómitos' },
  { id: 'diarreas', label: 'Diarreas' },
  { id: 'estrenimiento', label: 'Estreñimiento' },
  { id: 'flatulencias', label: 'Flatulencias' },
  { id: 'orina', label: 'Problemas en la orina' },
  { id: 'movilidad', label: 'Dolor o movilidad' },
  { id: 'ninguno', label: noSymptomsOption },
]

export const nextSteps = [
  'Revisaré la información enviada.',
  'Si falta algún dato importante, te lo pediré.',
  'Prepararé la videollamada con tu caso ya revisado.',
  'En la videollamada te diré qué cambiar primero y si necesita un plan completo.',
  'Si detecto signos que requieren atención clínica presencial, te lo indicaré.',
]

export const caseConcernToMainReason: Record<string, string> = {
  digestion: 'Tiene digestiones sensibles',
  'gato-selectivo': 'Otro',
  'no-se-por-donde-empezar': 'Quiero mejorar su alimentación',
  'problema-de-salud': 'Tiene una patología',
  senior: 'Es senior',
  transicion: 'Quiero pasar a comida natural',
}
