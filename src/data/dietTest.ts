/*
 * Preguntas y resultados del test gratuito de alimentación.
 *
 * Cada pregunta corresponde a un factor de riesgo nutricional de las guías
 * veterinarias citadas en `dietTestSources` (sobre todo la evaluación nutricional
 * de la WSAVA, que pide una revisión más a fondo ante cualquiera de ellos).
 * El test es orientativo: no diagnostica ni sustituye a la exploración veterinaria.
 */

export type DietTestQuestionKey =
  | 'age'
  | 'weight'
  | 'digestion'
  | 'appetite'
  | 'health'
  | 'homemade'
  | 'treats'

export type DietTestQuestion = {
  key: DietTestQuestionKey
  /** Aclaración breve bajo la pregunta, si hace falta. */
  hint?: string
  text: string
  /** Por qué importa si la respuesta es «sí». Se muestra en el resultado. */
  why: string
}

export const dietTestQuestions: DietTestQuestion[] = [
  {
    hint: 'En gatos se habla de senior a partir de los 10 años, pero desde los 7 ya conviene vigilar.',
    key: 'age',
    text: '¿Tiene 7 años o más?',
    why: 'Con la edad cambian sus necesidades. La WSAVA pide revisar con más detalle la dieta de los mayores de 7 años.',
  },
  {
    hint: 'Por ejemplo, si te cuesta notarle las costillas o, al revés, se le marcan mucho.',
    key: 'weight',
    text: '¿Ha cambiado de peso sin buscarlo o crees que le sobran o le faltan kilos?',
    why: 'Un cambio de peso sin explicación o una condición corporal lejos de la ideal es una señal de alerta en las guías WSAVA y AAHA.',
  },
  {
    key: 'digestion',
    text: '¿Tiene a menudo heces blandas, estreñimiento, gases o vómitos?',
    why: 'Las molestias digestivas repetidas son uno de los factores de riesgo nutricional de la WSAVA.',
  },
  {
    key: 'appetite',
    text: '¿Come con menos ganas que antes o le cuesta aceptar la comida?',
    why: 'Un cambio de apetito es motivo para revisar qué come y cómo le sienta.',
  },
  {
    key: 'health',
    text: '¿Tiene alguna enfermedad diagnosticada o toma medicación o suplementos a diario?',
    why: 'Las enfermedades, la medicación y los suplementos cambian lo que debe comer. La WSAVA los cuenta como factor de riesgo.',
  },
  {
    hint: 'Comida hecha en casa, cruda o una mezcla propia.',
    key: 'homemade',
    text: '¿Come comida casera o BARF sin una receta pautada por un veterinario?',
    why: 'En un estudio de 200 recetas caseras para perros, el 95 % tenía algún nutriente por debajo de lo necesario.',
  },
  {
    key: 'treats',
    text: '¿Los premios, snacks o restos de comida son una parte importante de lo que come cada día?',
    why: 'Las guías recomiendan que los extras no pasen del 10 % de las calorías del día para no desequilibrar la dieta.',
  },
]

/** Nombre corto de cada respuesta en el contacto que recibe Kathia. */
export const dietTestAnswerLabels: Record<DietTestQuestionKey, string> = {
  age: '7 años o más',
  appetite: 'menos apetito',
  digestion: 'problemas digestivos',
  health: 'enfermedad o medicación',
  homemade: 'casera o BARF sin pauta',
  treats: 'muchos premios o restos',
  weight: 'cambio o problema de peso',
}

export type DietTestResult = { text: string; title: string }

/**
 * La WSAVA recomienda una evaluación más a fondo ante cualquier factor de riesgo,
 * así que con un solo «sí» ya se aconseja revisar. Con tres o más, antes.
 */
export function getDietTestResult(yesCount: number): DietTestResult {
  if (yesCount === 0) {
    return {
      text: 'Por lo que cuentas, no aparece ninguna de las señales que miran las guías veterinarias. Aun así, conviene revisar su peso y su dieta en cada visita al veterinario, y antes de cualquier cambio de comida.',
      title: 'Va por buen camino',
    }
  }
  if (yesCount <= 2) {
    return {
      text: 'Hay algún punto que las guías veterinarias recomiendan revisar. Muchas veces bastan ajustes pequeños en cantidades, tipo de comida o rutina, pero conviene saber cuáles antes de cambiar nada.',
      title: 'Merece una revisión',
    }
  }
  return {
    text: 'Varias respuestas coinciden con factores de riesgo nutricional de las guías veterinarias. Conviene revisar su alimentación con criterio veterinario: qué come, cómo le sienta y por dónde empezar.',
    title: 'Conviene revisarla pronto',
  }
}

export type DietTestSource = { citation: string; href: string; label: string }

export const dietTestSources: DietTestSource[] = [
  {
    citation:
      'Freeman L. y col. WSAVA Nutritional Assessment Guidelines. J Feline Med Surg. 2011;13(7):516-525.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11107980/',
    label: 'Guías de evaluación nutricional de la WSAVA (2011)',
  },
  {
    citation:
      'Cline M.G. y col. 2021 AAHA Nutrition and Weight Management Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2021;57(4):153-178.',
    href: 'https://jaaha.kglmeridian.com/view/journals/aaha/57/4/article-p153.xml',
    label: 'Guías de nutrición y peso de la AAHA (2021)',
  },
  {
    citation:
      '2023 AAHA Senior Care Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2023;59(1):1-21.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/36584321/',
    label: 'Guías de la AAHA para perros y gatos senior (2023)',
  },
  {
    citation:
      'Stockman J., Fascetti A.J., Kass P.H., Larsen J.A. Evaluation of recipes of home-prepared maintenance diets for dogs. J Am Vet Med Assoc. 2013;242(11):1500-1505.',
    href: 'https://www.ucdavis.edu/news/homemade-dog-food-recipes-can-be-risky-business-study-finds',
    label: 'Estudio de 200 recetas caseras para perros (UC Davis, 2013)',
  },
]
