import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Syne, JetBrains_Mono, Dancing_Script, Anton } from "next/font/google";
import "./globals.css";
import DotGridBackground from "@/components/DotGridBackground";
import { ThemeProvider } from "@/components/ThemeProvider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

/* ── Syne: bold architectural display font for headings ── */
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

/* ── JetBrains Mono: crisp monospace for tags & technical details ── */
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

/* ── Anton: bold condensed display font for the Hero title ── */
const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

/* ── Dancing Script: elegant cursive font for the logo ── */
const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Amine Jhilel — Full-Stack Developer",
  description:
    "Portfolio de Amine Jhilel, développeur Full-Stack spécialisé en React, Next.js et UI/UX design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${jakarta.variable} ${syne.variable} ${jetbrainsMono.variable} ${dancingScript.variable} ${anton.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <DotGridBackground>{children}</DotGridBackground>
        </ThemeProvider>
      </body>
    </html>
  );
}
