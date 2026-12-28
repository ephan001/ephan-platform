
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
