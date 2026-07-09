import React, { useMemo, useState } from "react";
import {
  PackagePlus,
  Search,
  Check,
  Plus,
  Truck,
  ShieldCheck,
  PauseCircle,
  BellRing,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Header from "./Header";
import translations from "./translations";
import "./Subscriptions.css";

const TRUST_ICONS = [Truck, ShieldCheck, PauseCircle, BellRing];

const BASE_PRICE = 299; // EGP/mo — packaging, delivery & pharmacist review

const MEDICINES = [
  { id: "metformin", price: 60, name: { en: "Metformin 500mg", ar: "ميتفورمين 500 مجم" } },
  { id: "atorvastatin", price: 85, name: { en: "Atorvastatin 20mg", ar: "أتورفاستاتين 20 مجم" } },
  { id: "lisinopril", price: 70, name: { en: "Lisinopril 10mg", ar: "ليسينوبريل 10 مجم" } },
  { id: "amlodipine", price: 65, name: { en: "Amlodipine 5mg", ar: "أملوديبين 5 مجم" } },
  { id: "levothyroxine", price: 55, name: { en: "Levothyroxine 50mcg", ar: "ليفوثيروكسين 50 ميكروجرام" } },
  { id: "omeprazole", price: 50, name: { en: "Omeprazole 20mg", ar: "أوميبرازول 20 مجم" } },
  { id: "aspirin", price: 30, name: { en: "Aspirin 81mg", ar: "أسبرين 81 مجم" } },
  { id: "metoprolol", price: 75, name: { en: "Metoprolol 50mg", ar: "ميتوبرولول 50 مجم" } },
  { id: "insulin", price: 320, name: { en: "Insulin Glargine", ar: "إنسولين جلارجين" } },
  { id: "sertraline", price: 90, name: { en: "Sertraline 50mg", ar: "سيرترالين 50 مجم" } },
  { id: "losartan", price: 68, name: { en: "Losartan 50mg", ar: "لوسارتان 50 مجم" } },
  { id: "vitaminD", price: 40, name: { en: "Vitamin D3 1000IU", ar: "فيتامين د3 1000 وحدة" } },
];

const currency = (value, lang) => (lang === "ar" ? `${value.toLocaleString("en-US")} ج.م` : `E£${value.toLocaleString("en-US")}`);

export default function Bundles() {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("en");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(["metformin", "atorvastatin"]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));
  const toggleMedicine = (id) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));

  const t = translations[lang];
  const bp = t.bundlesPage;
  const dir = lang === "ar" ? "rtl" : "ltr";

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MEDICINES;
    return MEDICINES.filter((m) => m.name[lang].toLowerCase().includes(q));
  }, [query, lang]);

  const selectedMedicines = useMemo(
    () => MEDICINES.filter((m) => selected.includes(m.id)),
    [selected]
  );

  const medicinesTotal = selectedMedicines.reduce((sum, m) => sum + m.price, 0);
  const total = BASE_PRICE + medicinesTotal;

  return (
    <div className="page" data-theme={theme} dir={dir} lang={lang}>
      <Header
        activePage="bundles"
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
      />

      <main className="content">
        {/* Hero */}
        <section className="hero">
          <h1 className="hero-title">{bp.hero.title}</h1>
          <p className="hero-subtitle">{bp.hero.subtitle}</p>
        </section>

        {/* Bundle builder */}
        <section className="builder-section">
          <div className="builder-grid">
            {/* Medicine picker */}
            <div className="picker-panel">
              <h3 className="picker-title">{bp.builder.title}</h3>
              <p className="picker-subtitle">{bp.builder.subtitle}</p>

              <div className="search-field-wrap">
                <Search size={18} className="search-field-icon" />
                <input
                  type="text"
                  className="search-field-input"
                  placeholder={bp.builder.searchPlaceholder}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="medicine-grid">
                {filteredMedicines.map((med) => {
                  const isSelected = selected.includes(med.id);
                  return (
                    <button
                      type="button"
                      key={med.id}
                      className={`medicine-chip${isSelected ? " medicine-chip--selected" : ""}`}
                      onClick={() => toggleMedicine(med.id)}
                    >
                      <span className="medicine-chip-icon">
                        {isSelected ? <Check size={16} /> : <Plus size={16} />}
                      </span>
                      <span className="medicine-chip-name">{med.name[lang]}</span>
                      <span className="medicine-chip-price">{currency(med.price, lang)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Summary card */}
            <div className="plan-card plan-card--featured summary-card">
              <div className="plan-badge">{bp.summary.badge}</div>

              <div className="plan-icon plan-icon--accent">
                <PackagePlus size={22} />
              </div>
              <h3 className="plan-name">{bp.summary.name}</h3>
              <p className="plan-tagline">{bp.summary.tagline}</p>

              <div className="summary-selected">
                <span className="summary-selected-label">
                  {bp.builder.selectedCount(selectedMedicines.length)}
                </span>
                {selectedMedicines.length === 0 ? (
                  <p className="empty-state">{bp.builder.emptyState}</p>
                ) : (
                  <ul className="summary-selected-list">
                    {selectedMedicines.map((m) => (
                      <li key={m.id}>
                        <span>{m.name[lang]}</span>
                        <span>{currency(m.price, lang)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>{bp.summary.basePriceLabel}</span>
                  <span>{currency(BASE_PRICE, lang)}</span>
                </div>
                <div className="price-row">
                  <span>{bp.summary.medicinesLabel}</span>
                  <span>{currency(medicinesTotal, lang)}</span>
                </div>
                <div className="price-row price-row--total">
                  <span>{bp.summary.totalLabel}</span>
                  <span>
                    {currency(total, lang)}
                    <span className="plan-price-period"> {t.plans.basic.period}</span>
                  </span>
                </div>
              </div>

              <div className="plan-features">
                {bp.summary.features.map((feature) => (
                  <div className="plan-feature" key={feature}>
                    <CheckCircle2 size={20} className="feature-icon feature-icon--on" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              <button type="button" className="btn btn--primary">
                {bp.summary.cta}
              </button>
            </div>
          </div>
        </section>

        {/* Steps */}
        <section className="steps-section">
          <h2 className="trust-title">{bp.steps.title}</h2>
          <div className="steps-grid">
            {bp.steps.items.map((step, i) => (
              <div key={step.title} className="step-card">
                <span className="step-number">{i + 1}</span>
                <h4 className="trust-card-title">{step.title}</h4>
                <p className="trust-card-text">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust section */}
        <section className="trust-section">
          <h2 className="trust-title">{bp.trust.title}</h2>
          <div className="trust-grid">
            {bp.trust.items.map((item, i) => {
              const Icon = TRUST_ICONS[i];
              return (
                <div key={item.title} className="trust-card">
                  <Icon size={28} className="trust-icon" />
                  <h4 className="trust-card-title">{item.title}</h4>
                  <p className="trust-card-text">{item.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Promo banner */}
        <section
          className="promo"
          style={{
            backgroundImage:
              "url(https://lh3.googleusercontent.com/aida-public/AB6AXuA_0Cvd68I99n47DobskCqmczkCwSnDlV_0SrSag5of3pYx89raxX7h0Qyvl5kX4H_xf4BV75mW0d4eltzUiue67gVLs7SDG2doW3-IB_sK9vD2i_5SUerx1sRsKpuL7D5LYfTlCiTVmwEReS2eo8wCgN6h23H-Hkp1ZKGjky2tkTHt8zl76bCB2ABsII8tS8RWIkQ8lN4qt2uaKgKh3s_KagSjZ-n9pMUV7z1Ty2HfqS8tlRhzw7Rdyd8pixsgJgkbJwqVlTCiozQ)",
          }}
        >
          <div className="promo-overlay" />
          <div className="promo-content">
            <span className="promo-eyebrow">{bp.promo.eyebrow}</span>
            <h2 className="promo-title">{bp.promo.title}</h2>
            <p className="promo-text">{bp.promo.text}</p>
            <button type="button" className="btn btn--pill">
              {bp.promo.cta}
              <ArrowRight size={16} className="promo-cta-icon" />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-copy">{t.footer.copyright}</div>
          <div className="footer-links">
            {t.footer.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}