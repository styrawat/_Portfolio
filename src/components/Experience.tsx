import styles from "./Experience.module.css";
import MagicCard from "./MagicCard";

const roles = [
  {
    title: "SDE 1 (Software Development Engineer)",
    company: "42Gears Mobility Systems — Apple Development Team",
    duration: "Jul 2026 — Present",
    points: [
      "Built Network Extension modules to measure per-app data usage and filter traffic on managed Apple devices.",
      "Implemented time-limited administrator access on macOS with automatic revocation.",
      "Automated app installation, upgrades and removal on managed Macs using XPC, LaunchDaemon and shell scripts.",
      "Fixed race conditions with Swift actors and async/await, and optimized Core Data batch queries for device telemetry.",
    ],
  },
  {
    title: "Member of Technical Staff (Intern)",
    company: "42Gears Mobility Systems — Apple Development Team",
    duration: "Jan 2026 — Jul 2026",
    points: [
      "Built and maintained iOS/macOS app features using Swift, UIKit, Core Data and UserDefaults; optimized Core Data fetch requests and background-thread work to reduce UI latency.",
      "Fixed bugs, refactored legacy modules, and worked with Git branching workflows during Agile sprints.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.experienceSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Experience</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.timeline}>
          {roles.map((role) => (
            <MagicCard key={role.title} className={styles.experienceCard}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.jobTitle}>{role.title}</h3>
                  <h4 className={styles.company}>{role.company}</h4>
                </div>
                <div className={styles.duration}>{role.duration}</div>
              </div>
              <ul className={styles.achievements}>
                {role.points.map((point, i) => (
                  <li key={i}>
                    <span className={styles.bullet}>▹</span>
                    {point}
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
