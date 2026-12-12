"use client";

import styles from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="hero" className={styles.heroSection}>
      {/* Ambient Glows */}
      <div className={`${styles.glow} ${styles.glowLeft}`}></div>
      <div className={`${styles.glow} ${styles.glowRight}`}></div>

      {/* Full-screen Background Portrait Overlay */}
      <div className={`${styles.imageWrapper} animate-fade-in`}>
         <div className={styles.placeholderImage}>
           <Image src="/satyam.jpeg" alt="Satyam Kumar Rawat" layout="fill" objectFit="cover" objectPosition="center top" />
         </div>
      </div>

      <div className={styles.heroContent} style={{ marginTop: "10vh" }}>

        <h1 className={`${styles.title} heading-xl animate-fade-in`} style={{ animationDelay: '0.2s' }}>
          Satyam Rawat
        </h1>
        <p className={`${styles.description} animate-fade-in`} style={{ animationDelay: '0.4s' }}>
          Software Engineer at 42Gears Mobility Systems (iOS &amp; macOS). <br />
          Building system-level features for the SureMDM agent on 10,000+ enterprise endpoints.
        </p>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>SCROLL</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
