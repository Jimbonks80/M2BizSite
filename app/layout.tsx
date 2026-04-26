import type { Metadata } from "next";
import { Geist, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/site/JsonLd";
import "./globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "700"],
});

export const metadata: Metadata = {
  title: "M Squared Heating and Air | Huntersville HVAC",
  description:
    "Honest residential HVAC service for Huntersville, NC and the surrounding Lake Norman area. Cooling, heating, heat pumps, and maintenance plans.",
  metadataBase: new URL("https://m2heatingandair.com"),
  openGraph: {
    title: "M Squared Heating and Air | Huntersville HVAC",
    description:
      "Honest residential HVAC service for Huntersville, NC and the surrounding Lake Norman area.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
