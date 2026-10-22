import { products } from '../data/content'
import { ProductIcon, CheckIcon } from './Icons'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      {product.popular && <div className="product-card__popular">★ MÁS POPULAR</div>}

      <div className="product-card__banner" style={{ background: product.banner }}>
        <div className="product-card__banner-blob" style={{ top: -44, right: -44, width: 148, height: 148 }} />
        <div className="product-card__banner-blob" style={{ bottom: -24, left: -24, width: 100, height: 100 }} />
        <ProductIcon name={product.icon} />
        <div className="product-card__banner-title">{product.bannerTitle}</div>
        {product.bannerSub && <div className="product-card__banner-sub">{product.bannerSub}</div>}
        <div className="product-card__tag">{product.tag}</div>
      </div>

      <div className="product-card__body">
        <h3>{product.title}</h3>
        <p className="product-card__desc">{product.desc}</p>

        <div className="product-card__features">
          {product.features.map((f) => (
            <div key={f} className="feature">
              <CheckIcon />
              <span>{f}</span>
            </div>
          ))}
        </div>

        <div className="product-card__foot">
          <div className="price">
            <span className="price__amount">{product.price}</span>
            <span className="price__currency">USD</span>
          </div>
          <a
            href={product.ctaHref || '#'}
            className={`product-card__cta ${product.ctaStyle === 'dark' ? 'btn-dark' : 'btn-primary'}`}
            style={{ boxShadow: 'none' }}
          >
            {product.ctaLabel}
          </a>
        </div>
      </div>
    </article>
  )
}

export default function Products() {
  return (
    <section id="productos" className="products section-pad">
      <div style={{ maxWidth: 1060, margin: '0 auto' }}>
        <div className="section-head">
          <div className="eyebrow">Mis Programas</div>
          <h2>Herramientas para tu camino</h2>
          <p>Diseñados con amor para acompañarte en los momentos que más lo necesitas</p>
        </div>

        <div className="products__grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
