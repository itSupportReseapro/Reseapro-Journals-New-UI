import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import AppShell from "@/components/app-shell/AppShell";
import { isJournalApiConfigured } from "@/lib/journals/public-api";
import "./globals.css";

const hind = localFont({
  src: [
    { path: "./fonts/Hind-Regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Hind-Medium-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Hind-Semibold-latin.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Hind-Bold-latin.woff2", weight: "700", style: "normal" },
  ],
  preload: false,
  variable: "--font-hind",
});

const cardo = localFont({
  src: [
    { path: "./fonts/Cardo-Regular-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Cardo-Bold-latin.woff2", weight: "700", style: "normal" },
  ],
  preload: false,
  variable: "--font-cardo",
});

export const metadata: Metadata = {
  title: "Reseapro Journals",
  description: "Reseapro Journals website.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const supportsJournalFilters = isJournalApiConfigured();

  return (
    <html lang="en" className={`${hind.variable} ${cardo.variable}`}>
      <body>
        <AppShell supportsJournalFilters={supportsJournalFilters}>{children}</AppShell>
      </body>
    </html>
  );
}
