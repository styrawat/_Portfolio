import styles from "./About.module.css";
import MagicCard from "./MagicCard";

export default function About() {
  return (
    <section id="about" className={styles.aboutSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">About Me</h2>
          <div className={styles.line}></div>
        </div>
        
        <div className={styles.summaryGrid}>
          <div className={styles.textContent}>
            <p className={styles.paragraph}>
              Hello! I&#39;m Satyam, a Software Engineer (Member of Technical Staff) at 42Gears Mobility Systems
              with 1 year of professional experience, including a 6-month internship. I build system-level features
              for the SureMDM enterprise device-management agent for iOS and macOS, which runs on 10,000+ endpoints:
              Network Extension telemetry and filtering, Just-In-Time (JIT) privilege elevation, XPC and LaunchDaemon
              install jobs, and Swift Concurrency and Core Data modules.
            </p>
            <p className={styles.paragraph}>
              I have strong CS fundamentals, with 1050+ DSA problems solved and a 5-Star C++ rating on HackerRank, and
              full-stack experience with React, Node.js, Express.js and MongoDB. I hold a B.E. in Computer Science from
              Chandigarh University (2022 – 2026, CGPA 8.53). Open to SDE, Backend, Full-Stack and Mobile (iOS) roles.
            </p>
          </div>
          <div className={styles.statsContainer}>
            <MagicCard className={styles.glassCard}>
              <h3 className={styles.statNumber}>1050+</h3>
              <p className="text-subtle">DSA Problems Solved</p>
            </MagicCard>
            <MagicCard className={styles.glassCard}>
              <h3 className={styles.statNumber}>5-Star</h3>
              <p className="text-subtle">C++ on HackerRank</p>
            </MagicCard>
            <MagicCard className={styles.glassCard}>
              <h3 className={styles.statNumber}>8.53</h3>
              <p className="text-subtle">CGPA, B.E. CSE, Chandigarh University</p>
            </MagicCard>
          </div>
        </div>
      </div>
    </section>
  );
}
