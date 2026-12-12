import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <div className="animate-fade-in">
          <p className={styles.role}>iOS &amp; macOS Engineer</p>
          <h1 className={styles.title}>Satyam Rawat<span>.</span></h1>
          <p className={styles.description}>
            SDE 1 at 42Gears Mobility Systems. I build system-level features
            for the SureMDM agent on 10,000+ enterprise endpoints.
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
            sizes="(max-width: 720px) 80vw, (max-width: 1360px) 46vw, 600px" />
        </div>
      </div>
    </section>
  );
}
