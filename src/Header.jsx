import { Link } from 'react-router-dom'

function Header(props) {
  const {
    t,
    isAr,
    darkMode,
    setDarkMode,
    lang,
    setLang,
    minimal,
    // alternative prop names used by some pages
    language,
    onToggleLanguage,
    theme,
    onToggleTheme,
    onToggleLang,
  } = props || {}

  const effectiveLang = lang ?? language ?? 'ar'
  const effectiveSetLang = setLang ?? onToggleLanguage ?? onToggleLang
  const effectiveDark = darkMode ?? theme === 'dark'
  const effectiveSetDark = setDarkMode ?? onToggleTheme
  const isArabic = isAr ?? effectiveLang === 'ar'

  const text = {
    brand: t?.brand ?? 'دواك عندك',
    navHome: t?.navHome ?? (isArabic ? 'الرئيسية' : 'Home'),
    navPharmacies: t?.navPharmacies ?? (isArabic ? 'الباقات' : 'Plans'),
    navOffers: t?.navOffers ?? (isArabic ? 'طلباتي' : 'Orders'),
    searchPlaceholder:
      t?.searchPlaceholder ??
      (isArabic ? 'ابحث عن الأدوية...' : 'Search medications...'),
  }

  const toggleLang = () => effectiveSetLang?.(isArabic ? 'en' : 'ar')
  const toggleDark = () => effectiveSetDark?.(!effectiveDark)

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
        {effectiveSetLang && (
          <button
            className="lang-toggle"
            onClick={toggleLang}
            aria-label="Toggle language"
          >
            {isArabic ? 'EN' : 'AR'}
          </button>
        )}
        {effectiveSetDark && (
          <button
            className="theme-toggle"
            onClick={toggleDark}
            aria-label="Toggle dark mode"
          >
            <span className="material-symbols-outlined">
              {effectiveDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        )}
      </div>
    </header>
  )
}

export default Header
