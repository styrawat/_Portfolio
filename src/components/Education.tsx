import styles from "./Experience.module.css";
import MagicCard from "./MagicCard";

const education = [
  {
    title: "Bachelor of Engineering in Computer Science",
    place: "Chandigarh University, Punjab",
    duration: "2022 — 2026",
    points: [
      "CGPA: 8.53 / 10",
      "Core coursework: Data Structures & Algorithms, OOP, Operating Systems, DBMS, Computer Networks",
    ],
  },
  {
    title: "CBSE Class XII (Senior Secondary)",
    place: "Saraswati Shishu Mandir, Gorakhpur",
    duration: "2021",
    points: ["Aggregate: 90.3%"],
  },
  {
    title: "CBSE Class X (Secondary)",
    place: "Saraswati Shishu Mandir, Gorakhpur",
    duration: "2019",
    points: ["Aggregate: 88.4%"],
  },
];

const achievements = [
  {
    text: "Solved 1050+ DSA problems across LeetCode, GeeksforGeeks, CodeStudio and Codeforces (Graphs, Dynamic Programming, Trees, Recursion, Sliding Window).",
    link: "https://leetcode.com/u/styrawat/",
    label: "LeetCode",
  },
  {
    text: "5-Star (Gold) rating in C++ on HackerRank.",
    link: "https://www.hackerrank.com/profile/styrawat",
    label: "HackerRank",
  },
];

export default function Education() {
  return (
    <section id="education" className={styles.experienceSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Education &amp; Achievements</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.timeline}>
          {education.map((e) => (
            <MagicCard key={e.title} className={styles.experienceCard}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.jobTitle}>{e.title}</h3>
                  <h4 className={styles.company}>{e.place}</h4>
                </div>
                <div className={styles.duration}>{e.duration}</div>
              </div>
              <ul className={styles.achievements}>
                {e.points.map((p, i) => (
                  <li key={i}>
                    <span className={styles.bullet}>▹</span>
                    {p}
                  </li>
                ))}
              </ul>
            </MagicCard>
          ))}

          <MagicCard className={styles.experienceCard}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.jobTitle}>Achievements</h3>
                <h4 className={styles.company}>Competitive Programming</h4>
              </div>
            </div>
            <ul className={styles.achievements}>
              {achievements.map((a, i) => (
                <li key={i}>
                  <span className={styles.bullet}>▹</span>
                  {a.text}{" "}
                  <a href={a.link} target="_blank" rel="noopener noreferrer">
                    ({a.label})
                  </a>
                </li>
              ))}
            </ul>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
