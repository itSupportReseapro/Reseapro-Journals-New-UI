import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Navbar } from "@/components/navbar/desktop";
import "./globals.css";

export const metadata: Metadata = {
  title: "Reseapro Journals",
  description: "Reseapro Journals website.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
