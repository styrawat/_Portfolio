import styles from "./Experience.module.css";
import MagicCard from "./MagicCard";

export default function Experience() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Where I&#39;ve Worked</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.timeline}>
          <MagicCard className={styles.experienceCard}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.jobTitle}>Member of Technical Staff (Intern)</h3>
                <h4 className={styles.company}>42Gears Mobility Systems — Apple Development Team</h4>
              </div>
              <div className={styles.duration}>Jan 2026 — Present</div>
            </div>
            <ul className={styles.achievements}>
              <li>
                <span className={styles.bullet}>▹</span>
                Developing and maintaining enterprise-level iOS and macOS applications using Swift and UIKit.
              </li>
              <li>
                <span className={styles.bullet}>▹</span>
                Debugging and resolving concurrency-related issues to improve data consistency.
              </li>
              <li>
                <span className={styles.bullet}>▹</span>
                Optimizing Core Data operations and enhancing background thread performance.
              </li>
              <li>
                <span className={styles.bullet}>▹</span>
                Collaborating with cross-functional teams during feature development and code reviews.
              </li>
            </ul>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
