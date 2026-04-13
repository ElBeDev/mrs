import styles from './Locations.module.css'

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
  },
]

export default function Locations() {
  return (
    <section id="locations" className={styles.section}>
      <div className="container">
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>Where We Operate</p>
          <h2 className={styles.heading}>Serving Mexico's Top Destinations</h2>
        </div>

        <ul className={styles.grid} role="list">
          {locations.map(loc => (
            <li key={loc.city} className={styles.item}>
              <div className={styles.cityName}>{loc.city}</div>
              <div className={styles.state}>{loc.state}</div>
              <p className={styles.desc}>{loc.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
