import styles from "./Projects.module.css";
import MagicCard from "./MagicCard";

const projects = [
  {
    title: "E-Commerce Web Application",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    description:
      "Built a React storefront with a product catalog, cart and order management. Developed REST APIs for accounts, products and orders with Express and MongoDB.",
  },
  {
    title: "CUMeal — Campus Meal Tracker",
    tech: ["Flutter", "Dart", "Firebase Firestore", "Cloud Messaging"],
    description:
      "Built an iOS and Android app for Chandigarh University students to check hostel menus. Firestore syncs menu changes in real time, and push notifications deliver announcements.",
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Projects</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <MagicCard 
              key={index} 
              className={styles.projectCard}
            >
              <div className={styles.cardHeader}>
                <div className={styles.folderIcon}>
                  <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="feather feather-folder">
                    <title>Folder</title>
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                  </svg>
                </div>
              </div>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <div className={styles.projectDescription}>
                <p>{project.description}</p>
              </div>

              <ul className={styles.techList}>
                {project.tech.map((techItem, techIndex) => (
                  <li key={techIndex}>{techItem}</li>
                ))}
              </ul>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  );
}
