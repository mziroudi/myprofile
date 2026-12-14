import type { Metadata } from "next";
import { Archivo, Noto_Kufi_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

// One family, two voices: the width axis gives a tall condensed display cut and a normal text cut.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], weight: ["500"], variable: "--font-kufi" });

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
    <html lang="en" className={`${archivo.variable} ${kufi.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
