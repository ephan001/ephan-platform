
import type { Metadata } from "next";
import InsightsCategoryPage from "@/components/insights-category-page";

export const metadata: Metadata = {
  title: "Company News & Announcements | Ephan Technologies",
  description:
    "Get the latest company news, official announcements, milestones, organisational developments, events and partnership updates from Ephan Technologies in Kenya.",

  alternates: {
    canonical: "/insights/company-news",
  },

  openGraph: {
    title: "Company News & Announcements | Ephan Technologies",
    description:
      "Stay informed about Ephan Technologies through company announcements, milestones, organisational updates, events and partnerships.",
    url: "/insights/company-news",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Company News & Announcements | Ephan Technologies",
    description:
      "Explore official announcements, company milestones, events and organisational developments from Ephan Technologies.",
  },
};

export default function CompanyNewsPage() {
  return (
    <InsightsCategoryPage
      number="01"
      title="Company News"
      description="Stay informed about Ephan Technologies, our developments, milestones, announcements and the people and ideas shaping our journey."
      introduction="This category brings together official company announcements, organisational developments, important milestones and other news from Ephan Technologies."
      topics={[
        "Company announcements",
        "Milestones",
        "Organisation updates",
        "Events",
        "Partnerships",
      ]}
    />
  );
}
