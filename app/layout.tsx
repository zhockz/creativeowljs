import type { Metadata, Viewport } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";
import Preloader from "@/components/Preloader";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  keywords: [
    "Creative Owl", "creative studio", "photography Philippines", "videography Philippines",
    "wedding photographer", "event videography", "product photography", "web design Philippines",
    "website development", "landing page design", "e-commerce website",
  ],
  authors: [{ name: SITE.name }],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/assets/icons/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/assets/icons/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PH",
    url: "/",
    title: SITE.shortTitle,
    description:
      "We capture. We create. We code. Professional photography, cinematic video, and websites that convert, all under one roof.",
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: "Creative Owl: Photography, Videography, Web Design & Development" }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.shortTitle,
    description: "We capture. We create. We code. Photography, videography, and website design & development.",
    images: [SITE.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll-reveal animations only start once JavaScript runs, so content stays visible to crawlers. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}
