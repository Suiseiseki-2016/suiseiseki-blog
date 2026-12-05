import { useEffect } from 'react'
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_ORIGIN, serializeJsonLd } from './siteMeta'

function upsertMeta(attrName, attrValue, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attrName, attrValue)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  if (!href) return
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function usePageMeta(meta) {
  useEffect(() => {
    if (!meta) return
    const title = meta.title || SITE_NAME
    const description = meta.description || ''
    const canonical = meta.canonical || `${SITE_ORIGIN}${window.location.pathname}`
    const ogTitle = meta.ogTitle || title
    const ogDescription = meta.ogDescription || description
    const ogType = meta.ogType || 'website'
    const ogImage = meta.ogImage || DEFAULT_OG_IMAGE

    document.title = title
    upsertMeta('name', 'description', description)
    upsertLink('canonical', canonical)

    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:type', ogType)
    upsertMeta('property', 'og:title', ogTitle)
    upsertMeta('property', 'og:description', ogDescription)
    upsertMeta('property', 'og:url', canonical)
    upsertMeta('property', 'og:image', ogImage)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', ogTitle)
    upsertMeta('name', 'twitter:description', ogDescription)
    upsertMeta('name', 'twitter:image', ogImage)

    let ldScript = document.getElementById('page-jsonld')
    if (meta.jsonLd) {
      if (!ldScript) {
        ldScript = document.createElement('script')
        ldScript.id = 'page-jsonld'
        ldScript.type = 'application/ld+json'
        document.head.appendChild(ldScript)
      }
      ldScript.textContent = serializeJsonLd(meta.jsonLd)
    } else if (ldScript) {
      ldScript.remove()
    }
  }, [meta])
}
