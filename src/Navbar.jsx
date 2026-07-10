import { Link, NavLink, useLocation } from 'react-router-dom'
import { Pill, ShoppingCart, Sun, Moon, Languages, LayoutDashboard } from 'lucide-react'
import { useSettings } from './SettingsContext'

const bar =
  'sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300 ' +
  'border-slate-200/70 bg-white/85 dark:border-white/[0.06] dark:bg-[#161b22]/90'
const navLink = 'hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
const liveBadge =
  'hidden lg:flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ' +
  'border-slate-200 bg-slate-50 text-slate-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400'
const iconBtn =
  'flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105 ' +
  'border-slate-200 bg-white text-slate-600 hover:bg-slate-100 ' +
  'dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/10'

export default function Navbar() {
  const settings = useSettings()
  const lang = settings.lang
  const isAr = lang === 'ar'
  const isDark = settings.theme === 'dark'
  const isHome = useLocation().pathname === '/'

  const homeSections = isAr
    ? [['البحث عن دواء', '#search-section'], ['الصيدليات', '#map-section'], ['رفع روشتة', '#upload-section']]
    : [['Search', '#search-section'], ['Pharmacies', '#map-section'], ['Upload Rx', '#upload-section']]

  const pages = isAr
    ? [['الأدوية', '/medications'], ['الصيدليات', '/pharmacies'], ['الباقات', '/subscriptions'], ['طلباتي', '/orders'], ['المخزون', '/inventory']]
    : [['Medications', '/medications'], ['Pharmacies', '/pharmacies'], ['Plans', '/subscriptions'], ['Orders', '/orders'], ['Inventory', '/inventory']]

  return (
    <header className={bar}>
      <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3.5">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
            <Pill className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-lg font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">
              دواك عندك
            </span>
            <span className="block text-[10px] font-semibold leading-none text-blue-500 dark:text-blue-400 mt-0.5">
              {isAr ? 'صيدليات مصر' : 'Egypt Pharmacies'}
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
          {isHome &&
            homeSections.map((item) => (
              <a key={item[1]} href={item[1]} className={navLink}>
                {item[0]}
              </a>
            ))}
          {isHome && <span className="h-4 w-px bg-slate-200 dark:bg-white/10" />}
          {pages.map((item) => (
            <NavLink key={item[1]} to={item[1]} className={navLink}>
              {item[0]}
            </NavLink>
          ))}
          <NavLink to="/dashboard" className={'inline-flex items-center gap-1.5 ' + navLink}>
            <LayoutDashboard className="h-4 w-4" />
            {isAr ? 'لوحة التحكم' : 'Dashboard'}
          </NavLink>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <div className={liveBadge}>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {isAr ? 'مُحدَّث الآن' : 'Live'}
          </div>

          <Link to="/cart" aria-label={isAr ? 'السلة' : 'Cart'} className={'relative ' + iconBtn}>
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
              3
            </span>
          </Link>

          <button onClick={settings.toggleLang} aria-label="Toggle language" className={iconBtn}>
            <Languages className="h-5 w-5" />
          </button>

          <button onClick={settings.toggleTheme} aria-label="Toggle theme" className={iconBtn}>
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
