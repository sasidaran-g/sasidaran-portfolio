import { useEffect, useRef } from 'react'
import styles from './Skills.module.css'

const skillGroups = [
  {
    category: 'Frontend',
    icon: '◈',
    color: '#00d4ff',
    skills: ['Angular 14–20', 'React.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'jQuery'],
  },
  {
    category: 'UI Frameworks',
    icon: '◎',
    color: '#7c6aff',
    skills: ['Bootstrap 5', 'Tailwind CSS', 'Angular Material', 'Fuse Theme'],
  },
  {
    category: 'Reactive & APIs',
    icon: '⟳',
    color: '#00e5a0',
    skills: ['RxJS', 'Observables', 'BehaviorSubject', 'REST APIs', 'HTTP Client', 'NgRx (basics)'],
  },
  {
    category: 'Performance',
    icon: '⚡',
    color: '#ffb300',
    skills: ['Lazy Loading', 'Code Splitting', 'Caching', 'Debouncing'],
  },
  {
    category: 'Testing & Tools',
    icon: '◉',
    color: '#ff6b6b',
    skills: ['Jasmine', 'Karma', 'Unit Testing', 'Git / GitHub', 'Postman', 'Webpack', 'VS Code'],
  },
  {
    category: 'Backend & DevOps',
    icon: '▣',
    color: '#4cc9f0',
    skills: ['Node.js', 'MySQL', 'CI/CD Pipelines', 'Agile / Scrum'],
  },
]

export default function Skills() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('[data-animate]').forEach((el, i) => {
              el.style.animationDelay = `${i * 0.08}s`
              el.classList.add(styles.visible)
            })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className={styles.section} ref={sectionRef}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>// 02. skills</span>
          <h2 className={styles.title}>Tech Stack</h2>
          <p className={styles.subtitle}>Technologies I work with daily</p>
        </div>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={styles.card}
              data-animate
              style={{ '--card-color': group.color }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon} style={{ color: group.color }}>{group.icon}</span>
                <span className={styles.category}>{group.category}</span>
              </div>
              <div className={styles.tags}>
                {group.skills.map(skill => (
                  <span key={skill} className={styles.tag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
