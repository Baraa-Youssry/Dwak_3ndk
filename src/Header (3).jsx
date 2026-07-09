import React, { useState } from "react";
import { ShoppingCart, Bell, CircleUserRound, Menu, X, Sun, Moon, Languages } from "lucide-react";
import translations from "./translations";
import "./Subscriptions.css";

const NAV_KEYS = ["prescriptions", "inventory", "bundles", "analytics", "reports"];

/**
 * Header
 * Fixed top navbar used across every page: brand, nav links, search,
 * theme toggle, language toggle, and the cart / notifications / account icons.
 * Reuse it by dropping <Header /> at the top of any page — pass down the
 * same theme/lang state (and their setters) that your page/app already owns
 * so every page stays in sync.
 *
 * @param {string} activePage - key of the currently active nav link
 * @param {'light'|'dark'} theme - current theme
 * @param {function} onToggleTheme - flips theme between 'light' and 'dark'
 * @param {'en'|'ar'} lang - current language
 * @param {function} onToggleLang - flips lang between 'en' and 'ar'
 */
export default function Header({ activePage, theme, onToggleTheme, lang, onToggleLang }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-left">
          <span className="brand">{t.brand}</span>

          <nav className="nav-links">
            {NAV_KEYS.map((key) => (
              <a
                key={key}
                href="#"
                className={`nav-link${activePage === key ? " nav-link--active" : ""}`}
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>
        </div>

        <div className="topbar-right">
          <div className="search-wrap">
            <input type="text" className="search-input" placeholder={t.search} />
          </div>

          <div className="topbar-icons">
            <button
              type="button"
              className="icon-btn toggle-btn"
              onClick={onToggleLang}
              aria-label={t.langToggle}
              title={t.langToggle}
            >
              <Languages size={18} />
              <span className="toggle-label">{lang.toUpperCase()}</span>
            </button>

            <button
              type="button"
              className="icon-btn toggle-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? t.themeToggle.toLight : t.themeToggle.toDark}
              title={theme === "dark" ? t.themeToggle.toLight : t.themeToggle.toDark}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button type="button" className="icon-btn" aria-label="Cart">
              <ShoppingCart size={20} />
            </button>
            <button type="button" className="icon-btn" aria-label="Notifications">
              <Bell size={20} />
            </button>
            <button type="button" className="icon-btn" aria-label="Account">
              <CircleUserRound size={20} />
            </button>
          </div>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown nav */}
      {menuOpen && (
        <nav className="mobile-menu">
          {NAV_KEYS.map((key) => (
            <a
              key={key}
              href="#"
              className={`mobile-menu-link${activePage === key ? " mobile-menu-link--active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav[key]}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}