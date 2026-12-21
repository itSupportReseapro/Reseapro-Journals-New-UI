import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar/desktop";
<<<<<<< HEAD
import MobileNavbar from "@/components/navbar/mobile/MobileNavbar";
import { JournalNavigationProvider } from "@/components/navbar/JournalNavigationContext";
=======
import BackToTopButton from "@/components/back-to-top/BackToTopButton";
>>>>>>> 4faa109e21c0187490c47a46aa36208e4b89a0b2
import "./globals.css";

const hind = localFont({
  src: [
    { path: "./fonts/Hind-Regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Hind-Medium-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Hind-Semibold-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Hind-Bold-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-hind",
});

const cardo = localFont({
  src: [
    { path: "./fonts/Cardo-Regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Cardo-Bold-latin.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-cardo",
});

export const metadata: Metadata = {
  title: "Reseapro Journals",
  description: "Reseapro Journals website.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${hind.variable} ${cardo.variable}`}>
      <body>
<<<<<<< HEAD
        <JournalNavigationProvider>
          <Navbar />
          <MobileNavbar />
          {children}
        </JournalNavigationProvider>
=======
        <Navbar />
        {children}
        <BackToTopButton />
>>>>>>> 4faa109e21c0187490c47a46aa36208e4b89a0b2
      </body>
    </html>
  );
}
