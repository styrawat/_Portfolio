"use client";

import styles from "./Projects.module.css";
import MagicCard from "./MagicCard";

const projects = [
  {
    title: "E-Commerce Web Application",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    description:
      "Built a full-stack e-commerce platform with JWT authentication, a product catalog, a cart and order management. Designed RESTful APIs for user, product and order services on MongoDB, and optimized React component rendering to improve page load speed and mobile responsiveness.",
    links: { github: "https://github.com/styrawat" }
  },
  {
    title: "CUMeal — Campus Meal Tracker",
    tech: ["Flutter", "Dart", "Firebase Firestore", "Cloud Messaging"],
    description:
      "Built a cross-platform (Android/iOS) app for Chandigarh University students to track hostel meal menus in real time, with Cloud Firestore sync, announcements and push notifications, and a responsive, accessible Flutter UI.",
    links: { github: "https://github.com/styrawat" }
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
                <div className={styles.links}>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                      <title>GitHub</title>
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className={styles.projectTitle}>
                <a href={project.links.github} target="_blank" rel="noopener noreferrer">{project.title}</a>
              </h3>
              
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
