import styles from './Contact.module.css'

const contactItems = [
  {
    label: 'Email',
    value: 'sasidaran.gnanakumar@gmail.com',
    href: 'mailto:sasidaran.gnanakumar@gmail.com',
    icon: '✉',
  },
  {
    label: 'Phone',
    value: '+91 9360665080',
    href: 'tel:+919360665080',
    icon: '☎',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/sasidarang',
    href: 'https://linkedin.com/in/sasidarang',
    icon: 'in',
  },
  {
    label: 'Location',
    value: 'Madurai, Tamil Nadu, India',
    href: null,
    icon: '⌖',
  },
]

const CERT_LINK = 'https://coursera.org/verify/VULDC4T79340'

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>// 05. contact</span>
          <h2 className={styles.title}>Get In Touch</h2>
          <p className={styles.subtitle}>
            I'm currently open to new opportunities. Whether you have a role, a project,
            or just want to say hi — feel free to reach out!
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.linksWrap}>
            {contactItems.map((item) => (
              <div key={item.label} className={styles.contactItem}>
                <div className={styles.iconBox}>
                  <span className={styles.icon}>{item.icon}</span>
                </div>
                <div>
                  <div className={styles.label}>{item.label}</div>
                  {item.href ? (
                    <a href={item.href} className={styles.value} target="_blank" rel="noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <span className={styles.valueStatic}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={styles.certCard}>
            <div className={styles.certIcon}>🏆</div>
            <div className={styles.certTitle}>React Basics</div>
            <div className={styles.certOrg}>Meta · Coursera · Mar 17, 2026</div>
            <p className={styles.certDesc}>
              Built reusable components and dynamic SPAs using React Hooks,
              Context API, and state management. Authorized by Meta and offered
              through Coursera.
            </p>
            <div className={styles.certFooter}>
              <div className={styles.certBadge}>✓ Certified</div>
              <a
                href={CERT_LINK}
                target="_blank"
                rel="noreferrer"
                className={styles.certLink}
              >
                View Certificate ↗
              </a>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <span className={styles.footerText}>
            Built with <span className={styles.heart}>♥</span> using React + Vite · Sasidaran G © 2025
          </span>
        </div>
      </div>
    </section>
  )
}
