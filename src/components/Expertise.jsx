import styles from './Expertise.module.css'
import Icon from './Icon'
import { whatsappLink } from '../data/site'

const visaSteps = [
  'Personalized advice',
  'DS-160 form completed for you',
  'Appointment booking & consular fee payment',
  'Earliest available date or expedite request',
  'Document review',
  'Interview simulation',
  'Strategy tailored to your profile',
  'Support throughout the whole process',
]

const img = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export default function Expertise() {
  return (
    <section className={styles.section} aria-label="Areas of expertise">
      {/* Row 1 — text | image */}
      <div className={styles.row}>
        <div className={`${styles.text} ${styles.textLight}`}>
          <div className={styles.textInner} data-reveal>
            <h2 className="section-title">Our Areas of <strong>Expertise</strong></h2>
            <p className={styles.lead}>
              From your first visa to Mexican citizenship, we manage every stage
              of your immigration process with precision and care.
            </p>

            <h3 className={styles.subTitle}>Residency &amp; Naturalization</h3>
            <p className={styles.body}>
              Temporary and permanent residency — by financial solvency, employment,
              family unity or investment — plus renewals, notifications, regularization
              and naturalization. We prepare your complete file, book your INM appointment
              and stay with you until your card is in your hands.
            </p>

            <a href="#services" className="btn btn--navy">
              View All Services <Icon name="arrowRight" strokeWidth={2} />
            </a>
          </div>
        </div>
        <div
          className={styles.image}
          role="img"
          aria-label="Open passport with immigration stamps"
          style={{ backgroundImage: `url(${img('1581553673739-c4906b5d0de8')})` }}
        />
      </div>

      {/* Row 2 — image | text */}
      <div id="visa" className={`${styles.row} ${styles.rowReverse}`}>
        <div
          className={styles.image}
          role="img"
          aria-label="Advisor shaking hands with a client across a desk"
          style={{ backgroundImage: `url(${img('1686771416282-3888ddaf249b')})` }}
        />
        <div className={`${styles.text} ${styles.textWhite}`}>
          <div className={styles.textInner} data-reveal>
            <p className="eyebrow">US Visa Management</p>
            <h2 className="section-title">Applying for a <strong>US Visa?</strong></h2>
            <p className={styles.lead}>
              Preparing well makes all the difference. Our advisors guide you through
              every step so you arrive at your interview with confidence.
            </p>

            <ul className={styles.checklist} role="list">
              {visaSteps.map(s => (
                <li key={s}>
                  <Icon name="check" strokeWidth={2.4} />
                  {s}
                </li>
              ))}
            </ul>

            <p className={styles.note}>
              One flat fee that includes the consular visa fee.
              Family applications receive a discount.
            </p>

            <a
              href={whatsappLink('Hi! I would like information about the US visa service.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
            >
              Ask About Your Visa <Icon name="arrowRight" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
