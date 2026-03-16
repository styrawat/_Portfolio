import styles from "./CodolioStats.module.css";
import MagicCard from "./MagicCard";

// Due to strict bot protections on GeeksforGeeks and CodeStudio, 
// these values are stored here so you can manually update them occasionally.
const MANUAL_STATS = {
  gfg: 210,         // Update this with your actual GFG count
  codestudio: 110,  // Update this with your actual CodeStudio count
  hackerrank: 19    // Update this with your HackerRank count
};

async function fetchStats() {
  let leetcodeData = { totalSolved: 0 };
  let codeforcesData = { solvedCount: 0, rating: 0 };

  try {
    // 1. Fetch LeetCode Stats (via GraphQL)
    const leetcodeRes = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query {
            matchedUser(username: "styrawat") {
              submitStats {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
            }
          }
        `
      }),
      next: { revalidate: 3600 } 
    });
    
    if (leetcodeRes.ok) {
      const lcJson = await leetcodeRes.json();
      const acSubmissionNum = lcJson?.data?.matchedUser?.submitStats?.acSubmissionNum;
      if (acSubmissionNum) {
        const total = acSubmissionNum.find((item: any) => item.difficulty === "All");
        if (total) leetcodeData.totalSolved = total.count;
      }
    }

    // 2. Fetch CodeForces Problem Count (Public API status)
    const cfRes = await fetch("https://codeforces.com/api/user.status?handle=styrawat", {
      next: { revalidate: 3600 }
    });
    
    if (cfRes.ok) {
      const cfJson = await cfRes.json();
      if (cfJson.status === "OK" && cfJson.result) {
        // Filter unique problems that have verdict "OK" (Accepted)
        const solvedProblems = new Set();
        cfJson.result.forEach((submission: any) => {
          if (submission.verdict === "OK") {
            solvedProblems.add(submission.problem.name);
          }
        });
        codeforcesData.solvedCount = solvedProblems.size;
      }
    }
  } catch (error) {
    console.error("Error fetching live stats:", error);
  }

  return { leetcodeData, codeforcesData };
}

export default async function LiveStats() {
  const { leetcodeData, codeforcesData } = await fetchStats();

  // Calculate Grand Total across all platforms
  const grandTotal = 
    leetcodeData.totalSolved + 
    codeforcesData.solvedCount + 
    MANUAL_STATS.gfg + 
    MANUAL_STATS.codestudio + 
    MANUAL_STATS.hackerrank;

  return (
    <section id="stats" className={styles.statsSection}>
      <div className={styles.contentWrapper}>
        <div className={styles.header}>
          <h2 className="heading-md">Problem Solving Journey</h2>
          <div className={styles.line}></div>
        </div>

        <div className={styles.statsGrid}>
          {/* Top Row: Grand Total prominently displayed */}
          <MagicCard className={styles.statsCard} style={{ gridColumn: "span 3", padding: "40px" }}>
             <p className={styles.statLabel} style={{ fontSize: "1.2rem", color: "var(--accent-blue)" }}>Total Problems Solved</p>
             <h3 className={styles.statValue} style={{ fontSize: "5rem" }}>1000+</h3>
             <p className={styles.textMuted} style={{ marginTop: "15px", letterSpacing: "1px" }}>
               Solved across LeetCode, CodeForces, GeeksforGeeks, CodeStudio, and HackerRank
             </p>
          </MagicCard>

          {/* Bottom Row: Breakdown of specific platforms requested */}
          <MagicCard className={styles.statsCard}>
            <p className={styles.statLabel}>LeetCode</p>
            <h3 className={styles.statValue} style={{ color: "#ffa116" }}>{leetcodeData.totalSolved || "..."}</h3>
          </MagicCard>
          
          <MagicCard className={styles.statsCard}>
            <p className={styles.statLabel}>GeeksforGeeks</p>
            <h3 className={styles.statValue} style={{ color: "#2f8d46" }}>{MANUAL_STATS.gfg}</h3>
          </MagicCard>
          
          <MagicCard className={styles.statsCard}>
            <p className={styles.statLabel}>CodeForces</p>
            <h3 className={styles.statValue} style={{ color: "#1f8acb" }}>{codeforcesData.solvedCount || "..."}</h3>
          </MagicCard>

        </div>
      </div>
    </section>
  );
}
