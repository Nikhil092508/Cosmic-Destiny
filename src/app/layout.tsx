import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Cosmic Destiny Interface — AI-Powered Vedic Kundali",
  description:
    "Decode the architecture of your destiny through ancient Vedic intelligence and futuristic AI visualization. Premium AI-powered Kundali analysis, Mahadasha timelines, career predictions, and personalized remedies.",
  keywords: [
    "Vedic Astrology",
    "Kundali",
    "AI Astrology",
    "Mahadasha",
    "Birth Chart",
    "Horoscope",
    "Jyotish",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-midnight text-cosmic-white">
        {children}
      </body>
    </html>
  );
}
