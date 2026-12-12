import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.inner}>
        <div className={`${styles.intro} animate-fade-in`}>
          <p className={styles.role}>iOS &amp; macOS Engineer</p>
          <h1 className={styles.title}>Satyam Rawat<span>.</span></h1>
          <p className={styles.description}>
            I’m an SDE 1 at 42Gears Mobility Systems, where I build iOS and macOS
            features for SureMDM, used on over 10,000 enterprise devices.
          </p>
          <p className={styles.description}>
            I use Swift to track network usage by app, automate software installs
            and give Mac users temporary admin access. I also build web apps with
            React, Node.js and MongoDB.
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
