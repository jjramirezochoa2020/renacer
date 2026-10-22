const STEPS = [
  {
    title: 'Cuéntanos en qué etapa estás',
    text: 'Embarazo, recién nacido, lactancia o primeros años: cada etapa tiene sus propias necesidades.',
  },
  {
    title: 'Recibe tu ruta personalizada',
    text: 'Te recomendamos las guías y cursos que mejor se adaptan a lo que estás viviendo ahora.',
  },
  {
    title: 'Avanza a tu ritmo',
    text: 'Sin presión. Vuelve cuando quieras y continúa justo donde lo dejaste.',
  },
]

export default function StartRoute() {
  return (
    <section className="page section-pad">
      <div className="page__inner">
        <div className="section-head">
          <div className="eyebrow">Tu camino en Renacer</div>
          <h2>Iniciar ruta aquí</h2>
          <p>
            Tu ruta es un recorrido guiado, paso a paso, pensado para acompañarte según el momento de
            maternidad en el que te encuentras.
          </p>
        </div>

        <ol className="page__steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="page__card page__step">
              <span className="page__step-num">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="page__actions">
          <a href="/#productos" className="btn btn-primary">
            Comenzar mi ruta →
          </a>
          <a href="/" className="btn btn-outline">
            Volver al inicio
          </a>
        </div>
      </div>
    </section>
  )
}
