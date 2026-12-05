import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'aeoluswu_lang'

function resolveInitialLang() {
  if (typeof window === 'undefined') return 'en'
  const params = new URLSearchParams(window.location.search)
  const q = params.get('lang')
  if (q === 'en' || q === 'zh') return q
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'zh') return saved
  } catch {
    // Ignore storage errors in restricted contexts
  }
  return 'en'
}

export function useLang() {
  const [lang, setLangState] = useState(resolveInitialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  }, [lang])

  const setLang = useCallback((nextLang) => {
    const normalized = nextLang === 'zh' ? 'zh' : 'en'
    setLangState(normalized)
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized)
    } catch {
      // Ignore storage errors
    }
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', normalized)
      window.history.replaceState(null, '', url.pathname + url.search + url.hash)
    } catch {
      // Ignore URL errors
    }
  }, [])

  return [lang, setLang]
}
