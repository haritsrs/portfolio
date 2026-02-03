import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Editorial serif font for headlines
const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio | AI/ML Researcher",
  description: "Research portfolio of an AI/ML student researcher. Exploring the intersection of machine learning, cognition, and responsible AI development.",
  keywords: ["AI", "ML", "Machine Learning", "Research", "Portfolio"],
  authors: [{ name: "TODO: Harits Setiono" }],
  openGraph: {
    title: "Portfolio | AI/ML Researcher",
    description: "Research portfolio of an AI/ML student researcher.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
