import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <div className={`${styles.intro} animate-fade-in`}>
          <p className={styles.role}>Software Engineer</p>
          <h1 className={styles.title}>Satyam Rawat</h1>
          <p className={styles.description}>
            I’m an SDE 1 at 42Gears Mobility Systems. I build features for
            SureMDM, which helps IT teams manage over 10,000 enterprise devices.
          </p>
          <p className={styles.description}>
            My work ranges from automating software installs in Swift to building
            REST APIs with Node.js and MongoDB. I also use React to build web
            interfaces and Flutter to develop mobile apps.
          </p>
          <div className={styles.actions}>
            <a href="#projects">View projects <span aria-hidden="true">↓</span></a>
            <a href="/Satyam_Kumar_Rawat_Resume.pdf" target="_blank" rel="noopener noreferrer">
              Résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className={styles.portrait}>
          <Image src="/portrait.png" alt="Satyam Kumar Rawat" fill preload
            sizes="(max-width: 720px) 180vw, 118vw" />
        </div>
      </div>
    </section>
  );
}
