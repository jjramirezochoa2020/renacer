import { stats } from '../data/content'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__glow-1" />
      <div className="hero__glow-2" />

      <div className="hero__copy">
        <div className="badge">Bienvenida a Renacer</div>

        <h1 className="hero__title">
          Mereces amar
          <br />
          <em>cada etapa</em>
          <br />
          de tu maternidad
        </h1>

        <p className="hero__lead">
          Porque la maternidad no viene con manual. Te acompañamos con guías y cursos llenos de amor
          para que la lactancia, el cuidado de tu bebé y tu bienestar sean un camino hermoso.
        </p>

        <div className="hero__actions">
          <a href="#productos" className="btn btn-primary">
            Ver mis programas →
          </a>
          <a href="#sobre-mi" className="btn btn-outline">
            Conoce mi historia
          </a>
        </div>

        <div className="hero__stats">
          {stats.map((s, i) => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
              <div>
                <div className="stat__value">{s.value}</div>
                <div className="stat__label">{s.label}</div>
              </div>
              {i < stats.length - 1 && <div className="stat__divider" />}
            </div>
          ))}
        </div>
      </div>

      <div className="hero__art">
        <div className="hero__blob">
          <img src="/uploads/image_test.png" alt="Renacer" className="hero__blob-img" />
          <span style={{ position: 'absolute', top: 26, right: 30, width: 10, height: 10, background: 'rgba(253,246,240,0.65)', borderRadius: '50%', animation: 'pulseDot 3s ease-in-out infinite' }} />
          <span style={{ position: 'absolute', top: 56, right: 58, width: 6, height: 6, background: 'rgba(253,246,240,0.42)', borderRadius: '50%', animation: 'pulseDot 4s ease-in-out 0.6s infinite' }} />
          <span style={{ position: 'absolute', bottom: 38, left: 30, width: 8, height: 8, background: 'rgba(253,246,240,0.52)', borderRadius: '50%', animation: 'pulseDot 3.5s ease-in-out 1.1s infinite' }} />
        </div>

        <div className="float-card float-card--1">
          <div className="float-card__icon">🤱</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink)' }}>Lactancia y más</div>
            <div style={{ fontSize: 11, color: 'var(--muted-soft)' }}>Guías especializadas</div>
          </div>
        </div>

        <div className="float-card float-card--2">
          <div className="float-card__icon" style={{ width: 34, height: 34, borderRadius: 10, fontSize: 18 }}>
            💛
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink)' }}>Con mucho amor</div>
        </div>
      </div>
    </section>
  )
}
