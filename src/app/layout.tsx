import type { Metadata } from "next";
import { Fraunces, Syne, JetBrains_Mono } from "next/font/google";
import "highlight.js/styles/atom-one-dark.css";
import "./globals.css";
import ParticleBackground from "@/components/ParticleBackground";

const fraunces = Fraunces({
  variable: "--font-display-google",
  subsets: ["latin"],
  weight: ["300", "700", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-body-google",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-google",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scholar — Academic Q&A",
  description: "Where curiosity finds answers. Post doubts, tag subjects, upvote answers and build your reputation in a thriving academic community.",
};

export default function RootLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${syne.variable} ${jetbrainsMono.variable}`}>
      <body>
        <ParticleBackground />
        {children}
        {modal}
      </body>
    </html>
  );
}
