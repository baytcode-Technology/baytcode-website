import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "BaytCode Technologies | Modern Digital Solutions",
  description:
    "BaytCode Technologies Pvt Ltd delivers scalable web, mobile, and IT solutions that help businesses grow faster in the digital world.",
  keywords: [
    "BaytCode",
    "web development",
    "mobile apps",
    "IT consulting",
    "custom software",
    "digital solutions",
  ],
  authors: [{ name: "BaytCode Technologies Pvt Ltd" }],
  openGraph: {
    title: "BaytCode Technologies | Modern Digital Solutions",
    description:
      "Building modern digital solutions for businesses — web, mobile, and IT services.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
