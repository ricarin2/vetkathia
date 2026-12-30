export type GuideSlug =
  | 'pienso-a-comida-natural'
  | 'alimentar-perro-senior'
  | 'comida-casera-perros'

export type Guide = {
  /** Resumen de una línea para el listado y las guías relacionadas. */
  summary: string
  /** Meta description, igual en el JSON-LD. */
  description: string
  heading: string
  path: string
  seoTitle: string
  slug: GuideSlug
}

/** Última revisión del texto (Kathia y Ricardo). Cámbiala solo si cambia el contenido. */
export const guidesReviewed = { iso: '2026-12-30', label: '30 de diciembre de 2026' }

// El texto de cada guía está en src/content/guias/<slug>.md, con sus fuentes.
export const guides: Record<GuideSlug, Guide> = {
  'pienso-a-comida-natural': {
    description:
      'Cómo pasar a tu perro del pienso a la comida natural en unos 21 días, qué hacer si se le ablandan las heces y cuándo llamar al veterinario.',
    heading: 'Cómo pasar del pienso a la comida natural sin provocarle diarrea',
    path: '/guias/pienso-a-comida-natural',
    seoTitle: 'Del pienso a la comida natural sin diarrea | VetKathia',
    slug: 'pienso-a-comida-natural',
    summary: 'Cuánto dura el cambio, cómo hacerlo y qué hacer si se le ablandan las heces.',
  },
  'alimentar-perro-senior': {
    description:
      'Calorías, proteína, piensos «senior» y suplementos: qué necesita un perro mayor según los estudios y qué señales debes consultar con su veterinario.',
    heading: 'Cómo alimentar a un perro senior',
    path: '/guias/alimentar-perro-senior',
    seoTitle: 'Cómo alimentar a un perro senior | VetKathia',
    slug: 'alimentar-perro-senior',
    summary: 'Calorías, proteína, suplementos y las señales que conviene vigilar en casa.',
  },
  'comida-casera-perros': {
    description:
      'Qué debe llevar la comida casera para perros, ocho errores comunes y los alimentos que no debe comer. Con estudios y fuentes veterinarias.',
    heading: 'Comida casera para perros: qué debe llevar y errores comunes',
    path: '/guias/comida-casera-perros',
    seoTitle: 'Comida casera para perros: qué debe llevar | VetKathia',
    slug: 'comida-casera-perros',
    summary: 'Qué no puede faltar, qué alimentos evitar y si es mejor cocinada o cruda.',
  },
}

export const guideList = Object.values(guides)

export const guidesPageDescription =
  'Guías de alimentación para perros revisadas por una veterinaria: cambiar de pienso a comida natural, alimentar a un perro senior y cocinar en casa.'
