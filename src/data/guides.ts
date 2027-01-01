export type GuideSlug =
  | 'pienso-a-comida-natural'
  | 'alimentar-perro-senior'
  | 'comida-casera-perros'

export type Guide = {
  /** Consejos que son criterio profesional de Kathia y no resultado de un estudio. */
  criteria: string
  /** Resumen de una línea para el listado y las guías relacionadas. */
  summary: string
  /** Meta description, igual en el JSON-LD. */
  description: string
  heading: string
  /** Nombre del archivo en public/images/guias. Si cambias la foto, cámbiale el nombre: se guarda 7 días en el navegador. */
  image: string
  imageAlt: string
  path: string
  seoTitle: string
  slug: GuideSlug
}

/** Última actualización del texto. Cámbiala solo si cambia el contenido. */
export const guidesUpdated = { iso: '2027-01-01', label: '1 de enero de 2027' }

// El texto de cada guía está en src/content/guias/<slug>.md, con sus fuentes.
export const guides: Record<GuideSlug, Guide> = {
  'pienso-a-comida-natural': {
    criteria:
      'Los plazos de 21 y 14 días, dar cada tipo de comida en tomas separadas, dejar las vísceras para el final y empezar por prebióticos o posbióticos',
    description:
      'Cambia de pienso a comida natural en unos 21 días: calendario, pasos, qué hacer si tu perro tiene heces blandas o diarrea y cuándo ir al veterinario.',
    heading: 'Cómo cambiar de pienso a comida natural a tu perro',
    image: 'kathia-yorkshire',
    imageAlt: 'Kathia sonríe con un yorkshire en brazos y un cuenco de comida natural en la mano',
    path: '/guias/pienso-a-comida-natural',
    seoTitle: 'Cambiar de pienso a comida natural: guía para perros',
    slug: 'pienso-a-comida-natural',
    summary: 'Cuántos días tarda, cómo hacerlo paso a paso y qué hacer si tiene diarrea.',
  },
  'alimentar-perro-senior': {
    criteria: 'Preferir las cápsulas de omega-3 a los aceites y dar los distintos tipos de comida en tomas separadas',
    description:
      'Qué debe comer un perro senior, cuánta proteína necesita, si le conviene un pienso senior, qué suplementos funcionan y qué hacer si no quiere comer.',
    heading: 'Qué debe comer un perro senior',
    image: 'perros-y-gatos',
    imageAlt: 'Ilustración de varios perros y gatos, con un perro mayor de cara blanca en el centro',
    path: '/guias/alimentar-perro-senior',
    seoTitle: 'Qué debe comer un perro senior: guía veterinaria',
    slug: 'alimentar-perro-senior',
    summary: 'Cantidad, proteína, pienso senior, suplementos y qué hacer si come menos.',
  },
  'comida-casera-perros': {
    criteria:
      'No usar arroz ni harinas, empezar por comida cocinada antes de la cruda y hacer el cambio en unos 21 días',
    description:
      'Qué debe llevar la comida casera para perros, qué suplementos necesita, alimentos prohibidos, cocinada o BARF y cuánto dura en la nevera.',
    heading: 'Comida casera para perros: qué debe llevar y qué evitar',
    image: 'kathia-perro-cuenco',
    imageAlt: 'Kathia con un cuenco de comida casera junto a un perro grande',
    path: '/guias/comida-casera-perros',
    seoTitle: 'Comida casera para perros: qué debe llevar | VetKathia',
    slug: 'comida-casera-perros',
    summary: 'Ingredientes, suplementos, alimentos prohibidos y si es mejor cocinada o BARF.',
  },
}

export const guideImage = (slug: GuideSlug, width: 640 | 1200) =>
  `/images/guias/${guides[slug].image}-${width}.webp`

/** Foto para compartir en redes (JPG, 1200 × 900). */
export const guideShareImage = (slug: GuideSlug) => `/images/guias/${guides[slug].image}-1200.jpg`

export const guideList = Object.values(guides)

export const guidesPageDescription =
  'Guías de alimentación para perros, claras y con fuentes: cómo cambiar de pienso a comida natural, qué debe comer un perro senior y cómo hacer comida casera.'
