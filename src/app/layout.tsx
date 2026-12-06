import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Bricolage_Grotesque,
  Instrument_Sans,
  Newsreader,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

const siteUrl = "https://darkcypher-portfolio.vercel.app";

const siteTitle = "Samuel Ekpo — DarkCypher Portfolio";

const siteDescription =
  "Samuel Amos Ekpo — DarkCypher. Nigerian software engineer and technology entrepreneur, co-founder of ADITH and CEO of Sterling Technologies.";

const socialPreviewImage = "/images/darkcypher-social-preview.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | DarkCypher",
  },

  description: siteDescription,

  applicationName: "DarkCypher",

  authors: [
    {
      name: "Samuel Ekpo",
    },
  ],

  creator: "Samuel Ekpo",

  publisher: "DarkCypher",

  alternates: {
    canonical: "/",
  },

  keywords: [
    "DarkCypher",
    "Samuel Ekpo",
    "Samuel Amos Ekpo",
    "Sterling Technologies",
    "ADITH",
    "Software Engineer",
    "AI Engineer",
    "Web Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "AI Automation",
    "Cybersecurity",
    "Nigeria",
  ],

  category: "technology",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: siteUrl,
    siteName: "DarkCypher",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: socialPreviewImage,
        width: 1200,
        height: 630,
        alt: "DarkCypher — Software Engineer, Developer and Cybersecurity Enthusiast",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@Sterling_Tech19",
    images: [
      {
        url: socialPreviewImage,
        alt: "DarkCypher — Software Engineer, Developer and Cybersecurity Enthusiast",
      },
    ],
  },
};

// Runs before first paint: restores the persisted theme (localStorage
// "darkcypher-theme") or falls back to the OS colour-scheme preference.
const themeInitScript = `(function(){try{var t=localStorage.getItem("darkcypher-theme");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${newsreader.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Icon-font stylesheets used by the design (Font Awesome + Devicon) */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css"
        />
        {children}
      </body>
    </html>
  );
}
