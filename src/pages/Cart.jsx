import { useState } from 'react'
import { products } from '../data/content'
import { trackEvent } from '../analytics.js'

const course = products.find((p) => p.id === 'curso-ama-maternidad')

const PAYMENT_METHODS = ['Tarjeta de crédito o débito', 'PSE', 'PayPal']

export default function Cart() {
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    trackEvent('purchase_demo', { item_id: course.id })
    setDone(true)
  }

  if (done) {
    return (
      <section className="page section-pad">
        <div className="page__inner page__inner--narrow page__card page__center">
          <div className="page__emoji">💛</div>
          <h2 className="page__title">¡Gracias por tu compra!</h2>
          <p className="page__text">
            Esta es una página de demostración: no se realizó ningún cobro. Pronto podrás acceder
            al curso desde aquí.
          </p>
          <a href="/" className="btn btn-primary">
            Volver al inicio
          </a>
        </div>
      </section>
    )
  }

  return (
    <section className="page section-pad">
      <div className="page__inner">
        <div className="section-head">
          <div className="eyebrow">Finalizar compra</div>
          <h2>Carrito de compra</h2>
          <p>Estás a un paso de empezar tu curso.</p>
        </div>

        <div className="cart">
          <form className="page__card page__form" onSubmit={handleSubmit}>
            <h3>Tus datos</h3>
            <label>
              Nombre completo
              <input type="text" name="name" required placeholder="María Pérez" />
            </label>
            <label>
              Correo electrónico
              <input type="email" name="email" required placeholder="maria@correo.com" />
            </label>

            <h3>Método de pago</h3>
            {PAYMENT_METHODS.map((m, i) => (
              <label key={m} className="page__radio">
                <input type="radio" name="payment" value={m} defaultChecked={i === 0} />
                {m}
              </label>
            ))}

            <p className="page__note">Página de demostración: no se realizará ningún cobro.</p>

            <button type="submit" className="btn btn-primary">
              Finalizar compra →
            </button>
          </form>

          <aside className="page__card cart__summary">
            <h3>Resumen del pedido</h3>
            <div className="cart__item">
              <div className="cart__thumb" style={{ background: course.banner }} />
              <div>
                <div className="cart__item-title">{course.bannerTitle}</div>
                <div className="cart__item-sub">{course.bannerSub}</div>
              </div>
            </div>
            <div className="cart__row">
              <span>Subtotal</span>
              <span>{course.price} USD</span>
            </div>
            <div className="cart__row">
              <span>Descuento</span>
              <span>—</span>
            </div>
            <div className="cart__row cart__row--total">
              <span>Total</span>
              <span>{course.price} USD</span>
            </div>
            <a href="/#productos" className="cart__back">
              ← Seguir viendo programas
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
