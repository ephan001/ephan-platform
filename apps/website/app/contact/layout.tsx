import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Ephan Technologies | Start Your Project",
  description:
    "Contact Ephan Technologies in Nairobi, Kenya, to discuss website development, web applications, mobile apps, desktop software, custom software, website maintenance, domain advisory and hosting.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact Ephan Technologies | Start Your Project",
    description:
      "Have a technology project, software requirement or support enquiry? Get in touch with Ephan Technologies and let's discuss the right solution.",
    url: "/contact",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Ephan Technologies | Start Your Project",
    description:
      "Discuss your website, application, software development or maintenance requirements with Ephan Technologies in Kenya.",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}