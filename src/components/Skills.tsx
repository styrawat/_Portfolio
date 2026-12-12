import styles from "./Skills.module.css";
import MagicCard from "./MagicCard";

const skillCategories = [
  {
    title: "Apple platforms",
    skills: ["Swift, SwiftUI, UIKit", "Swift Concurrency, GCD", "Core Data, XCTest", "Network Extension, XPC"],
  },
  {
    title: "Web & cross-platform",
    skills: ["JavaScript, React", "Node.js, Express.js", "MongoDB, Firebase", "Dart, Flutter"],
  },
  {
    title: "Languages & tools",
    skills: ["C++, Java, SQL", "Shell scripting", "Xcode, Git, Postman", "Linux, macOS"],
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
