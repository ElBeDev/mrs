import styles from './Locations.module.css'
import Icon from './Icon'
import { office } from '../data/site'

const locations = [
  {
    city: 'Playa del Carmen',
    state: 'Quintana Roo',
    desc: 'Our primary office, serving the Riviera Maya corridor.',
  },
  {
    city: 'Tulum',
    state: 'Quintana Roo',
    desc: 'Supporting the fast-growing expat community in the Tulum region.',
  },
  {
    city: 'Cancun',
    state: 'Quintana Roo',
    desc: 'Full service immigration assistance in Mexico\'s tourist capital.',
  },
  {
    city: 'Puerto Vallarta',
    state: 'Jalisco',
    desc: 'Comprehensive coverage for the Pacific Coast and Banderas Bay area.',
    address: office.lines,
  },
]

export default function Locations() {
  return (
    <section id="locations" className={styles.section}>
      <div className={styles.dots} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <div className={styles.head} data-reveal>
          <p className="eyebrow">Where We Operate</p>
          <h2 className="section-title section-title--light">
            Trusted immigration specialists <strong>across Mexico</strong>
          </h2>
          <p className={styles.lead}>
            From the Caribbean coast to the Pacific, we serve Mexico's top destinations
            for expats, retirees and investors.
          </p>
        </div>

        <ul className={styles.grid} role="list">
          {locations.map((loc, i) => (
            <li key={loc.city} className={styles.item} data-reveal style={{ '--reveal-delay': `${i * 0.1}s` }}>
              <Icon name="mapPin" className={styles.pin} />
              <div className={styles.cityName}>{loc.city}</div>
              <div className={styles.state}>{loc.state}</div>
              <p className={styles.desc}>{loc.desc}</p>
              {loc.address && (
                <address className={styles.address}>
                  {loc.address.map(line => <span key={line}>{line}</span>)}
                </address>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.cta} data-reveal>
          <a href="#contact" className="btn">
            Get Advice <Icon name="arrowRight" strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  )
}
