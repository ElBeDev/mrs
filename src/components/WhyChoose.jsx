import styles from './WhyChoose.module.css'
import Icon from './Icon'

const reasons = [
  {
    icon: 'award',
    title: 'Highly Experienced',
    text: 'More than 20 years guiding foreigners through Mexico\'s immigration system. We know every INM requirement, form and deadline — your case is in safe hands.',
  },
  {
    icon: 'users',
    title: 'Personal, Bilingual Attention',
    text: 'Every case is reviewed one-on-one by our bilingual team. You get a clear plan for your nationality, status and goals — and someone who answers when you call.',
  },
  {
    icon: 'shield',
    title: 'Honest & 100% Legal',
    text: 'No false promises and no risky shortcuts. We tell you exactly what your case needs, do it the right way, and stay with you until your card is in your hands.',
  },
]

export default function WhyChoose() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 className="section-title">
            Why choose <strong>Mexico Residency Solutions?</strong>
          </h2>
          <p className="section-lead">
            Mexico's immigration process is complex and unforgiving of mistakes.
            We handle every step so you can focus on building your life here.
          </p>
        </div>

        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <article key={r.title} className={styles.card} data-reveal style={{ '--reveal-delay': `${i * 0.12}s` }}>
              <div className={styles.iconWrap}>
                <Icon name={r.icon} />
              </div>
              <h3 className={styles.cardTitle}>{r.title}</h3>
              <p className={styles.cardText}>{r.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
