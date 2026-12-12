import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const siteUrl = "https://www.satyamrawat.in";
const siteTitle = "Satyam Kumar Rawat | Software Engineer at 42Gears";
const siteDescription =
  "Satyam Kumar Rawat is a software engineer at 42Gears Mobility Systems. Explore his work in enterprise device management, backend APIs, full-stack web development and mobile apps.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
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
    siteName: "Satyam Kumar Rawat",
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
