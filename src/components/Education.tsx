import styles from "./Experience.module.css";
import MagicCard from "./MagicCard";

const education = [
  {
    title: "Bachelor of Engineering in Computer Science",
    place: "Chandigarh University, Punjab",
    duration: "2022 — 2026",
    points: [
      "CGPA: 8.53 / 10",
    ],
  },
];

const certifications = [
  {
    course: "Cloud Computing",
    award: "Elite Gold",
    result: "91% · Top 1% of 23,872 certified learners",
    date: "April 2024",
    media: "1211816792",
  },
  {
    course: "Foundation of Cloud IoT Edge ML",
    award: "Elite Silver",
    result: "84% · 7,371 certified learners",
    date: "April 2025",
    media: "1212174006",
  },
];

const achievements = [
  {
    text: "Solved 1,050+ algorithm problems across LeetCode, GeeksforGeeks, CodeStudio and Codeforces.",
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
              </div>
            </div>
            <h4 className={styles.company}>NPTEL certifications</h4>
            <div className={styles.certificates}>
              {certifications.map(cert => (
                <div key={cert.course}>
                  <p className={styles.award}>{cert.award} · {cert.date}</p>
                  <h5>{cert.course}</h5>
                  <p>{cert.result}</p>
                  <a href={`https://www.linkedin.com/in/satyam-rawat-1a81b124a/overlay/Certifications/${cert.media}/treasury/?profileId=ACoAAD2b7tABn2zcuqfJdTAr_ZrmcVWxYveG6bM`}
                    target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.course} certificate on LinkedIn`}>
                    View certificate ↗
                  </a>
                </div>
              ))}
            </div>
            <div className={styles.cardHeader}>
              <div>
                <h4 className={styles.company}>Competitive Programming</h4>
              </div>
            </div>
            <ul className={styles.achievements}>
              {achievements.map((a, i) => (
                <li key={i}>
                  <span className={styles.bullet}>▹</span>
                  <span>{a.text}{" "}
                  <a href={a.link} target="_blank" rel="noopener noreferrer">
                    ({a.label})
                  </a></span>
                </li>
              ))}
            </ul>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
