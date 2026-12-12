import styles from "./Experience.module.css";
import MagicCard from "./MagicCard";

const roles = [
  {
    title: "Member of Technical Staff (Software Engineer)",
    company: "42Gears Mobility Systems — Apple Development Team",
    duration: "Jul 2026 — Present",
    points: [
      "Develop features for the SureMDM device-management agent for iOS and macOS, deployed across 10,000+ enterprise endpoints, using Swift, SwiftUI and UIKit.",
      "Built Network Extension modules with NEFilterProvider and NEAppProxyProvider for real-time per-app data-usage telemetry and network traffic filtering on managed devices.",
      "Implemented Just-In-Time (JIT) privilege elevation, granting time-bound admin rights on managed Macs and revoking them automatically.",
      "Built PKG/DMG install, upgrade and uninstall jobs using Swift, shell scripting, XPC inter-process communication (IPC) and LaunchDaemon helper agents, with code signing and notarization.",
      "Refactored asynchronous workflows to Swift Concurrency (async/await, actors) alongside GCD queues, fixing race conditions and shared-state bugs to improve agent stability.",
      "Built Core Data-backed telemetry and device-management modules; optimized models, indexes and batch fetches, and contributed to a resumable Download Manager.",
      "Took part in code reviews, wrote XCTest unit tests, and worked with QA and Product in Agile sprints to ship features and fix production issues.",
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
          <h2 className="heading-md">Where I&#39;ve Worked</h2>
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
