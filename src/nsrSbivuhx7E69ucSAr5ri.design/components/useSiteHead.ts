import { useEffect } from 'react'

const SITE = 'https://shreyaspawar.com/'
const TITLE = 'Shreyas Pawar | UI/UX, Product and Website Designer'
const DESCRIPTION =
  'Shreyas Pawar is a UI/UX and Website Designer creating thoughtful digital experiences through human-centred thinking, design craft and purposeful use of AI.'

/** The hero artwork. Sharing services need a full address, so this one stays on its public URL. */
const IMAGE = 'https://cdn.magicpatterns.com/patterns/generated-images/0ce64906-8571-478c-86ae-79f2fa3ba782.jpg'
const IMAGE_ALT = 'A traveller on a ridge, looking through a vast ring of light towards a distant city.'

/** The hero's star, in the site's charcoal and orange. */
const ICON = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#191817"/><path transform="translate(8 8)" d="M16 0c1 10 6 15 16 16-10 1-15 6-16 16-1-10-6-15-16-16C10 15 15 10 16 0Z" fill="#f36b21"/></svg>'
)}`

/** The page's title, description, sharing details and icon. The host serves the page's HTML, so they are set here. */
export function useSiteHead() {
  useEffect(() => {
    document.title = TITLE
    document.documentElement.lang = 'en'
    if (!document.head.querySelector('meta[name="viewport"]')) meta('name', 'viewport', 'width=device-width, initial-scale=1')
    meta('name', 'description', DESCRIPTION)
    meta('property', 'og:type', 'website')
    meta('property', 'og:site_name', 'Shreyas Pawar')
    meta('property', 'og:title', TITLE)
    meta('property', 'og:description', DESCRIPTION)
    meta('property', 'og:url', SITE)
    meta('property', 'og:image', IMAGE)
    meta('property', 'og:image:width', '1376')
    meta('property', 'og:image:height', '768')
    meta('property', 'og:image:alt', IMAGE_ALT)
    meta('name', 'twitter:card', 'summary_large_image')
    meta('name', 'twitter:title', TITLE)
    meta('name', 'twitter:description', DESCRIPTION)
    meta('name', 'twitter:image', IMAGE)
    link('canonical', SITE)
    link('icon', ICON)
  }, [])
}

function meta(key: 'name' | 'property', value: string, content: string) {
  const tag = document.head.querySelector(`meta[${key}="${value}"]`) ?? document.head.appendChild(document.createElement('meta'))
  tag.setAttribute(key, value)
  tag.setAttribute('content', content)
}

function link(rel: string, href: string) {
  const tag = document.head.querySelector(`link[rel="${rel}"]`) ?? document.head.appendChild(document.createElement('link'))
  tag.setAttribute('rel', rel)
  tag.setAttribute('href', href)
}
