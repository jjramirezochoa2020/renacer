import { values } from '../data/content'
import { ValueIcon } from './Icons'

export default function Values() {
  return (
    <section className="values">
      <div className="values__grid">
        {values.map((v) => (
          <div key={v.id} className="value">
            <div className="value__icon">
              <ValueIcon name={v.icon} />
            </div>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
