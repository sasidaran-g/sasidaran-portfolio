import styles from './Experience.module.css'

const experiences = [
  {
    role: 'Associate Software Engineer',
    company: 'SMI Tech Group',
    location: 'Madurai, Tamil Nadu',
    period: 'Jan 2025 – Present',
    current: true,
    highlights: [
      'Upgraded 4 Angular apps from v14 to v20, refactoring 50+ legacy components with lazy loading and code splitting — boosting load speed by 25%.',
      'Built complex reactive forms (FormGroup, FormArray) with dynamic validations, improving code reusability by 40% across modules.',
      'Integrated REST APIs via RxJS and HTTP Client for real-time logistics tracking; applied caching and debouncing, reducing API overhead by 15%.',
      'Implemented state management with Observables and BehaviorSubject for real-time data synchronisation.',
      'Collaborated in Agile/Scrum with backend and QA; used CI/CD pipelines to reduce UI defects by 20%.',
    ],
    tech: ['Angular 20', 'TypeScript', 'RxJS', 'CI/CD', 'Agile'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Techmango Technology Services',
    location: 'Madurai, Tamil Nadu',
    period: 'Jul 2024 – Dec 2024',
    highlights: [
      'Built Freight Forwarding SPA using Angular 17 with reactive and template-driven forms and client-side validation.',
      'Designed responsive, mobile-first UI components using Bootstrap 5 and Angular Material with cross-browser compatibility.',
      'Managed async state using RxJS Observables for efficient API data handling and real-time updates.',
    ],
    tech: ['Angular 17', 'Bootstrap 5', 'Angular Material', 'RxJS'],
  },
  {
    role: 'Junior Developer (Training Program)',
    company: 'Strinkit Technologies & Services',
    location: 'Rajapalayam, Tamil Nadu',
    period: 'Aug 2023 – Jun 2024',
    highlights: [
      'Engineered full-stack apps (Employee Records & Mobile Shop) with Angular and Node.js, supporting CRUD for 200+ entries.',
      'Built Student Management System with jQuery, PHP, MySQL; optimised queries for 1,000+ student profiles.',
    ],
    tech: ['Angular', 'Node.js', 'MySQL', 'jQuery', 'PHP'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>// 03. experience</span>
          <h2 className={styles.title}>Work History</h2>
          <p className={styles.subtitle}>My professional journey so far</p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.timelineLine}>
                <div className={`${styles.dot} ${exp.current ? styles.dotActive : ''}`}></div>
                {i < experiences.length - 1 && <div className={styles.line}></div>}
              </div>

              <div className={styles.card}>
                {exp.current && <span className={styles.currentBadge}>● Current</span>}
                <div className={styles.cardTop}>
                  <div>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <div className={styles.company}>{exp.company}</div>
                    <div className={styles.meta}>{exp.location} · {exp.period}</div>
                  </div>
                </div>

                <ul className={styles.highlights}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} className={styles.highlight}>{h}</li>
                  ))}
                </ul>

                <div className={styles.techRow}>
                  {exp.tech.map(t => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
