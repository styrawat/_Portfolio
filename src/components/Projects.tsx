"use client";

import styles from "./Projects.module.css";
import MagicCard from "./MagicCard";

const projects = [
  {
    title: "E-Commerce Web Application",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    description: 
      "Built a full-stack e-commerce platform with robust authentication, comprehensive product catalog, and secure order management. Designed and implemented REST APIs for user and product services to handle heavy traffic. Focused heavily on improving page load performance and enhancing overall UI responsiveness.",
    links: { github: "#", external: "#" }
  },
  {
    title: "CUMeal App",
    tech: ["Flutter", "Firebase"],
    description: 
      "Developed a cross-platform real-time hostel meal tracking application serving students. Integrated Firebase Firestore to provide live menu updates and push notifications efficiently. Designed a highly responsive UI with a strong emphasis on improved accessibility and a seamless user experience.",
    links: { github: "#", external: "#" }
  },
  {
    title: "Sorting Visualizer",
    tech: ["React", "JavaScript", "Node.js"],
    description: "Developed an interactive tool to visualize Bubble, Merge, and Quick Sort algorithms using React. Implemented adjustable animation speeds, custom array generation, and performance-focused rendering for a smooth learning experience.",
    links: { github: "#", external: "#" }
  }
];

export default function Projects() {
  return (
    <section id="projects" className={styles.projectsSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Some Things I&#39;ve Built</h2>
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
                  {/* Placeholder links, user can update */}
                  <a href={project.links.github} aria-label="GitHub Link">
                    <svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-github">
                      <title>GitHub</title>
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </a>
                </div>
              </div>

              <h3 className={styles.projectTitle}>
                <a href={project.links.external}>{project.title}</a>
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
