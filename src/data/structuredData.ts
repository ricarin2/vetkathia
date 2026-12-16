import { aboutCredentials } from './about'
import { homeVisit, pathologyIncludes, pathologyPlans, plans } from './plans'
import { siteConfig } from './site'

const fallbackSiteUrl = 'https://www.vetkathia.com'
const siteUrl = (
  (import.meta.env.VITE_SITE_URL as string | undefined) ?? fallbackSiteUrl
).replace(/\/$/, '')

const schemaContext = 'https://schema.org'

const ids = {
  kathia: `${siteUrl}/#kathia`,
  serviceAcompanamiento: `${siteUrl}/#service-acompanamiento`,
  serviceDomicilio: `${siteUrl}/#service-valoracion-domicilio`,
  servicePatologiaCompleja: `${siteUrl}/#service-patologia-compleja`,
  servicePatologiaLeve: `${siteUrl}/#service-patologia-leve`,
  servicePlanPersonalizado: `${siteUrl}/#service-plan-personalizado`,
  serviceValoracion: `${siteUrl}/#service-valoracion`,
  vetkathia: `${siteUrl}/#vetkathia`,
  website: `${siteUrl}/#website`,
}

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
  name: string
  path: string
  primaryEntityId?: string
}

type PlanStructuredDataDefinition = {
  description: string
  name: string
  offerId: string
  price: string
  serviceId: string
  serviceType: string
  /** Solo la consulta a domicilio: zona y horario propios. */
  areaServed?: unknown
  hoursAvailable?: unknown
}

const spain = { '@type': 'Country', name: 'España' }
const madridRegion = { '@type': 'AdministrativeArea', name: homeVisit.area }

// Online: toda España (y quien hable español desde otro país, como dice la FAQ).
const areaServed = [spain, 'Servicio online en español para países hispanohablantes']

// Horario de la ficha de Google: lunes a viernes, 10:00-19:00. Sin dirección pública.
const openingHours = {
  '@type': 'OpeningHoursSpecification',
  closes: '19:00',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(
    (day) => `https://schema.org/${day}`,
  ),
  opens: '10:00',
}

const socialProfileUrls = [
  ...(siteConfig.socialLinks ?? [])
    .filter((link) =>
      ['Instagram', 'TikTok', 'Facebook', 'YouTube'].includes(link.label),
    )
    .map((link) => link.href),
  ...(siteConfig.reviewProfileUrls ?? []),
].filter((href) => href.startsWith('https://'))

function toPriceValue(price: string) {
  return price.replace(/[^\d,.]/g, '').replace(',', '.')
}

const pathologyDescription = `Plan con patología, tras la valoración: ${pathologyIncludes
  .join(', ')
  .toLowerCase()}. Kathia confirma en la videollamada si corresponde.`

const planDefinitions: PlanStructuredDataDefinition[] = [
  ...[
    { id: ids.serviceValoracion, serviceType: 'Valoración nutricional online' },
    { id: ids.servicePlanPersonalizado, serviceType: 'Plan nutricional personalizado online' },
    { id: ids.serviceAcompanamiento, serviceType: 'Plan nutricional online con acompañamiento' },
  ].map(({ id, serviceType }, index) => ({
    description: `${plans[index].description} ${plans[index].bestFor}`,
    name: plans[index].name,
    offerId: `${id}-offer`,
    price: toPriceValue(plans[index].price),
    serviceId: id,
    serviceType,
  })),
  {
    areaServed: madridRegion,
    description: `${homeVisit.summary} ${homeVisit.hours}. Solo en la ${homeVisit.area}.`,
    hoursAvailable: openingHours,
    name: homeVisit.name,
    offerId: `${ids.serviceDomicilio}-offer`,
    price: toPriceValue(homeVisit.price),
    serviceId: ids.serviceDomicilio,
    serviceType: 'Valoración nutricional veterinaria a domicilio',
  },
  ...pathologyPlans.map((plan) => {
    const id =
      plan.key === 'pathology-mild' ? ids.servicePatologiaLeve : ids.servicePatologiaCompleja

    return {
      description: `${pathologyDescription} Ejemplos: ${plan.examples}`,
      name: `Plan con patología: ${plan.name.toLowerCase()}`,
      offerId: `${id}-offer`,
      price: toPriceValue(plan.price),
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
  areaServed: [spain, madridRegion],
  description:
    'Nutrición veterinaria para perros y gatos: valoración de 60 minutos por videollamada en toda España o a domicilio en la Comunidad de Madrid y, si el caso lo necesita, plan de alimentación personalizado, con acompañamiento o adaptado a una patología. No sustituye urgencias ni el seguimiento clínico habitual.',
  founder: {
    '@id': ids.kathia,
  },
  makesOffer: planDefinitions.map((plan) => ({
    '@id': plan.offerId,
  })),
  name: 'VetKathia',
  openingHoursSpecification: openingHours,
  ...(socialProfileUrls.length > 0 ? { sameAs: socialProfileUrls } : {}),
  serviceType: 'Nutrición veterinaria online y a domicilio',
  url: absoluteUrl('/'),
}

const kathiaPersonNode = {
  '@id': ids.kathia,
  '@type': 'Person',
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Universidad Alfonso X el Sabio',
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'Colegiación profesional',
    name: `Veterinaria colegiada n.º ${aboutCredentials.licenseNumber}`,
    recognizedBy: {
      '@type': 'Organization',
      name: 'Colegio Oficial de Veterinarios de Madrid',
    },
  },
  image: absoluteUrl('/images/kathia-vet-900.webp'),
  jobTitle: 'Veterinaria nutricionista',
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
        areaServed: definition.areaServed ?? areaServed,
        ...(definition.hoursAvailable ? { hoursAvailable: definition.hoursAvailable } : {}),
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
        price: definition.price,
        priceCurrency: 'EUR',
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
  path,
  primaryEntityId = ids.vetkathia,
}: PageStructuredDataConfig) {
  return {
    '@id': fragmentUrl(path, 'webpage'),
    '@type': 'WebPage',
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
  ...page
}: PageStructuredDataConfig) {
  return createGraph([
    websiteNode,
    vetKathiaNode,
    kathiaPersonNode,
    createWebPageNode(page),
    ...createPlanNodes(),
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
    breadcrumb: [{ name: 'Inicio', path: '/' }],
    description:
      'Nutrición veterinaria para perros y gatos, también senior. Valoración de 60 minutos con Kathia, veterinaria nutricionista: por videollamada en toda España o a domicilio en la Comunidad de Madrid.',
    faqItems,
    name: 'Nutrición veterinaria online para perros y gatos | VetKathia',
    path: '/',
  })
}

export function createPlansStructuredData(
  faqItems?: FaqStructuredDataItem[],
) {
  return createPageGraph({
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'Planes', path: '/planes' },
    ],
    description:
      'Planes de nutrición veterinaria para perros y gatos: valoración de 60 minutos por 59 € (videollamada) o 99 € (a domicilio en la Comunidad de Madrid). Después, solo si lo necesita, plan personalizado, con acompañamiento o con patología.',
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
    breadcrumb: [
      { name: 'Inicio', path: '/' },
      { name: 'FAQ', path: '/faq' },
    ],
    description:
      'Dudas frecuentes sobre nutrición veterinaria online para perros y gatos: dieta cocinada, BARF, mixta, seniors, transición, pago y límites del servicio.',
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
      'Kathia, veterinaria colegiada dedicada a la nutrición de perros y gatos. Consulta por videollamada en toda España o a domicilio en la Comunidad de Madrid, con criterio veterinario y adaptada a cada caso.',
    name: 'Kathia, veterinaria de nutrición online | VetKathia',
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
      'Historias compartidas con permiso por familias que revisaron con Kathia la alimentación de su perro o gato.',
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
      'Test gratuito de 1 minuto: seis preguntas para saber si la alimentación de tu perro o gato merece una revisión veterinaria.',
    name: 'Test: ¿necesita tu perro o gato revisar su dieta? | VetKathia',
    path: '/test-alimentacion',
  })
}

export function createBreadcrumbStructuredData(items: BreadcrumbItem[]) {
  return withContext(createBreadcrumbNode(items))
}

export function createFaqStructuredData(items: FaqStructuredDataItem[]) {
  return withContext(createFaqNode(items, '/faq'))
}
