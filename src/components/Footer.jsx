import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.brandName}>Mexico Residency Solutions</span>
          <span className={styles.tagline}>Soluciones Integrales de Inmigracion</span>
          <span className={styles.years}>More than 20 years of experience</span>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <a href="#services">Services</a>
          <a href="#locations">Locations</a>
          <a href="#contact">Contact</a>
        </nav>

        <p className={styles.copy}>
          &copy; {year} Mexico Residency Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
