import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.overlay} />
      <div className={`container ${styles.content}`}>
        <p className={styles.eyebrow}>More than 20 years of experience</p>
        <h1 className={styles.title}>
          Do You Need<br />
          <span className={styles.accent}>Immigration Advice</span><br />
          for Mexico?
        </h1>
        <p className={styles.subtitle}>
          Comprehensive immigration solutions — from residency to naturalization —
          delivered with personalized attention across Mexico's most sought-after destinations.
        </p>
        <div className={styles.actions}>
          <a href="#contact" className={styles.btnPrimary}>Contact Us Today</a>
          <a href="#services" className={styles.btnSecondary}>Our Services</a>
        </div>
      </div>
      <div className={styles.scrollHint} aria-hidden="true" />
    </section>
  )
}
