import styles from './Services.module.css'

const advisory = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: 'Personalized Advice',
    desc: 'A one-on-one consultation tailored to your nationality, status, and goals. You leave with a clear plan — not generic information.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
    title: 'Document Preparation',
    desc: 'We compile, certify, and organize your complete INM document folder. One missing apostille can void your application — we make sure that never happens.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
        <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
        <line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    title: 'Appointment Scheduling',
    desc: 'INM appointments are notoriously hard to get. We monitor availability, book on your behalf, and handle rescheduling if needed.',
  },
]

const residency = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Temporary Residency',
    desc: 'Live legally in Mexico for 1–4 years. We identify your qualifying route — financial, employment, or family — and handle everything through card issuance.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: 'Permanent Residency',
    desc: 'Live and work in Mexico indefinitely with no renewals. We assess your eligibility and manage the full transition from temporary to permanent status.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
    title: 'Work & Investor Residency',
    desc: 'Moving for a job offer or investing in Mexico? We identify the right residency category for your situation and prepare your complete file.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/>
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
      </svg>
    ),
    title: 'Renewal',
    desc: 'We track your expiration date and submit your renewal file well before the deadline, so you never risk losing your status.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
        <line x1="1" y1="10" x2="23" y2="10"/>
      </svg>
    ),
    title: 'Replacement',
    desc: 'Lost or stolen card? We prepare the incident reports and supporting documents and minimize your time out of status.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
      </svg>
    ),
    title: 'Notifications',
    desc: 'Address change, new employer, marital status update — we file all mandatory INM notifications so your record stays clean.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    title: 'Regularization',
    desc: 'Overstayed visa or incomplete process? We evaluate your case and find the fastest legal path to correct your immigration status.',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
    title: 'Naturalization',
    desc: 'Eligible after 5 years of residency (2 if married to a Mexican national). We guide you through the exam, background review, and every requirement for citizenship.',
  },
]

function ServiceCard({ icon, title, desc, index }) {
  return (
    <article className={styles.card} data-reveal style={{ '--reveal-delay': `${(index % 4) * 0.08}s` }}>
      <div className={styles.cardIcon} aria-hidden="true">{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">What We Do</p>
          <h2 className="section-title">
            Comprehensive <strong>Immigration Services</strong>
          </h2>
          <p className="section-lead">
            Residency applications — temporary, permanent, work and investor —
            plus every procedure that comes with living legally in Mexico.
          </p>
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Advisory</h3>
          <div className={styles.grid3}>
            {advisory.map((s, i) => <ServiceCard key={s.title} index={i} {...s} />)}
          </div>
        </div>

        <div className={styles.group}>
          <h3 className={styles.groupLabel}>Residency &amp; Status</h3>
          <div className={styles.grid4}>
            {residency.map((s, i) => <ServiceCard key={s.title} index={i} {...s} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
