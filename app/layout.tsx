import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SeasonProvider } from "@/context/SeasonContext";
import SeasonalBackdropArt from "@/components/SeasonalBackdropArt";
import SeasonalParticles from "@/components/SeasonalParticles";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zeghdar Majd | Web Developer & AI Engineer",
  description:
    "Seasonal interactive portfolio of Zeghdar Majd Takai Eddine — Web Development, AI/ML Engineering, Experience, and Certificates.",
  icons: {
    icon: [{ url: "/favicons/fall.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-season="winter"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="seasonal-backdrop relative isolate flex min-h-dvh flex-col md:h-dvh md:overflow-hidden">
        <SeasonProvider>
          <SeasonalBackdropArt />
          <SeasonalParticles />
          <Navbar />
          <main
            className="relative flex flex-1 flex-col overflow-y-auto"
            style={{ zIndex: 20 }}
          >
            {children}
          </main>
        </SeasonProvider>
      </body>
    </html>
  );
}
