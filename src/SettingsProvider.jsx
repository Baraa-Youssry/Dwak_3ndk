import { useEffect, useState } from 'react'
import {
  SettingsContext,
  getInitialLang,
  getInitialTheme,
} from './SettingsContext'

const LANG_KEY = 'app_lang'
const THEME_KEY = 'app_theme'

export function SettingsProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang)
  const [theme, setTheme] = useState(getInitialTheme)

  // Language -> html lang/dir + data-language (used by Orders/Subscriptions CSS)
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang)
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'ar' ? 'rtl' : 'ltr'
    html.setAttribute('data-language', lang)
  }, [lang])

  // Theme -> drives ALL three CSS mechanisms at once so every page stays in sync:
  //   .dark class       -> Home (Tailwind) + Cart/Checkout (App.css)
  //   data-theme attr   -> Orders / Subscriptions
  //   light-theme class -> Dashboard / Inventory (admin.css, inverse logic)
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme)
    const html = document.documentElement
    html.classList.toggle('dark', theme === 'dark')
    html.setAttribute('data-theme', theme)
    html.classList.toggle('light-theme', theme === 'light')
  }, [theme])

  const toggleLang = () => setLang((l) => (l === 'ar' ? 'en' : 'ar'))
  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const value = { lang, setLang, toggleLang, theme, setTheme, toggleTheme }

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  )
}
