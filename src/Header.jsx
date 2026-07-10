import { Link } from 'react-router-dom'
import { useSettings } from './SettingsContext'

function Header({ t, minimal }) {
  const { lang, toggleLang, theme, toggleTheme } = useSettings()
  const isArabic = lang === 'ar'
  const isDark = theme === 'dark'

  const text = {
    brand: t?.brand ?? 'دواك عندك',
    navHome: t?.navHome ?? (isArabic ? 'الرئيسية' : 'Home'),
    navPharmacies: t?.navPharmacies ?? (isArabic ? 'الباقات' : 'Plans'),
    navOffers: t?.navOffers ?? (isArabic ? 'طلباتي' : 'Orders'),
    searchPlaceholder:
      t?.searchPlaceholder ??
      (isArabic ? 'ابحث عن الأدوية...' : 'Search medications...'),
  }

  return (
    <header className="top-app-bar">
      <div className="header-left">
        <Link to="/" className="brand">
          {text.brand}
        </Link>
        {!minimal && (
          <nav className="main-nav">
            <Link to="/">{text.navHome}</Link>
            <Link to="/subscriptions">{text.navPharmacies}</Link>
            <Link to="/orders">{text.navOffers}</Link>
          </nav>
        )}
      </div>
      <div className="header-right">
        {!minimal && (
          <div className="search-box">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder={text.searchPlaceholder} />
          </div>
        )}
        {!minimal && (
          <>
            <Link to="/cart" className="icon-btn" aria-label="Cart">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="cart-badge">3</span>
            </Link>
            <Link to="/dashboard" className="icon-btn" aria-label="Account">
              <span className="material-symbols-outlined">account_circle</span>
            </Link>
          </>
        )}
        <button
          className="lang-toggle"
          onClick={toggleLang}
          aria-label="Toggle language"
        >
          {isArabic ? 'EN' : 'AR'}
        </button>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          <span className="material-symbols-outlined">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header
