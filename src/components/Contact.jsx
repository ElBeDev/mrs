import styles from './Contact.module.css'

const phones = [
  { lang: 'ENG', number: '+52 984 145 3058', href: 'tel:+529841453058' },
  { lang: 'SPA', number: '+52 984 278 3116', href: 'tel:+529842783116' },
  { lang: 'SPA', number: '+52 322 191 5480', href: 'tel:+523221915480' },
]

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.info}>
            <p className={styles.eyebrow}>Get In Touch</p>
            <h2 className={styles.heading}>
              Ready to Start<br />Your Process?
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
                </li>
              ))}
            </ul>
          </div>

          <form className={styles.form} onSubmit={e => e.preventDefault()}>
            <h3 className={styles.formTitle}>Send Us a Message</h3>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="firstName">First Name</label>
                <input id="firstName" type="text" placeholder="Jane" required />
              </div>
              <div className={styles.field}>
                <label htmlFor="lastName">Last Name</label>
                <input id="lastName" type="text" placeholder="Smith" required />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="email">Email Address</label>
              <input id="email" type="email" placeholder="jane@example.com" required />
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" type="tel" placeholder="+1 555 000 0000" />
            </div>

            <div className={styles.field}>
              <label htmlFor="service">Service Needed</label>
              <select id="service">
                <option value="">Select a service...</option>
                <option>Temporary Residency</option>
                <option>Permanent Residency</option>
                <option>Renewal</option>
                <option>Replacement</option>
                <option>Regularization</option>
                <option>Naturalization</option>
                <option>General Consultation</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="4" placeholder="Tell us about your situation..." />
            </div>

            <button type="submit" className={styles.submit}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
