import type { Metadata } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CyberBackground } from "@/components/shared/cyber-background";
import { CommandPalette } from "@/components/shared/command-palette";
import { BackToTop } from "@/components/shared/back-to-top";
import { Toaster } from "@/components/shared/toaster";
import { ToastProvider } from "@/hooks/use-toast";

const displayFont = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const sansFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://osinthub.example.com"),
  title: {
    default: "OSINTHub — Cybersecurity & OSINT Tool Directory",
    template: "%s | OSINTHub",
  },
  description:
    "A curated directory of OSINT, reconnaissance, malware analysis, and penetration-testing tools for security researchers, red teams, and blue teams.",
  keywords: [
    "OSINT tools", "cybersecurity directory", "penetration testing tools",
    "threat intelligence", "recon tools", "bug bounty tools",
  ],
  openGraph: {
    title: "OSINTHub — Cybersecurity & OSINT Tool Directory",
    description:
      "Discover and compare the tools security professionals use every day: OSINT, recon, malware analysis, threat intel, and more.",
    type: "website",
    siteName: "OSINTHub",
  },
  twitter: {
    card: "summary_large_image",
    title: "OSINTHub — Cybersecurity & OSINT Tool Directory",
    description: "A curated directory of OSINT and cybersecurity tools.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}>
      <body className="min-h-screen bg-background font-sans text-white antialiased">
        <ToastProvider>
          <CyberBackground />
          <Navbar />
          <CommandPalette />
          <main>{children}</main>
          <Footer />
          <BackToTop />
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  );
}
