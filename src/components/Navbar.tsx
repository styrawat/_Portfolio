import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <Link href="#hero"></Link>
      </div>
      <div className={styles.navLinks}>
        <Link href="#about">ABOUT</Link>
        <Link href="#skills">SKILLS</Link>
        <Link href="#stats">STATS</Link>
        <Link href="#experience">EXPERIENCE</Link>
        <Link href="#projects">PROJECTS</Link>
        <Link href="#education">EDUCATION</Link>
        <Link href="#contact">CONTACT</Link>
      </div>
    </nav>
  );
}
