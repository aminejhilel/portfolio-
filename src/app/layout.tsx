import type { Metadata } from "next";
import "./globals.css";
import DotGridBackground from "@/components/DotGridBackground";
import { ThemeProvider } from "@/components/ThemeProvider";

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
    <html lang="fr" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Dancing+Script:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Syne:wght@600;700;800&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <DotGridBackground>{children}</DotGridBackground>
        </ThemeProvider>
      </body>
    </html>
  );
}
