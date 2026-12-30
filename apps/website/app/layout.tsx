
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";
import WhatsAppButton from "../components/whatsapp-button";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ephantechnologies.co.ke"),

  title: {
    default:
      "Website, App & Software Development in Kenya | Ephan Technologies",
    template: "%s | Ephan Technologies",
  },

  description:
    "Ephan Technologies develops websites, web and mobile applications, desktop software and custom digital solutions. We also provide website maintenance and support, domain advisory and web hosting for individuals, businesses, schools, churches, institutions and organisations across Kenya.",

  applicationName: "Ephan Technologies",
  creator: "Ephan Technologies",
  publisher: "Ephan Technologies",

  keywords: [
    "Ephan Technologies",
    "Website Development Kenya",
    "Website Development Company Kenya",
    "Software Development Kenya",
    "Software Development Company Kenya",
    "Web Development Nairobi",
    "Web Application Development Kenya",
    "Mobile App Development Kenya",
    "Android App Development",
    "iOS App Development",
    "Custom Software Development",
    "Desktop Application Development",
    "Business Website Development",
    "School Website Development",
    "Church Website Development",
    "Website Maintenance Kenya",
    "Website Maintenance Services",
    "Website Support Services Kenya",
    "Domain Advisory Kenya",
    "Domain Registration Advisory",
    "Domain Name Services Kenya",
    "Web Hosting Kenya",
    "Website Hosting Services",
    "Digital Platforms",
    "Technology Solutions Kenya",
  ],

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title:
      "Ephan Technologies | Website, App & Software Development in Kenya",
    description:
      "Building the right product for your vision. We develop websites, applications, custom software and digital platforms, with website maintenance, domain advisory and hosting services.",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Ephan Technologies | Website, App & Software Development in Kenya",
    description:
      "We build websites, mobile applications, web platforms and custom software. We also provide maintenance, domain advisory and hosting services.",
  },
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
        <WhatsAppButton />
      </body>
    </html>
  );
}
