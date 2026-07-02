import logo from '/uploads/logo.svg'

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta__blob-1" />
      <div className="cta__blob-2" />
      <div className="cta__watermark">
        <img src={logo} alt="" />
      </div>

      <div className="cta__inner">
        <h2>¿Lista para comenzar este hermoso camino?</h2>
        <p>
          Cada etapa de la maternidad es una oportunidad para crecer. Estamos aquí para acompañarte
          con amor.
        </p>
        <a href="#productos" className="cta__btn">
          Explorar mis programas →
        </a>
      </div>
    </section>
  )
}
