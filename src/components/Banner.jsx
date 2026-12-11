import styles from './Banner.module.css'
import Icon from './Icon'

export default function Banner() {
  return (
    <section className={styles.band}>
      <div className={`container ${styles.inner}`} data-reveal>
        <h2 className={styles.title}>
          Immigration Advisors in Puerto Vallarta &amp; the Riviera Maya
        </h2>
        <p className={styles.text}>
          More than 20 years helping foreigners live, work, retire and invest in Mexico —
          legally and without surprises. That experience is why families and professionals
          across the country trust our team with their immigration needs.
        </p>
        <p className={styles.callout}>
          If you need immigration advice, get in touch with our team today.
        </p>
        <a href="#contact" className="btn">
          Contact Us <Icon name="arrowRight" strokeWidth={2} />
        </a>
      </div>
    </section>
  )
}
