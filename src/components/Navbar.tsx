"use client";

import { useRef, useState } from "react";
import styles from "./Navbar.module.css";

const sections = ["About", "Skills", "Stats", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <nav className={styles.navbar} aria-label="Main"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}>
      <a className={styles.logo} href="#hero" aria-label="Satyam Rawat home" onClick={() => setOpen(false)}>
        SR<span>.</span>
      </a>
      <button ref={toggle} aria-expanded={open} aria-controls="sections"
        onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
      <div id="sections" className={styles.links} data-open={open}>
        {sections.map(label => (
          <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </nav>
  );
}
