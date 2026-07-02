import { topics } from '../data/content'

export default function Topics() {
  return (
    <section className="topics">
      <div className="topics__inner">
        <div className="eyebrow">Nuestros temas</div>
        <h2>Todo lo que necesitas saber</h2>
        <p className="topics__lead">
          Cubrimos cada aspecto de tu viaje maternal, desde el primer día hasta mucho más allá
        </p>
        <div className="topics__list">
          {topics.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
