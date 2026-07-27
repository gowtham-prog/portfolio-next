import "./globals.css";
import { DM_Mono, DM_Sans } from "next/font/google";
import Metrics from "./metrics";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = "https://gowthamkv-full-stack-developer.vercel.app";
const title = "Gowtham Kumar Vulluri | Freelance Shopify & Full Stack Developer";
const description = "Freelance Shopify and full-stack developer for high-performing ecommerce storefronts, headless Next.js sites, custom Shopify backends, and web applications.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Gowtham Kumar Vulluri",
  },
  description,
  applicationName: "Gowtham Kumar Vulluri Portfolio",
  authors: [{ name: "Gowtham Kumar Vulluri", url: siteUrl }],
  creator: "Gowtham Kumar Vulluri",
  publisher: "Gowtham Kumar Vulluri",
  category: "technology",
  keywords: ["freelance Shopify developer", "headless Shopify developer", "Shopify backend developer", "ecommerce website developer", "Next.js developer", "full stack developer"],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Gowtham Kumar Vulluri",
    title,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Gowtham Kumar Vulluri — Freelance Shopify and Full Stack Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>
        {children}
        <Metrics />
      </body>
    </html>
  );
}
