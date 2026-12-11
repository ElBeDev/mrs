import styles from './Solutions.module.css'
import Icon from './Icon'

const solutions = [
  { tag: 'Immigration', icon: 'clipboard', title: 'Immigration Forms',          text: 'We fill out your INM forms correctly the first time — no rejected paperwork, no wasted trips.' },
  { tag: 'Immigration', icon: 'calendar',  title: 'INM Appointments',           text: 'We secure and manage your appointment at the National Migration Institute.' },
  { tag: 'Taxes',       icon: 'landmark',  title: 'SAT Appointments',           text: 'Book your tax office appointment for your RFC, e.firma and other SAT procedures.' },
  { tag: 'Citizenship', icon: 'book',      title: 'Passport & Naturalization',  text: 'Appointments with the Ministry of Foreign Affairs (SRE) for passports and naturalization.' },
  { tag: 'Vehicles',    icon: 'car',       title: 'Vehicle Registration',       text: 'Plates, registration and vehicle procedures handled for you, start to finish.' },
  { tag: 'Vehicles',    icon: 'steering',  title: "Driver's License",           text: "Guidance and paperwork to get your Mexican driver's license without the runaround." },
  { tag: 'Business',    icon: 'store',     title: 'Business Operating Licenses',text: 'Operating licenses (licencias de funcionamiento) to open or run your business.' },
  { tag: 'Documents',   icon: 'translate', title: 'Document Translation',       text: 'Translation of your documents for immigration and other official procedures.' },
  { tag: 'Documents',   icon: 'printer',   title: 'CURP, Copies & Printing',    text: 'CURP printing, copies and printing services available right at our office.' },
]

export default function Solutions() {
  return (
    <section id="solutions" className={styles.section}>
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Services &amp; Procedures</p>
          <h2 className="section-title">
            Comprehensive <strong>Solutions</strong>
          </h2>
          <p className="section-lead">
            Beyond residency, we take care of the everyday procedures that come with
            life in Mexico — all in one place, in English or Spanish.
          </p>
        </div>

        <div className={styles.grid}>
          {solutions.map((s, i) => (
            <article key={s.title} className={styles.card} data-reveal style={{ '--reveal-delay': `${(i % 3) * 0.1}s` }}>
              <span className={styles.tag}>{s.tag}</span>
              <Icon name={s.icon} className={styles.icon} />
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.text}>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
