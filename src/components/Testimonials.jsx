import { testimonials } from '../data/content'

export default function Testimonials() {
  return (
    <section id="testimonios" className="testimonials section-pad">
      <div className="container">
        <div className="section-head">
          <div className="eyebrow">Testimonios</div>
          <h2>Lo que dicen las mamás</h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial">
              <span className="testimonial__stars">★★★★★</span>
              <p className="testimonial__quote">“{t.quote}”</p>
              <div className="testimonial__author">
                <div className="testimonial__avatar">{t.initial}</div>
                <div>
                  <div className="testimonial__name">{t.name}</div>
                  <div className="testimonial__meta">{t.meta}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
