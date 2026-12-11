import { useState } from 'react'
import styles from './Contact.module.css'
import Icon from './Icon'
import { phones, EMAIL, office, hours, whatsappLink } from '../data/site'

const services = [
  'Temporary Residency',
  'Permanent Residency',
  'Renewal',
  'Replacement',
  'Regularization',
  'Naturalization',
  'US Visa',
  'Comprehensive Solutions (SAT, vehicles, licenses…)',
  'General Consultation',
]

function buildMessage(data) {
  const name = `${data.get('firstName')} ${data.get('lastName')}`.trim()
  const lines = [
    `Hello! My name is ${name}.`,
    data.get('service') && `Service: ${data.get('service')}`,
    `Email: ${data.get('email')}`,
    data.get('phone') && `Phone: ${data.get('phone')}`,
    data.get('message') && `\n${data.get('message')}`,
  ]
  return lines.filter(Boolean).join('\n')
}

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = e => {
    e.preventDefault()
    const text = buildMessage(new FormData(e.currentTarget))
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`
  const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapQuery)}`

  return (
    <>
      <section id="contact" className={styles.section}>
        <div className="container">
          <div className={styles.inner}>
            <div className={styles.info} data-reveal>
              <p className="eyebrow">Get In Touch</p>
              <h2 className="section-title">
                Ready to start <strong>your process?</strong>
              </h2>
              <p className={styles.body}>
                Our bilingual team is ready to answer your questions and guide you
                through every stage of your immigration process. Reach out today for
                a personalized consultation.
              </p>

              <ul className={styles.phoneList} role="list">
                {phones.map(p => (
                  <li key={p.href} className={styles.phoneItem}>
                    <span className={styles.phoneLang}>{p.lang}</span>
                    <a href={p.href} className={styles.phoneNumber}>{p.number}</a>
                    {p.whatsapp && (
                      <a
                        href={whatsappLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.waBadge}
                        aria-label="WhatsApp"
                      >
                        <Icon name="whatsapp" /> WhatsApp
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <div className={styles.details}>
                <div className={styles.detail}>
                  <Icon name="mail" className={styles.detailIcon} />
                  <div>
                    <span className={styles.detailLabel}>Email</span>
                    <a href={`mailto:${EMAIL}`} className={styles.detailLink}>{EMAIL}</a>
                  </div>
                </div>
                <div className={styles.detail}>
                  <Icon name="mapPin" className={styles.detailIcon} />
                  <div>
                    <span className={styles.detailLabel}>{office.name}</span>
                    {office.lines.map(l => <span key={l} className={styles.detailText}>{l}</span>)}
                  </div>
                </div>
                <div className={styles.detail}>
                  <Icon name="clock" className={styles.detailIcon} />
                  <div>
                    <span className={styles.detailLabel}>Office Hours</span>
                    {hours.map(h => (
                      <span key={h.time} className={styles.detailText}>
                        {h.days && <strong>{h.days}: </strong>}{h.time}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <form className={styles.form} onSubmit={handleSubmit} data-reveal>
              <h3 className={styles.formTitle}>Send Us a Message</h3>
              <p className={styles.formNote}>
                Your message opens in WhatsApp, ready to send to our team.
              </p>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="firstName">First Name</label>
                  <input id="firstName" name="firstName" type="text" placeholder="Jane" autoComplete="given-name" required />
                </div>
                <div className={styles.field}>
                  <label htmlFor="lastName">Last Name</label>
                  <input id="lastName" name="lastName" type="text" placeholder="Smith" autoComplete="family-name" required />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="email">Email Address</label>
                <input id="email" name="email" type="email" placeholder="jane@example.com" autoComplete="email" required />
              </div>

              <div className={styles.field}>
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" name="phone" type="tel" placeholder="+1 555 000 0000" autoComplete="tel" />
              </div>

              <div className={styles.field}>
                <label htmlFor="service">Service Needed</label>
                <select id="service" name="service" defaultValue="">
                  <option value="">Select a service...</option>
                  {services.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="4" placeholder="Tell us about your situation..." />
              </div>

              <button type="submit" className={`btn ${styles.submit}`}>
                <Icon name="whatsapp" /> Send via WhatsApp
              </button>

              {sent && (
                <p className={styles.sent} role="status">
                  WhatsApp should have opened in a new tab. If not, message us at{' '}
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">+52 322 191 5480</a>.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section className={styles.mapStrip} aria-label="Office location map">
        <iframe
          title="Mexico Residency Solutions — Puerto Vallarta office"
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className={styles.mapCard}>
          <span className={styles.mapCardLabel}>Visit Us</span>
          <strong>{office.name}</strong>
          {office.lines.map(l => <span key={l}>{l}</span>)}
          <a href={directions} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
            Get directions <Icon name="arrowRight" strokeWidth={2} />
          </a>
        </div>
      </section>
    </>
  )
}
