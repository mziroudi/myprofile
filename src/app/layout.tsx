import type { Metadata } from "next";
import { Hanken_Grotesk, Newsreader, IBM_Plex_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });

const description =
  "Mouad Ziroudi is a product designer and computer engineer in Casablanca. He designs in Figma and builds in WordPress, React and Python.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mziroudi.site/"),
  title: "Mouad Ziroudi, product designer and developer",
  description,
  openGraph: {
    title: "Mouad Ziroudi",
    description,
    url: "https://mziroudi.site/",
    siteName: "Mouad Ziroudi",
    locale: "en_US",
    type: "website",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image", title: "Mouad Ziroudi", description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
