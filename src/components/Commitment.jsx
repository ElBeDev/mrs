import styles from './Commitment.module.css'
import Icon from './Icon'
import { whatsappLink } from '../data/site'

const promises = [
  {
    icon: 'xCircle',
    title: 'No More Lies',
    text: 'Many agents, brokers and realtors make big promises just to close a deal. We only promise what the law allows — and then we deliver it.',
  },
  {
    icon: 'slash',
    title: 'No Risky Shortcuts',
    text: 'If an immigration broker left you with legal problems, you are not alone. We review what went wrong and fix it properly.',
  },
  {
    icon: 'shield',
    title: '100% Legal & Secure',
    text: 'White-glove defense of your residency, your property and your peace of mind. We turn legal problems into absolute certainty.',
  },
]

export default function Commitment() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.head} data-reveal>
          <p className="eyebrow">The Safe Haven for Your Life in Mexico</p>
          <h2 className="section-title section-title--light">
            Tired of broken promises? <strong>We fix what others got wrong.</strong>
          </h2>
        </div>

        <div className={styles.grid}>
          {promises.map((p, i) => (
            <article key={p.title} className={styles.card} data-reveal style={{ '--reveal-delay': `${i * 0.12}s` }}>
              <div className={styles.cardTop}>
                <span className={styles.icon}><Icon name={p.icon} /></span>
                <h3 className={styles.cardTitle}>{p.title}</h3>
              </div>
              <p className={styles.cardText}>{p.text}</p>
            </article>
          ))}
        </div>

        <div className={styles.cta} data-reveal>
          <p>Get a private, honest consultation today.</p>
          <a
            href={whatsappLink('Hi! I would like a private consultation about my immigration situation.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <Icon name="whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
