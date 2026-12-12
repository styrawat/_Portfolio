"use client";

import { useRef, useState } from "react";
import styles from "./Navbar.module.css";

const sections = ["Experience", "Projects", "Skills", "Education", "Contact"];

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The current page can still switch themes when storage is blocked.
  }
}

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
        <svg aria-hidden="true" viewBox="0 0 40 32" width="38" height="32"
          fill="none" stroke="currentColor" strokeWidth="3.2"
          strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 8 3 16l8 8M29 8l8 8-8 8" />
          <path stroke="var(--accent-blue)" d="M23.5 4 16.5 28" />
        </svg>
      </a>
      <button className={styles.menu} ref={toggle} aria-expanded={open} aria-controls="sections"
        onClick={() => setOpen(!open)}>{open ? "Close ×" : "Menu ☰"}</button>
      <div id="sections" className={styles.links} data-open={open}>
        {sections.map(label => (
          <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
      <button type="button" className={styles.theme} onClick={toggleTheme}>
        <span className={styles.sun}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </svg>
          <span>Switch to light mode</span>
        </span>
        <span className={styles.moon}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
          </svg>
          <span>Switch to dark mode</span>
        </span>
      </button>
    </nav>
  );
}
