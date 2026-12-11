import styles from './Hero.module.css'
import Icon from './Icon'

const highlights = [
  { icon: 'award',  title: '20+ Years',      text: 'Of immigration expertise in Mexico' },
  { icon: 'mapPin', title: '4 Destinations', text: 'Playa del Carmen · Tulum · Cancun · Puerto Vallarta' },
  { icon: 'users',  title: 'Bilingual Team', text: 'Personal attention in English & Spanish' },
]

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>More than 20 years of experience</p>
        <h1 className={styles.title}>
          Immigration Advice<br />
          <span className={styles.accent}>for Mexico</span>
        </h1>
        <p className={styles.subtitle}>
          Comprehensive immigration solutions — from residency to naturalization —
          delivered with personalized attention across Mexico's most sought-after destinations.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className="btn">
            Get Advice <Icon name="arrowRight" strokeWidth={2} />
          </a>
          <a href="#services" className={styles.btnGhost}>Our Services</a>
        </div>
      </div>

      <div className={`container ${styles.highlights}`}>
        {highlights.map((h, i) => (
          <div key={h.title} className={styles.highlight} style={{ '--i': i }}>
            <Icon name={h.icon} className={styles.highlightIcon} />
            <span className={styles.highlightTitle}>{h.title}</span>
            <span className={styles.highlightText}>{h.text}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
