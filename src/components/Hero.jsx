import { useEffect, useState } from 'react'
import styles from './Hero.module.css'
import profilePhoto from '/sasidaran.jpg'

const roles = ['Frontend Developer', 'Angular Specialist', 'React Developer', 'UI Engineer']

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const role = roles[roleIdx]
    let timeout

    if (!deleting && displayed.length < role.length) {
      timeout = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === role.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIdx(i => (i + 1) % roles.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIdx])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={styles.hero} id="about">
      <div className={styles.bgOrbs}>
        <div className={styles.orb1}></div>
        <div className={styles.orb2}></div>
        <div className={styles.grid}></div>
      </div>

      <div className={styles.content}>
        <div className={styles.left}>
          {/* <div className={styles.tag}>
            <span className={styles.dot}></span>
            Available for opportunities
          </div> */}

          <h1 className={styles.name}>
            Hi, I'm <span className={styles.nameAccent}>Sasidaran G</span>
          </h1>

          <div className={styles.roleWrap}>
            <span className={styles.roleText}>{displayed}</span>
            <span className={styles.cursor}>|</span>
          </div>

          <p className={styles.bio}>
            Angular developer with <strong>1.5+ years</strong> building scalable SPAs.
            I specialise in Angular (14–20), TypeScript, RxJS, and performance optimisation —
            delivering clean, reusable components in agile teams.
          </p>

          <div className={styles.btns}>
            <button className={styles.btnPrimary} onClick={() => scrollTo('projects')}>
              View Projects →
            </button>
            <button className={styles.btnOutline} onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
          </div>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNum}>1.5+</span>
              <span className={styles.statLabel}>Years Exp.</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNum}>4</span>
              <span className={styles.statLabel}>Apps Upgraded</span>
            </div>
            <div className={styles.statDivider}></div>
            <div className={styles.stat}>
              <span className={styles.statNum}>25%</span>
              <span className={styles.statLabel}>Speed Boost</span>
            </div>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.photoWrap}>
            <div className={styles.photoRing}></div>
            <div className={styles.photoRing2}></div>
            <img src={profilePhoto} alt="Sasidaran G" className={styles.photo} />
            <div className={styles.badge}>
              <span className={styles.badgeDot}></span>
              Angular v20
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollHint} onClick={() => scrollTo('skills')}>
        <span className={styles.scrollText}>scroll down</span>
        <div className={styles.scrollArrow}>↓</div>
      </div>
    </section>
  )
}
