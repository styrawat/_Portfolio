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
              Hello! I&#39;m Satyam, a software engineer deeply passionate about 
              problem-solving and crafting robust, scalable applications. My journey is driven by a continuous desire to learn and map complex technical requirements into seamless user experiences.
            </p>
            <p className={styles.paragraph}>
              I specialize in bridging the gap between back-end architecture and front-end design, allowing me to build complete products from the ground up. Whether it is solving algorithmic challenges or optimizing system performance, I thrive on engineering solutions that make a tangible impact.
            </p>
          </div>
          <div className={styles.statsContainer}>
            <MagicCard className={styles.glassCard}>
              <h3 className={styles.statNumber}>1000+</h3>
              <p className="text-subtle">DSA Problems Solved</p>
            </MagicCard>
            <MagicCard className={styles.glassCard}>
              <h3 className={styles.statNumber}>5-Star</h3>
              <p className="text-subtle">C++ on HackerRank</p>
            </MagicCard>
          </div>
        </div>
      </div>
    </section>
  );
}
