import { aboutCredentials } from './about'
import { type Guide, guideImage, guidesPageDescription, guidesUpdated } from './guides'
import { pathologyIncludes, pathologyPlans, plans, valuationPrice } from './plans'
import { siteConfig } from './site'

const fallbackSiteUrl = 'https://www.vetkathia.com'
const siteUrl = (
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? fallbackSiteUrl
).replace(/\/$/, '')

const schemaContext = 'https://schema.org'

const ids = {
  kathia: `${siteUrl}/#kathia`,
  serviceAcompanamiento: `${siteUrl}/#service-acompanamiento`,
  servicePatologiaCompleja: `${siteUrl}/#service-patologia-compleja`,
  servicePatologiaLeve: `${siteUrl}/#service-patologia-leve`,
  servicePlanPersonalizado: `${siteUrl}/#service-plan-personalizado`,
  serviceValoracion: `${siteUrl}/#service-valoracion`,
  vetkathia: `${siteUrl}/#vetkathia`,
  website: `${siteUrl}/#website`,
}

/** Meta description de /sobre-mi, igual en el JSON-LD de la página. */
export const aboutPageDescription = `Soy Kathia Sovero, veterinaria colegiada en Madrid (n.º ${aboutCredentials.licenseNumber}) y nutricionista de perros y gatos, también senior. Valoración online de 60 min: ${valuationPrice}.`

/** Meta description de /casos, igual en el JSON-LD de la página. */
export const casesPageDescription =
  'Digestión sensible, control de peso o una gata senior que bebía poco: historias de perros y gatos contadas con permiso. No garantizan resultados.'

/** Meta description de la calculadora de edad, igual en el JSON-LD de la página. */
export const petAgePageDescription =
  'Calcula gratis cuántos años humanos tiene tu perro o gato. Con tabla de edades por especie y peso, etapa de vida y consejos con sus fuentes citadas.'

type StructuredDataNode = Record<string, unknown>

type BreadcrumbItem = {
  name: string
  path: string
}

type FaqStructuredDataItem = {
  answer: string
  question: string
}

type PageStructuredDataConfig = {
  breadcrumb?: BreadcrumbItem[]
  description: string
  faqItems?: FaqStructuredDataItem[]
  /**
   * Servicios y ofertas con precio: solo en las páginas donde se ven todos los
   * precios (/, /planes y /faq). En el resto, ProfessionalService los cita por @id.
   */
  includeOffers?: boolean
  name: string
  pageType?: 'WebPage' | 'ProfilePage'
  path: string
  primaryEntityId?: string
}

type PlanStructuredDataDefinition = {
  description: string
  name: string
  offerId: string
  price: string
  /** Precio mínimo («desde»): se cierra tras la valoración. */
  fromPrice?: boolean
  serviceId: string
  serviceType: string
}

const areaServed = 'Servicio online en español para países hispanohablantes'

const socialProfileUrls = [
  ...(siteConfig.socialLinks ?? [])
    .filter((link) =>
      ['Instagram', 'TikTok', 'Facebook', 'YouTube'].includes(link.label),
    )
    .map((link) => link.href),
  ...(siteConfig.reviewProfileUrls ?? []),
].filter((href) => href.startsWith('https://'))

/** Primera letra en minúscula, sin tocar siglas ni marcas (PDF). */
function lowerFirst(text: string) {
  return text.charAt(0).toLowerCase() + text.slice(1)
}

const pathologyIncludesText = pathologyIncludes.map(lowerFirst).join(', ')

// Solo la patología compleja va tras la valoración; la leve se reserva directa.
function pathologyDescription(fromPrice: boolean) {
  const intro = fromPrice
    ? 'Plan con patología compleja, tras la valoración'
    : 'Plan con patología leve'

  return `${intro}: ${pathologyIncludesText}. Kathia confirma en la videollamada si corresponde.`
}

const planDefinitions: PlanStructuredDataDefinition[] = [
  ...[
    { id: ids.serviceValoracion, serviceType: 'Valoración nutricional online' },
    { id: ids.servicePlanPersonalizado, serviceType: 'Plan nutricional personalizado online' },
    { id: ids.serviceAcompanamiento, serviceType: 'Plan nutricional online con acompañamiento' },
  ].map(({ id, serviceType }, index) => ({
    description: `${plans[index].description} ${plans[index].bestFor}`,
    name: plans[index].name,
    offerId: `${id}-offer`,
    price: String(plans[index].amount),
    serviceId: id,
    serviceType,
  })),
  ...pathologyPlans.map((plan) => {
    const id =
      plan.key === 'pathology-mild' ? ids.servicePatologiaLeve : ids.servicePatologiaCompleja

    return {
      description: `${pathologyDescription(plan.fromPrice)} Ejemplos: ${plan.examples}`,
      name: `Plan con patología: ${plan.name.toLowerCase()}`,
      fromPrice: plan.fromPrice,
      offerId: `${id}-offer`,
      price: String(plan.amount),
      serviceId: id,
      serviceType: 'Plan nutricional online para animales con patología',
    }
  }),
]

function absoluteUrl(path: string) {
  if (path === '/') {
    return `${siteUrl}/`
  }

  return `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
}

function fragmentUrl(path: string, fragment: string) {
  return path === '/'
    ? `${siteUrl}/#${fragment}`
    : `${absoluteUrl(path)}#${fragment}`
}

function createGraph(nodes: StructuredDataNode[]) {
  return {
    '@context': schemaContext,
    '@graph': nodes,
  }
}

function withContext(node: StructuredDataNode) {
  return {
    '@context': schemaContext,
    ...node,
  }
}

const websiteNode = {
  '@id': ids.website,
  '@type': 'WebSite',
  description:
    'Nutrición veterinaria online para perros y gatos con Kathia, veterinaria nutricionista.',
  inLanguage: 'es',
  name: 'VetKathia',
  publisher: {
    '@id': ids.vetkathia,
  },
  url: absoluteUrl('/'),
}

const vetKathiaNode = {
  '@id': ids.vetkathia,
  '@type': 'ProfessionalService',
  areaServed,
  description:
    'Nutrición veterinaria online para perros y gatos: valoración de 60 minutos por videollamada y, si el caso lo necesita, plan de alimentación personalizado, con acompañamiento o adaptado a una patología.',
  founder: {
    '@id': ids.kathia,
  },
  makesOffer: planDefinitions.map((plan) => ({
    '@id': plan.offerId,
  })),
  name: 'VetKathia',
  ...(socialProfileUrls.length > 0 ? { sameAs: socialProfileUrls } : {}),
  serviceType: 'Nutrición veterinaria online',
  url: absoluteUrl('/'),
}

const kathiaPersonNode = {
  '@id': ids.kathia,
  '@type': 'Person',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidad Alfonso X el Sabio',
  },
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Colegiación profesional',
      name: `Veterinaria colegiada n.º ${aboutCredentials.licenseNumber}`,
      recognizedBy: {
        '@type': 'Organization',
        name: 'Colegio Oficial de Veterinarios de Madrid',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Posgrado',
      name: `${aboutCredentials.postgraduate.name} (${aboutCredentials.postgraduate.title})`,
      recognizedBy: {
        '@type': 'CollegeOrUniversity',
        name: aboutCredentials.postgraduate.university,
      },
    },
  ],
  description:
    'Veterinaria colegiada dedicada a la nutrición de perros y gatos, también senior. Atiende online por videollamada.',
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Veterinaria nutricionista',
  },
  image: absoluteUrl('/images/kathia-vet-900.webp'),
  jobTitle: 'Veterinaria nutricionista',
  knowsLanguage: 'es',
  knowsAbout: [
    'Nutrición veterinaria',
    'Alimentación de perros y gatos',
    'Dieta casera para perros y gatos',
    'Alimentación de perros y gatos senior',
  ],
  memberOf: {
    '@type': 'Organization',
    name: 'Colegio Oficial de Veterinarios de Madrid',
  },
  name: 'Kathia Sovero',
  url: absoluteUrl('/sobre-mi'),
  worksFor: {
    '@id': ids.vetkathia,
  },
}

function createPlanNodes() {
  return planDefinitions.flatMap((definition) => {
    return [
      {
        '@id': definition.serviceId,
        '@type': 'Service',
        areaServed,
        availableChannel: {
          '@type': 'ServiceChannel',
          availableLanguage: 'es',
          serviceUrl: absoluteUrl('/planes'),
        },
        description: definition.description,
        name: definition.name,
        offers: {
          '@id': definition.offerId,
        },
        provider: {
          '@id': ids.vetkathia,
        },
        serviceType: definition.serviceType,
        url: absoluteUrl('/planes'),
      },
      {
        '@id': definition.offerId,
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        itemOffered: {
          '@id': definition.serviceId,
        },
        name: definition.name,
        ...(definition.fromPrice
          ? {
              priceSpecification: {
                '@type': 'PriceSpecification',
                minPrice: definition.price,
                priceCurrency: 'EUR',
              },
            }
          : { price: definition.price, priceCurrency: 'EUR' }),
        seller: {
          '@id': ids.vetkathia,
        },
        url: absoluteUrl('/planes'),
      },
    ]
  })
}

function createWebPageNode({
  description,
  name,
  pageType = 'WebPage',
  path,
  primaryEntityId = ids.vetkathia,
}: PageStructuredDataConfig) {
  return {
    '@id': fragmentUrl(path, 'webpage'),
    '@type': pageType,
    about: {
      '@id': primaryEntityId,
    },
    description,
    inLanguage: 'es',
    isPartOf: {
      '@id': ids.website,
    },
    mainEntity: {
      '@id': primaryEntityId,
    },
    name,
    url: absoluteUrl(path),
  }
}

function createBreadcrumbNode(items: BreadcrumbItem[]) {
  const lastItem = items.at(-1)

  return {
    '@id': lastItem
      ? fragmentUrl(lastItem.path, 'breadcrumb')
      : `${siteUrl}/#breadcrumb`,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      item: absoluteUrl(item.path),
      name: item.name,
      position: index + 1,
    })),
  }
}

function createFaqNode(items: FaqStructuredDataItem[], path: string) {
  return {
    '@id': fragmentUrl(path, 'faq'),
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
      name: item.question,
    })),
  }
}

function createPageGraph({
  breadcrumb,
  faqItems,
  includeOffers = false,
  ...page
}: PageStructuredDataConfig) {
  return createGraph([
    websiteNode,
    vetKathiaNode,
    kathiaPersonNode,
    createWebPageNode(page),
    ...(includeOffers ? createPlanNodes() : []),
    ...(breadcrumb ? [createBreadcrumbNode(breadcrumb)] : []),
    ...(faqItems && faqItems.length > 0
      ? [createFaqNode(faqItems, page.path)]
      : []),
  ])
}

export const vetKathiaServiceStructuredData = withContext(vetKathiaNode)
export const websiteStructuredData = withContext(websiteNode)
export const kathiaPersonStructuredData = withContext(kathiaPersonNode)
export const plansOfferCatalogStructuredData = createGraph(createPlanNodes())

export function createHomeStructuredData(
  faqItems?: FaqStructuredDataItem[],
) {
  return createPageGraph({
    includeOffers: true,
    breadcrumb: [{ name: 'Inicio', path: '/' }],
    description:
      'Nutrición veterinaria online para perros y gatos, también senior. Valoración de 60 minutos por videollamada con Kathia, veterinaria nutricionista.',
    faqItems,
    name: 'Veterinaria nutricionista online para perros y gatos | VetKathia',
    path: '/',
  })
}

export function createPlansStructuredData(
  faqItems?: FaqStructuredDataItem[],
) {
  return createPageGraph({
    includeOffers: true,
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Planes', path: '/planes' },
    ],
    description:
      `Planes de nutrición veterinaria online para perros y gatos: valoración de 60 minutos por ${valuationPrice}, o plan personalizado, con acompañamiento o con patología leve reservado directamente con la valoración incluida. La patología compleja, solo tras la valoración.`,
    faqItems,
    name: 'Planes y precios de nutrición veterinaria online | VetKathia',
    path: '/planes',
    primaryEntityId: ids.vetkathia,
  })
}

export function createFaqPageStructuredData(
  faqItems: FaqStructuredDataItem[],
) {
  return createPageGraph({
    includeOffers: true,
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    description:
      '¿Es solo BARF? ¿También para gatos? ¿Cuánto tarda el plan? Respuestas sobre la consulta online de nutrición veterinaria: pagos, plazos, citas y límites.',
    faqItems,
    name: 'Preguntas frecuentes sobre nutrición veterinaria online | VetKathia',
    path: '/faq',
    primaryEntityId: fragmentUrl('/faq', 'faq'),
  })
}

export function createAboutPageStructuredData() {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Sobre mí', path: '/sobre-mi' },
    ],
    description:
      aboutPageDescription,
    name: 'Kathia Sovero, veterinaria nutricionista online | VetKathia',
    pageType: 'ProfilePage',
    path: '/sobre-mi',
    primaryEntityId: ids.kathia,
  })
}

export function createCasesPageStructuredData() {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Historias reales', path: '/casos' },
    ],
    description:
      casesPageDescription,
    name: 'Casos reales de alimentación de perros y gatos | VetKathia',
    path: '/casos',
  })
}

export function createDietTestPageStructuredData() {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Test de alimentación', path: '/test-alimentacion' },
    ],
    description:
      'Test gratuito de 1 minuto: siete preguntas basadas en guías veterinarias (WSAVA, AAHA) para saber si la alimentación de tu perro o gato merece una revisión.',
    name: 'Test: ¿necesita tu perro o gato revisar su dieta? | VetKathia',
    path: '/test-alimentacion',
  })
}

export function createPetAgePageStructuredData() {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Calculadora de edad', path: '/calculadora-edad-perro-gato' },
    ],
    description: petAgePageDescription,
    name: 'Calculadora de edad de perros y gatos en años humanos | VetKathia',
    path: '/calculadora-edad-perro-gato',
  })
}

export function createGuidesPageStructuredData() {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Guías', path: '/guias' },
    ],
    description: guidesPageDescription,
    name: 'Guías de alimentación para perros | VetKathia',
    path: '/guias',
  })
}

export function createGuidePageStructuredData(guide: Guide, faqItems: FaqStructuredDataItem[]) {
  const articleId = fragmentUrl(guide.path, 'article')
  const page = createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Guías', path: '/guias' },
      { name: guide.heading, path: guide.path },
    ],
    description: guide.description,
    faqItems,
    name: guide.seoTitle,
    path: guide.path,
    primaryEntityId: articleId,
  })

  return createGraph([
    ...page['@graph'],
    {
      '@id': articleId,
      '@type': 'Article',
      author: { '@id': ids.kathia },
      dateModified: guidesUpdated.iso,
      datePublished: '2027-01-01',
      description: guide.description,
      headline: guide.heading,
      image: absoluteUrl(guideImage(guide.slug, 1200)),
      inLanguage: 'es',
      mainEntityOfPage: { '@id': fragmentUrl(guide.path, 'webpage') },
      publisher: { '@id': ids.vetkathia },
    },
  ])
}

export function createBreadcrumbStructuredData(items: BreadcrumbItem[]) {
  return withContext(createBreadcrumbNode(items))
}

export function createFaqStructuredData(items: FaqStructuredDataItem[]) {
  return withContext(createFaqNode(items, '/faq'))
}
