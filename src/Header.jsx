import { Link } from 'react-router-dom'

function Header({ t, isAr, darkMode, setDarkMode,  setLang, minimal }) {
  return (
    <header className="top-app-bar">
      <div className="header-left">
        <Link to="/" className="brand">
          {t.brand}
        </Link>
        {!minimal && (
          <nav className="main-nav">
            <a href="#">{t.navHome}</a>
            <a href="#">{t.navPharmacies}</a>
            <a href="#">{t.navOffers}</a>
          </nav>
        )}
      </div>
      <div className="header-right">
        {!minimal && (
          <div className="search-box">
            <span className="material-symbols-outlined">search</span>
            <input type="text" placeholder={t.searchPlaceholder} />
          </div>
        )}
        {!minimal && (
          <>
            <button className="icon-btn" aria-label="Cart">
              <span className="material-symbols-outlined">shopping_cart</span>
              <span className="cart-badge">3</span>
            </button>
            <button className="icon-btn" aria-label="Account">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </>
        )}
        <button
          className="lang-toggle"
          onClick={() => setLang(isAr ? 'en' : 'ar')}
          aria-label="Toggle language"
        >
          {isAr ? 'EN' : 'AR'}
        </button>
        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          <span className="material-symbols-outlined">
            {darkMode ? 'light_mode' : 'dark_mode'}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header
