const TAGS = ['Especialista en lactancia', 'Crianza con apego', 'Mamá antes que todo']

export default function About() {
  return (
    <section id="sobre-mi" className="about section-pad">
      <div className="about__inner">
        <div className="about__photo">
          <div className="about__photo-blob">
            <div className="about__photo-placeholder">
              <span>tu foto aquí</span>
            </div>
          </div>
          <div className="about__dot-lg" />
          <div className="about__dot-sm" />
        </div>

        <div className="about__copy">
          <div className="eyebrow">Sobre mí</div>
          <h2>
            Hola, soy
            <br />
            <em>[Tu Nombre]</em>
          </h2>
          <p>
            Sé lo que es sentirse perdida en medio de la maternidad. Ese agotamiento, esa
            inseguridad de no saber si lo estás haciendo bien... lo viví también.
          </p>
          <p>
            Por eso creé <strong>Renacer</strong>: para que tengas a tu lado una guía que te
            entiende, te apoya sin juicios y te recuerda que eres exactamente la mamá que tu bebé
            necesita.
          </p>
          <div className="about__tags">
            {TAGS.map((t) => (
              <div key={t} className="about__tag">
                <div className="about__tag-dot" />
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
