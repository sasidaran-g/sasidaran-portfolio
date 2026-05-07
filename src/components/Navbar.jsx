import { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = links.map((l) =>
        document.getElementById(l.toLowerCase()),
      );
      const current = sections.find((s) => {
        if (!s) return false;
        const rect = s.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.logo}>
        <span className={styles.logoCode}>&lt;</span>
        SG
        <span className={styles.logoCode}>/&gt;</span>
      </div>
      <div className={`${styles.links} ${menuOpen ? styles.open : ""}`}>
        {links.map((l) => (
          <button
            key={l}
            className={`${styles.link} ${active === l.toLowerCase() ? styles.activeLink : ""}`}
            onClick={() => scrollTo(l.toLowerCase())}
          >
            {l}
          </button>
        ))}
        <a
          href="/sasidaran_g_frontend_developer.pdf"
          download
          className={styles.resumeBtn}
        >
          Resume ↓
        </a>
      </div>
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen((m) => !m)}
      >
        <span className={menuOpen ? styles.barOpen : ""}></span>
        <span className={menuOpen ? styles.barOpen : ""}></span>
        <span className={menuOpen ? styles.barOpen : ""}></span>
      </button>
    </nav>
  );
}
