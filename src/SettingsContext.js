import { createContext, useContext } from 'react'

const LANG_KEY = 'app_lang'
const THEME_KEY = 'app_theme'

export const SettingsContext = createContext(null)

export function getInitialLang() {
  const saved = localStorage.getItem(LANG_KEY)
  return saved === 'en' || saved === 'ar' ? saved : 'ar'
}

export function getInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY)
  if (saved === 'dark' || saved === 'light') return saved
  return 'dark'
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) {
    throw new Error('useSettings must be used within a SettingsProvider')
  }
  return ctx
}
