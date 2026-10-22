import { useState } from 'react'
import { products } from '../data/content'
import { ProductIcon, CheckIcon } from '../components/Icons'
import { trackEvent } from '../analytics.js'

const ebook = products.find((p) => p.id === 'guia-lactancia')

export default function EbookDownload() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    trackEvent('ebook_download_demo', { item_id: ebook.id })
    setSent(true)
  }

  return (
    <section className="page section-pad">
      <div className="page__inner">
        <div className="section-head">
          <div className="eyebrow">Ebook</div>
          <h2>Descarga tu ebook</h2>
          <p>Déjanos tu correo y te enviaremos el enlace de descarga.</p>
        </div>

        <div className="cart">
          <div className="page__card ebook__cover" style={{ background: ebook.banner }}>
            <ProductIcon name={ebook.icon} />
            <div className="ebook__cover-title">{ebook.bannerTitle}</div>
          </div>

          <div className="page__card page__form">
            <h3>{ebook.title}</h3>
            <p className="page__text">{ebook.desc}</p>
            <div className="product-card__features">
              {ebook.features.map((f) => (
                <div key={f} className="feature">
                  <CheckIcon />
                  <span>{f}</span>
                </div>
              ))}
            </div>

            {sent ? (
              <p className="page__success">
                ¡Listo! Esta es una página de demostración: la descarga estará disponible pronto.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="page__form">
                <label>
                  Correo electrónico
                  <input type="email" name="email" required placeholder="maria@correo.com" />
                </label>
                <button type="submit" className="btn btn-primary">
                  Descargar ebook ↓
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
