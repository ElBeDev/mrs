import styles from './QuickLinks.module.css'
import Icon from './Icon'
import { whatsappLink } from '../data/site'

const links = [
  { icon: 'file',     label: 'Immigration Services',    href: '#services' },
  { icon: 'clipboard',label: 'Comprehensive Solutions', href: '#solutions' },
  { icon: 'plane',    label: 'US Visa Assistance',      href: '#visa' },
  { icon: 'whatsapp', label: 'Message Us',              href: whatsappLink(), external: true },
]

export default function QuickLinks() {
  return (
    <section className={styles.band} aria-label="Quick links">
      <div className={`container ${styles.grid}`}>
        {links.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            className={styles.item}
            data-reveal
            style={{ '--reveal-delay': `${i * 0.1}s` }}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            <span className={styles.circle}>
              <Icon name={l.icon} />
            </span>
            <span className={styles.label}>{l.label}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
