import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { siteUrl, siteName, description as siteDescription, profile } from "./site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const siteTitle = siteName + " | Software Engineer at 42Gears";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  verification: { google: "2A7dcPWN2r3kKcEbb1DHXdxBkC0Jaj4YaES7Wl-TxlE" },
  description: siteDescription,
  authors: [{ name: "Satyam Kumar Rawat", url: siteUrl }],
  keywords: [
    "Satyam Kumar Rawat",
    "Satyam Rawat",
    "Software Engineer",
    "iOS Developer",
    "macOS Developer",
    "Swift",
    "42Gears",
    "SureMDM",
    "Network Extension",
    "React",
    "Node.js",
    "Portfolio",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/Photo.png", alt: "Satyam Kumar Rawat" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/Photo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("theme") === "light") {
              document.documentElement.dataset.theme = "light";
            }
          } catch {}
        ` }} />
      </head>
      <body className={`${outfit.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
