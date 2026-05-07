import styles from "./Projects.module.css";

const projects = [
  {
    num: "01",
    name: "Employee Records & Inventory Manager",
    description:
      "Full-stack CRUD application managing 200+ employee and inventory records with advanced pagination, search filters, and export features.",
    tech: ["Angular", "Node.js", "MySQL", "REST APIs"],
    highlights: [
      "200+ records managed",
      "Pagination & search",
      "Export features",
    ],
    color: "#7c6aff",
    period: "2023–2024",
  },
  {
    num: "02",
    name: "Student Management System",
    description:
      "Web application for managing 1,000+ student profiles with optimised database queries, CRUD operations, and reporting capabilities.",
    tech: ["jQuery", "PHP", "MySQL", "HTML5", "CSS3"],
    highlights: ["1,000+ profiles", "Query optimisation", "CRUD operations"],
    color: "#00e5a0",
    period: "2023",
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.sectionTag}>// 04. projects</span>
          <h2 className={styles.title}>Featured Work</h2>
          <p className={styles.subtitle}>Projects I've built and shipped</p>
        </div>

        <div className={styles.grid}>
          {projects.map((p) => (
            <div
              key={p.num}
              className={styles.card}
              style={{ "--proj-color": p.color }}
            >
              <div className={styles.cardTop}>
                <span className={styles.num}>{p.num}</span>
                <span className={styles.period}>{p.period}</span>
              </div>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.desc}>{p.description}</p>

              <div className={styles.highlights}>
                {p.highlights.map((h) => (
                  <span key={h} className={styles.highlight}>
                    ✓ {h}
                  </span>
                ))}
              </div>

              <div className={styles.techRow}>
                {p.tech.map((t) => (
                  <span key={t} className={styles.tech}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
