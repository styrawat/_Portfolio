import styles from "./Skills.module.css";
import MagicCard from "./MagicCard";

const skillCategories = [
  {
    title: "Languages",
    skills: ["C++", "Java", "JavaScript", "Swift", "Dart", "Shell scripting", "SQL"],
  },
  {
    title: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "Operating Systems", "DBMS", "Computer Networks", "Concurrency & Multithreading"],
  },
  {
    title: "Systems & Mobile",
    skills: ["iOS", "macOS", "SwiftUI", "UIKit", "Core Data", "Network Extension", "XPC / IPC", "LaunchDaemon", "Swift Concurrency (async/await, actors)", "GCD", "Flutter"],
  },
  {
    title: "Backend & Web",
    skills: ["Node.js", "Express.js", "React", "REST APIs", "JSON", "JWT Authentication", "MongoDB", "Firebase"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "GitHub", "Xcode", "VS Code", "Postman", "Jira", "Agile/Scrum", "Code Reviews", "XCTest", "Linux/macOS Terminal"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.skillsSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Technical Skills</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.gridContainer}>
          {skillCategories.map((category, index) => (
            <MagicCard key={index} className={styles.categoryCard}>
              <h3 className={styles.categoryTitle}>{category.title}</h3>
              <ul className={styles.skillsList}>
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className={styles.skillItem}>
                    <span className={styles.bullet}>▹</span> {skill}
                  </li>
                ))}
              </ul>
            </MagicCard>
          ))}
        </div>
      </div>
    </section>
  );
}
