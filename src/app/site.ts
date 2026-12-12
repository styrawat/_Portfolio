export const siteUrl = "https://www.satyamrawat.in/";
export const siteName = "Satyam Rawat";
export const fullName = "Satyam Kumar Rawat";
export const description =
  "Satyam Kumar Rawat is a software engineer at 42Gears Mobility Systems. Explore his portfolio of backend, full-stack and mobile projects, experience and certifications.";

export const profile = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteUrl + "#website",
      url: siteUrl,
      name: siteName,
      alternateName: fullName,
    },
    {
      "@type": "ProfilePage",
      "@id": siteUrl + "#profile",
      url: siteUrl,
      name: siteName + " | Software Engineer at 42Gears",
      description,
      isPartOf: { "@id": siteUrl + "#website" },
      mainEntity: {
        "@type": "Person",
        "@id": siteUrl + "#person",
        name: fullName,
        alternateName: siteName,
        url: siteUrl,
        image: siteUrl + "Photo.png",
        jobTitle: "Software Engineer",
        worksFor: { "@type": "Organization", name: "42Gears Mobility Systems" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Chandigarh University" },
        sameAs: [
          "https://github.com/styrawat",
          "https://www.linkedin.com/in/satyam-rawat-1a81b124a/",
          "https://leetcode.com/u/styrawat/",
          "https://codolio.com/profile/styrawat",
        ],
      },
    },
  ],
};
