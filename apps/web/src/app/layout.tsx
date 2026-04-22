import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "../index.css";
import { Footer } from "@/components/layout/Footer";
import { NavBar } from "@/components/layout/NavBar";
import Providers from "@/components/providers";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CVT Learn",
    template: "%s | CVT Learn",
  },
  description:
    "Four AI implementation cohorts that help businesses replace disconnected tools with working systems.",
  openGraph: {
    title: "CVT Learn",
    description:
      "Find the biggest system gap in your business and build the right AI system first.",
    siteName: "CVT Learn",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} bg-background text-foreground`}>
        <Providers>
          <div className="flex min-h-screen flex-col">
            <NavBar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
