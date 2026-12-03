import localFont from "next/font/local";
import "./globals.css";

const cardo = localFont({
  src: [
    { path: "./fonts/Cardo-Regular-latin.woff2", weight: "400" },
    { path: "./fonts/Cardo-Bold-latin.woff2", weight: "700" },
  ],
  variable: "--font-cardo",
  display: "swap",
});

const hind = localFont({
  src: [
    { path: "./fonts/Hind-Regular-latin.woff2", weight: "400" },
    { path: "./fonts/Hind-Medium-latin.woff2", weight: "500" },
    { path: "./fonts/Hind-Semibold-latin.woff2", weight: "600" },
    { path: "./fonts/Hind-Bold-latin.woff2", weight: "700" },
  ],
  variable: "--font-hind",
  display: "swap",
});

export const metadata = {
  title: "Reseapro Journals",
  description: "Reseapro Journals application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cardo.variable} ${hind.variable}`}>
      <body>{children}</body>
    </html>
  );
}
