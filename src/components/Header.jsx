import { useState, useEffect } from 'react'
import styles from './Header.module.css'

const navLinks = [
  { label: 'Services',  href: '#services'  },
  { label: 'Locations', href: '#locations' },
  { label: 'Contact',   href: '#contact'   },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          <img src="/ImiLogo.png" alt="" className={styles.logo} />
          <div className={styles.brandText}>
            <span className={styles.brandMain}>Mexico Residency Solutions</span>
            <span className={styles.brandSub}>Comprehensive Immigration Solutions</span>
          </div>
        </a>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {navLinks.map(l => (
            <a key={l.label} href={l.href} className={styles.navLink} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className={styles.navCta} onClick={() => setOpen(false)}>
            Get Advice
          </a>
        </nav>

        <button
          className={styles.burger}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(o => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
