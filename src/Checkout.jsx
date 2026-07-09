import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from './Header'
import { text, formatEGP } from './data'
import './Checkout.css'



function Checkout({ darkMode, setDarkMode, lang, setLang, items }) {
  const navigate = useNavigate()
  const t = text[lang]
  const isAr = lang === 'ar'

  const [delivery, setDelivery] = useState('home')
  const [payment, setPayment] = useState('card')

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0)
  const deliveryFee = delivery === 'express' ? 50 : 0
  const taxes = subtotal * 0.08
  const total = subtotal + deliveryFee + taxes

  const handleConfirm = (e) => {
    e.preventDefault()
    navigate('/')
  }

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

      <main className="cart-main checkout-main">
        <div className="cart-heading">
          <h1>{t.checkoutHeading}</h1>
          <p>{t.checkoutSubheading}</p>
        </div>

        <div className="checkout-layout">
          <div className="checkout-summary-col">
            <div className="cart-summary checkout-summary">
              <div className="checkout-summary-head">
                <h2>{t.orderSummary}</h2>
                <span className="items-badge">
                  {items.length} {t.items}
                </span>
              </div>

              <div className="checkout-summary-items">
                {items.map((item) => (
                  <div className="checkout-summary-item" key={item.id}>
                    <div className="item-thumb small">
                      <img src={item.img} alt={item.name[lang]} />
                    </div>
                    <div className="checkout-summary-item-info">
                      <h4>{item.name[lang]}</h4>
                      <p>
                        {t.qty}: {item.qty}
                      </p>
                    </div>
                    <span className="checkout-summary-item-price">
                      {formatEGP(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="promo-section checkout-promo">
                <div className="promo-row">
                  <button>{t.apply}</button>
                  <input type="text" placeholder={t.promoPlaceholder} />
                </div>
              </div>

              <div className="checkout-totals">
                <div className="summary-row">
                  <span>{t.subtotal}</span>
                  <span className="value">{formatEGP(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>{t.shipping}</span>
                  <span className="value">
                    {deliveryFee === 0 ? t.free : formatEGP(deliveryFee)}
                  </span>
                </div>
                <div className="summary-row">
                  <span>{t.taxes}</span>
                  <span className="value">{t.included}</span>
                </div>
              </div>

              <div className="summary-total checkout-total">
                <span className="label">{t.total}</span>
                <span className="amount">{formatEGP(total)}</span>
              </div>

              <button className="checkout-btn" onClick={handleConfirm}>
                <span className="material-symbols-outlined">lock</span>
                {t.confirmOrder}
              </button>

              <div className="secure-note">
                <span className="material-symbols-outlined">verified_user</span>
                <p>{t.secureEncrypted}</p>
              </div>
            </div>
          </div>

          <div className="checkout-details-col">
            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="material-symbols-outlined">local_shipping</span>
                <h2>{t.deliveryMethod}</h2>
              </div>
              <div className="delivery-options">
                <button
                  type="button"
                  className={`delivery-option ${
                    delivery === 'pickup' ? 'selected' : ''
                  }`}
                  onClick={() => setDelivery('pickup')}
                >
                  <span className="material-symbols-outlined">storefront</span>
                  <span className="delivery-option-label">
                    {isAr ? 'استلام من الصيدلية' : 'Pharmacy Pickup'}
                  </span>
                </button>
                <button
                  type="button"
                  className={`delivery-option ${
                    delivery === 'home' || delivery === 'express'
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() => setDelivery('home')}
                >
                  <span className="material-symbols-outlined">home</span>
                  <span className="delivery-option-label">
                    {isAr ? 'توصيل للمنزل' : 'Home Delivery'}
                  </span>
                </button>
              </div>

              <div className="delivery-speed-options">
                <label
                  className={`speed-option ${
                    delivery !== 'express' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="speed"
                    checked={delivery !== 'express'}
                    onChange={() => setDelivery('home')}
                  />
                  <span className="speed-radio" />
                  <span className="speed-info">
                    <span className="speed-title-row">
                      <strong>{t.standardDelivery}</strong>
                      <span className="speed-price">{t.free}</span>
                    </span>
                    <span className="speed-desc">{t.standardDeliveryDesc}</span>
                  </span>
                </label>
                <label
                  className={`speed-option ${
                    delivery === 'express' ? 'selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name="speed"
                    checked={delivery === 'express'}
                    onChange={() => setDelivery('express')}
                  />
                  <span className="speed-radio" />
                  <span className="speed-info">
                    <span className="speed-title-row">
                      <strong>{t.expressDelivery}</strong>
                      <span className="speed-price">50 EGP</span>
                    </span>
                    <span className="speed-desc">{t.expressDeliveryDesc}</span>
                  </span>
                </label>
              </div>
            </section>

            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="material-symbols-outlined">location_on</span>
                <h2>{t.shippingAddress}</h2>
              </div>

              <div className="address-card">
                <button type="button" className="address-edit">
                  {t.edit}
                </button>
                <div className="address-radio">
                  <span className="address-dot" />
                </div>
                <div className="address-text">
                  <strong>{isAr ? 'المنزل' : 'Home'}</strong>
                  <p>
                    {isAr
                      ? 'شارع الملك فهد، مبنى 12، شقة 4، الرياض'
                      : '123 Health Ave, Building 4, Apt 12, Cairo'}
                  </p>
                </div>
              </div>

              <div className="map-placeholder">
                <span className="map-pin material-symbols-outlined">
                  location_on
                </span>
                <span className="map-watermark">york</span>
              </div>

              <button type="button" className="add-address-btn">
                <span className="material-symbols-outlined">add</span>
                {t.addNewAddress}
              </button>
            </section>

            <section className="checkout-card">
              <div className="checkout-card-title">
                <span className="material-symbols-outlined">credit_card</span>
                <h2>{t.paymentMethod}</h2>
              </div>

              <div className="payment-options">
                <button
                  type="button"
                  className={`payment-option ${
                    payment === 'cash' ? 'selected' : ''
                  }`}
                  onClick={() => setPayment('cash')}
                >
                  <span className="material-symbols-outlined">payments</span>
                  <span>{t.cashOnDelivery}</span>
                </button>
                <button
                  type="button"
                  className={`payment-option ${
                    payment === 'wallet' ? 'selected' : ''
                  }`}
                  onClick={() => setPayment('wallet')}
                >
                  <span className="material-symbols-outlined">
                    account_balance_wallet
                  </span>
                  <span>{t.eWallet}</span>
                </button>
                <button
                  type="button"
                  className={`payment-option ${
                    payment === 'card' ? 'selected' : ''
                  }`}
                  onClick={() => setPayment('card')}
                >
                  <span className="material-symbols-outlined">credit_card</span>
                  <span>{t.creditCard}</span>
                </button>
              </div>

              {payment === 'card' && (
                <div className="card-form">
                  <div className="card-form-field full">
                    <label>{t.cardNumber}</label>
                    <input type="text" placeholder="0000 0000 0000 0000" />
                  </div>
                  <div className="card-form-row">
                    <div className="card-form-field">
                      <label>{t.expiryDate}</label>
                      <input type="text" placeholder="MM/YY" />
                    </div>
                    <div className="card-form-field">
                      <label>CVV</label>
                      <input type="password" placeholder="123" />
                    </div>
                  </div>
                  <div className="card-form-field full">
                    <label>{t.cardholderName}</label>
                    <input type="text" placeholder={t.cardholderNamePlaceholder} />
                  </div>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <footer className="checkout-footer">
        <div className="checkout-footer-brand">
          <span className="checkout-footer-logo">{t.brand}</span>
          <p>
            &copy; 2024 {t.brand}. {t.footerTagline}
          </p>
        </div>
        <nav className="checkout-footer-links">
          <a href="#">{t.footerAbout}</a>
          <a href="#">{t.footerTerms}</a>
          <a href="#">{t.footerPrivacy}</a>
          <a href="#">{t.footerContact}</a>
          <a href="#">{t.footerPartners}</a>
        </nav>
      </footer>
    </div>
  )
}

export default Checkout
