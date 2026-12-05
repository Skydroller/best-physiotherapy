import type { Metadata } from "next";
import { Newsreader, Sora } from "next/font/google";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site } from "@/lib/site";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.shortName} Physiotherapy | Raipur`,
    template: `%s | ${site.shortName}`,
  },
  description:
    "Professional physiotherapy and rehabilitation services in Raipur. Clinic care, home visits, caretaker support, and hospital partnerships.",
  metadataBase: new URL("https://skydroller.github.io/best-physiotherapy"),
  openGraph: {
    title: site.name,
    description:
      "Better Movement. Better Recovery. Better Life. Physiotherapy & rehabilitation in Raipur.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${newsreader.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
