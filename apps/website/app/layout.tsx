import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ephan Technologies | Building a Smarter Digital Future",
    template: "%s | Ephan Technologies",
  },
  description:
    "Ephan Technologies designs and develops digital platforms, software solutions and technology that help businesses innovate, operate and grow.",
  applicationName: "Ephan Technologies",
  keywords: [
    "Ephan Technologies",
    "Software Development",
    "Digital Transformation",
    "Web Development",
    "Mobile Applications",
    "Desktop Applications",
    "Technology Solutions",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}