import styles from './Footer.module.css'
import Icon from './Icon'
import { phones, EMAIL, office, hours, navLinks, FACEBOOK_URL, whatsappLink } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brandCol}>
          <a href="#top" className={styles.brand}>
            <img src="/ImiLogo.png" alt="" className={styles.logo} />
            <span className={styles.brandName}>Mexico Residency Solutions</span>
          </a>
          <span className={styles.tagline}>Comprehensive Immigration Solutions</span>
          <p className={styles.about}>
            More than 20 years of experience helping foreigners live, work and invest
            in Mexico — legally, honestly and with personal attention.
          </p>
          <div className={styles.social}>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Icon name="facebook" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email">
              <Icon name="mail" />
            </a>
          </div>
        </div>

        <div>
          <h4 className={styles.heading}>Puerto Vallarta</h4>
          <address className={styles.list}>
            {office.lines.map(l => <span key={l}>{l}</span>)}
          </address>
          <p className={styles.small}>
            {hours.map(h => (
              <span key={h.time}>{h.days ? `${h.days}, ` : ''}{h.time}</span>
            ))}
          </p>
        </div>

        <div>
          <h4 className={styles.heading}>Contact</h4>
          <ul className={styles.list} role="list">
            {phones.map(p => (
              <li key={p.href}>
                <span className={styles.lang}>{p.lang}</span>
                <a href={p.href}>{p.number}</a>
              </li>
            ))}
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          </ul>
        </div>

        <div>
          <h4 className={styles.heading}>Quick Links</h4>
          <ul className={styles.list} role="list">
            {navLinks.filter(l => l.href !== '#top').map(l => (
              <li key={l.href}><a href={l.href}>{l.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <span>&copy; {year} Mexico Residency Solutions. All rights reserved.</span>
          <span>Playa del Carmen · Tulum · Cancun · Puerto Vallarta</span>
        </div>
      </div>
    </footer>
  )
}
