import { Helmet } from 'react-helmet-async'
import { useEffect } from 'react'

type SEOHeadProps = {
  /** Sin canonical (p. ej. la página 404): se omiten canonical y og:url. */
  canonicalPath?: string
  description: string
  noindex?: boolean
  ogImage?: string
  ogImageAlt?: string
  ogImageHeight?: number
  ogImageWidth?: number
  ogType?: string
  title: string
}

const defaultOgImage = '/images/og-vetkathia.jpg'
const defaultOgImageAlt =
  'Kathia, veterinaria de VetKathia: nutrición veterinaria online para perros y gatos'
const defaultOgImageHeight = 630
const defaultOgImageWidth = 1200
const fallbackSiteUrl = 'https://www.vetkathia.com'

function getSiteUrl() {
  const envSiteUrl = import.meta.env.VITE_SITE_URL as string | undefined

  if (envSiteUrl) return envSiteUrl.replace(/\/$/, '')

  return fallbackSiteUrl
}

function toAbsoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl

  return new URL(pathOrUrl, `${getSiteUrl()}/`).toString()
}

export function SEOHead({
  canonicalPath,
  description,
  noindex = false,
  ogImage = defaultOgImage,
  ogImageAlt = defaultOgImageAlt,
  ogImageHeight = defaultOgImageHeight,
  ogImageWidth = defaultOgImageWidth,
  ogType = 'website',
  title,
}: SEOHeadProps) {
  const canonicalUrl = canonicalPath ? toAbsoluteUrl(canonicalPath) : null
  const imageUrl = toAbsoluteUrl(ogImage)
  const robotsContent = noindex ? 'noindex,follow' : 'index,follow'

  useEffect(() => {
    document
      .querySelectorAll(
        'meta[data-vetkathia-fallback-description], meta[data-vetkathia-fallback-social], title[data-vetkathia-fallback-title]',
      )
      .forEach((element) => element.remove())
  }, [])

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robotsContent} />
      {canonicalUrl ? <link rel="canonical" href={canonicalUrl} /> : null}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content="es_ES" />
      <meta property="og:type" content={ogType} />
      {canonicalUrl ? <meta property="og:url" content={canonicalUrl} /> : null}
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={ogImageAlt} />
      <meta property="og:image:width" content={String(ogImageWidth)} />
      <meta property="og:image:height" content={String(ogImageHeight)} />
      <meta property="og:site_name" content="VetKathia" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={ogImageAlt} />
    </Helmet>
  )
}
