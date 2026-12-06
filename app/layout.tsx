import type { Metadata } from "next";
import {
  Cinzel,
  DM_Mono,
  Geist,
  Geist_Mono,
} from "next/font/google";
import ExperienceProvider from "@/components/ExperienceProvider";
import SoundProvider from "@/components/SoundProvider";
import Toaster from "@/components/ui/Toaster";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
  preload: true,
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-dm-mono",
  display: "swap",
  preload: true,
});

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${process.env.NEXT_PUBLIC_SITE_URL}`),
  title: "Mohd Musaiyab — Backend & Full Stack Engineer",
  description:
    "Portfolio of Mohd Musaiyab — Systems & Full Stack Engineer specializing in distributed architectures, high-concurrency Go backends, Next.js, and Redis.",
  openGraph: {
    title: "Mohd Musaiyab — Backend & Full Stack Engineer",
    description:
      "Systems & Full Stack Engineer specializing in distributed architectures, high-concurrency Go backends, Next.js, and Redis.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL}`,
    siteName: "Mohd Musaiyab Portfolio",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohd Musaiyab — Backend & Full Stack Engineer",
    description:
      "Systems & Full Stack Engineer specializing in distributed architectures, high-concurrency Go backends, Next.js, and Redis.",
    creator: "@MohdMusaiyab",
    site: "@MohdMusaiyab",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  other: {
    "og:logo": `${process.env.NEXT_PUBLIC_SITE_URL}/icon.svg`,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-experience="winter"
      suppressHydrationWarning
      className={`${cinzel.variable} ${dmMono.variable} ${geistSans.variable} ${geistMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="antialiased selection:bg-white/20"
      >
        <svg
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 0,
            height: 0,
            overflow: "hidden",
          }}
        >
          <defs>
            <filter
              id="skill-pill-glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
              </feMerge>
            </filter>
          </defs>
        </svg>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                localStorage.removeItem("experience-storage");
                document.documentElement.setAttribute("data-experience", "winter");
              } catch (e) {}
            `,
          }}
        />
        <ExperienceProvider>
          <SoundProvider>
            {children}
            <Toaster />
          </SoundProvider>
        </ExperienceProvider>
        <Analytics />
      </body>
    </html>
  );
}
