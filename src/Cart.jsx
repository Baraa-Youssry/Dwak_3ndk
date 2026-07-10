import { useNavigate, Link } from 'react-router-dom'
import Header from './Header'
import { text, crossSell, formatEGP } from './data'
import './Cart.css'

function Cart({ darkMode, setDarkMode, lang, setLang, items, setItems }) {
  const navigate = useNavigate()
  const t = text[lang]
  const isAr = lang === 'ar'

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, qty: Math.max(1, it.qty + delta) } : it
      )
    )
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((it) => it.id !== id))
  }

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)
  const taxes = subtotal * 0.08
  const total = subtotal + taxes

  return (
    <div
      className={`cart-app ${darkMode ? 'dark' : ''}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <Header
        t={t}
        isAr={isAr}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        lang={lang}
        setLang={setLang}
      />

      <main className="cart-main">
        <div className="cart-heading">
          <h1>{t.heading}</h1>
          <p>{t.subheading}</p>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="item-thumb">
                  <img src={item.img} alt={item.name[lang]} />
                </div>

                <div className="item-info">
                  <h3>{item.name[lang]}</h3>
                  <p className="item-meta">{item.meta[lang]}</p>
                  <div className="item-price-row">
                    <span className="item-price">{formatEGP(item.price)}</span>
                    <span className="item-tag">{item.tag[lang]}</span>
                  </div>
                </div>

                <div className="item-controls">
                  <div className="qty-control">
                    <button onClick={() => updateQty(item.id, -1)}>
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, 1)}>
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove item"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            ))}

            <div className="continue-shopping">
              <button onClick={() => navigate('/')}>
                <span className="material-symbols-outlined">
                  {isAr ? 'arrow_forward' : 'arrow_back'}
                </span>
                {t.continueShopping}
              </button>
            </div>
          </div>

          <div className="cart-summary-wrapper">
            <div className="cart-summary">
              <h2>{t.orderSummary}</h2>
              <div className="summary-row">
                <span>{t.subtotal}</span>
                <span className="value">{formatEGP(subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>{t.shipping}</span>
                <span className="value shipping">{t.shippingValue}</span>
              </div>
              <div className="summary-row">
                <span>{t.taxes}</span>
                <span className="value">{formatEGP(taxes)}</span>
              </div>
              <div className="summary-total">
                <span className="label">{t.totalAmount}</span>
                <span className="amount">{formatEGP(total)}</span>
              </div>

              <div className="promo-section">
                <label>{t.promoCode}</label>
                <div className="promo-row">
                  <input type="text" placeholder={t.promoPlaceholder} />
                  <button>{t.apply}</button>
                </div>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                {t.checkout}
                <span className="material-symbols-outlined">
                  {isAr ? 'arrow_back' : 'arrow_forward'}
                </span>
              </button>

              <div className="secure-note">
                <span className="material-symbols-outlined">verified_user</span>
                <p>
                  {t.secure}
                  <br />
                  {t.secure2}
                </p>
              </div>
            </div>

            <div className="cross-sell">
              {crossSell.map((product) => (
                <div className="cross-sell-card" key={product.id}>
                  <p className="eyebrow">{t.recommended}</p>
                  <img src={product.img} alt={product.name[lang]} />
                  <p className="name">{product.name[lang]}</p>
                  <p className="price">{formatEGP(product.price)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <nav className="bottom-nav">
        <Link to="/">
          <span className="material-symbols-outlined">home</span>
          <span>{t.navHomeBottom}</span>
        </Link>
        <Link to="/orders">
          <span className="material-symbols-outlined">receipt_long</span>
          <span>{t.navOrders}</span>
        </Link>
        <Link to="/cart" className="active">
          <span className="material-symbols-outlined">shopping_basket</span>
          <span>{t.navCart}</span>
        </Link>
        <Link to="/dashboard">
          <span className="material-symbols-outlined">person</span>
          <span>{t.navAccount}</span>
        </Link>
      </nav>
    </div>
  )
}

export default Cart
