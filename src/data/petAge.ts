/*
 * Calculadora de edad de perros y gatos: datos, fórmula y fuentes.
 *
 * Ninguna cifra es propia: cada constante lleva al lado el estudio o la guía de
 * la que sale. El único cálculo añadido es el inicio de la etapa senior en
 * perros, que aplica la definición de la AAHA (último 25 % de la vida esperada)
 * a la esperanza de vida por tamaño de Montoya y col. (2023).
 */

export type PetSpecies = 'dog' | 'cat'
export type LifeStageKey = 'puppy' | 'youngAdult' | 'matureAdult' | 'senior'

/* ---------- Perros: edad equivalente (Patronek y col., 1997) ---------- */

/**
 * Grupos de peso del estudio (15-29, 30-49, 50-74, 75-100 y más de 100 libras)
 * con su mediana de edad al morir, que es la «X» de la fórmula.
 */
const dogWeightGroups = [
  { label: '7–13 kg', maxKg: 13.6, medianAgeAtDeath: 8.9 },
  { label: '14–22 kg', maxKg: 22.7, medianAgeAtDeath: 8.7 },
  { label: '23–33 kg', maxKg: 34, medianAgeAtDeath: 8.2 },
  { label: '34–45 kg', maxKg: 45.4, medianAgeAtDeath: 7.6 },
  { label: '+45 kg', maxKg: Number.POSITIVE_INFINITY, medianAgeAtDeath: 6.6 },
]

/** El estudio no incluyó perros de menos de 15 libras (6,8 kg). */
export const dogStudyMinKg = 6.8
/** Última edad de la tabla 1 del estudio. */
const dogStudyMaxYears = 20

/** Fórmula general del estudio: X = mediana de edad al morir, C = edad del perro. */
function dogHumanAge(years: number, medianAgeAtDeath: number) {
  const x = medianAgeAtDeath
  const c = years
  return (
    (-0.0013 * x + 0.0221) * c ** 3 +
    (-0.0285 * x - 0.1071) * c ** 2 +
    (0.2911 * x + 4.9979) * c +
    (-3.6437 * x + 37.423)
  )
}

/* ---------- Perros: inicio de la etapa senior ---------- */

/** Esperanza de vida al nacer por peso adulto (Montoya y col., 2023). */
const dogLifeExpectancy = [
  { maxKg: 5.5, years: 13.36 },
  { maxKg: 11, years: 13.53 },
  { maxKg: 26, years: 12.7 },
  { maxKg: 45, years: 11.51 },
  { maxKg: Number.POSITIVE_INFINITY, years: 9.51 },
]

/** Senior = último 25 % de la vida esperada (AAHA, 2019), redondeado a medio año. */
export function getDogSeniorStart(weightKg: number) {
  const group = dogLifeExpectancy.find(({ maxKg }) => weightKg < maxKg)
  const lifeExpectancy = (group ?? dogLifeExpectancy[dogLifeExpectancy.length - 1]).years
  return Math.round(lifeExpectancy * 0.75 * 2) / 2
}

/* ---------- Gatos: tabla de la AAFP (2021) ---------- */

/** [edad del gato en años, edad humana aproximada]. Desde los 2 años suma 4 por año. */
const catHumanAges: [number, number][] = [
  [0, 0],
  [1 / 12, 1],
  [3 / 12, 4],
  [6 / 12, 10],
  [1, 15],
  [2, 24],
  [25, 116],
]

function catHumanAge(years: number) {
  const next = catHumanAges.findIndex(([age]) => years <= age)
  if (next === -1) return catHumanAges[catHumanAges.length - 1][1]
  if (next === 0) return 0
  const [fromAge, fromHuman] = catHumanAges[next - 1]
  const [toAge, toHuman] = catHumanAges[next]
  return fromHuman + ((years - fromAge) / (toAge - fromAge)) * (toHuman - fromHuman)
}

/* ---------- Resultado ---------- */

export type PetAgeInput = {
  species: PetSpecies
  /** Peso adulto. Solo se usa en perros. */
  weightKg?: number
  /** Edad en años, con los meses como fracción. */
  years: number
}

export type PetAgeResult = {
  /** Texto con la edad humana y su unidad, o null en perros menores de 1 año (fuera del estudio). */
  humanAge: string | null
  /** Solo perros: edad a la que empieza la etapa senior con su peso. */
  seniorStart?: number
  stage: LifeStageKey
}

export function getPetAge({ species, weightKg = 0, years }: PetAgeInput): PetAgeResult {
  if (species === 'cat') {
    const human = Math.max(1, Math.round(catHumanAge(years)))
    return {
      humanAge: human > 100 ? 'más de 100 años humanos' : human === 1 ? '1 año humano' : `unos ${human} años humanos`,
      // AAHA/AAFP 2021: hasta 1 año, de 1 a 6, de 7 a 10 y más de 10.
      stage: years < 1 ? 'puppy' : years < 7 ? 'youngAdult' : years <= 10 ? 'matureAdult' : 'senior',
    }
  }

  const seniorStart = getDogSeniorStart(weightKg)
  // AAHA 2019: crecimiento rápido hasta los 6-9 meses y madurez a los 3-4 años.
  const stage: LifeStageKey =
    years < 0.75
      ? 'puppy'
      : years < 4
        ? 'youngAdult'
        : years < seniorStart
          ? 'matureAdult'
          : 'senior'

  return { humanAge: getDogHumanAgeText(years, weightKg), seniorStart, stage }
}

function getDogHumanAgeText(years: number, weightKg: number) {
  if (years < 1) return null
  const group =
    dogWeightGroups.find(({ maxKg }) => weightKg < maxKg) ??
    dogWeightGroups[dogWeightGroups.length - 1]
  const human = Math.round(
    dogHumanAge(Math.min(years, dogStudyMaxYears), group.medianAgeAtDeath),
  )
  if (human > 100) return 'más de 100 años humanos'
  return `${years > dogStudyMaxYears ? 'más de' : 'unos'} ${human} años humanos`
}

/* ---------- Tabla de referencia de la página ---------- */

const tableYears = [1, 2, 3, 5, 7, 9, 11, 13, 15]

export const petAgeTable = {
  columns: ['Gato', ...dogWeightGroups.map(({ label }) => label)],
  rows: tableYears.map((years) => ({
    values: [
      catHumanAge(years),
      ...dogWeightGroups.map((group) => dogHumanAge(years, group.medianAgeAtDeath)),
    ].map(Math.round),
    years,
  })),
}

/* ---------- Etapas y qué vigilar ---------- */

type LifeStageContent = { feeding: string; name: string; source: string }

/** Cada consejo resume lo que dice la guía de `source`, sin añadir pautas propias. */
export const lifeStages: Record<PetSpecies, Record<LifeStageKey, LifeStageContent>> = {
  cat: {
    matureAdult: {
      feeding:
        'Entre los 7 y los 10 años suele gastar menos energía, así que es fácil que gane peso con la misma ración. Si está sano, no hay que limitarle la proteína por la edad.',
      name: 'Adulto maduro',
      source: 'AAHA/AAFP, 2021',
    },
    puppy: {
      feeding:
        'Está creciendo y necesita mucha energía para su tamaño. Su comida debe estar formulada para gatitos.',
      name: 'Gatito',
      source: 'AAHA/AAFP, 2021',
    },
    senior: {
      feeding:
        'A partir de los 10 años sus necesidades de energía vuelven a subir y es frecuente que pierda músculo. Vigila si adelgaza. Si está sano, no hay que limitarle la proteína por la edad.',
      name: 'Senior',
      source: 'AAHA/AAFP, 2021 y AAHA, 2023',
    },
    youngAdult: {
      feeding:
        'Ajusta la cantidad para que mantenga su peso ideal. El riesgo de obesidad sube con la esterilización y con la comida siempre disponible.',
      name: 'Adulto joven',
      source: 'AAHA/AAFP, 2021',
    },
  },
  dog: {
    matureAdult: {
      feeding:
        'Ajusta su dieta a su condición corporal y muscular, no solo a lo que marca la báscula. Las guías aconsejan una revisión veterinaria al menos una vez al año.',
      name: 'Adulto maduro',
      source: 'AAHA, 2019',
    },
    puppy: {
      feeding:
        'Su alimentación debe adaptarse a su raza y a su tamaño, y revisarse a menudo mientras crece.',
      name: 'Cachorro',
      source: 'AAHA, 2019',
    },
    senior: {
      feeding:
        'Suele necesitar menos calorías, pero conviene cuidar que no pierda músculo. Vigila su peso, la cantidad y el tipo de comida. Las guías aconsejan una revisión veterinaria cada 6 meses como mínimo.',
      name: 'Senior',
      source: 'AAHA, 2019 y 2023',
    },
    youngAdult: {
      feeding:
        'Es el momento de fijar con tu veterinario su rango de peso ideal. Tras la esterilización es más fácil que engorde.',
      name: 'Adulto joven',
      source: 'AAHA, 2019',
    },
  },
}

/* ---------- Fuentes ---------- */

export const petAgeSources = [
  {
    citation:
      'Patronek G.J., Waters D.J., Glickman L.T. Comparative longevity of pet dogs and humans: implications for gerontology research. J Gerontol A Biol Sci Med Sci. 1997;52A(3):B171-B178.',
    href: 'https://academic.oup.com/biomedgerontology/article/52A/3/B171/608152',
    label: 'Edad equivalente en perros según su peso (1997)',
  },
  {
    citation:
      'Montoya M. y col. Life expectancy tables for dogs and cats derived from clinical data. Front Vet Sci. 2023;10:1082102. Estudio financiado por Royal Canin.',
    href: 'https://doi.org/10.3389/fvets.2023.1082102',
    label: 'Esperanza de vida de los perros por tamaño (2023)',
  },
  {
    citation:
      'Creevy K.E. y col. 2019 AAHA Canine Life Stage Guidelines. J Am Anim Hosp Assoc. 2019;55:267-290.',
    href: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/',
    label: 'Etapas de vida del perro, guías de la AAHA (2019)',
  },
  {
    citation: '2021 AAHA/AAFP Feline Life Stage Guidelines. J Feline Med Surg. 2021.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10812130/',
    label: 'Etapas de vida del gato, guías de la AAHA y la AAFP (2021)',
  },
  {
    citation: 'American Association of Feline Practitioners, 2021.',
    href: 'https://old.catvets.com/public/PDFs/Infographics/AAFP_LifeStages.pdf',
    label: 'Tabla de edad del gato en años humanos de la AAFP (2021)',
  },
  {
    citation:
      'Januel C. y col. Cat brains age like humans: Translating Time shows pet cats live to be natural models for human aging. Biol Open. 2026;15(6):bio062604.',
    href: 'https://researchportal.bath.ac.uk/en/publications/cat-brains-age-like-humans-translating-time-shows-pet-cats-live-t/',
    label: 'Envejecimiento del cerebro en gatos y personas (2026)',
  },
  {
    citation:
      '2023 AAHA Senior Care Guidelines for Dogs and Cats. J Am Anim Hosp Assoc. 2023;59(1):1-21.',
    href: 'https://pubmed.ncbi.nlm.nih.gov/36584321/',
    label: 'Guías de la AAHA para perros y gatos senior (2023)',
  },
  {
    citation:
      'Wang T. y col. Quantitative translation of dog-to-human aging by conserved remodeling of the DNA methylome. Cell Syst. 2020.',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7484147/',
    label: 'Edad del perro según su ADN, en labradores (2020)',
  },
]
