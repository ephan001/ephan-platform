
import type { Metadata } from "next";
import InsightsCategoryPage from "@/components/insights-category-page";

export const metadata: Metadata = {
  title: "Technology Insights & Software Development | Ephan Technologies",
  description:
    "Explore software development, digital transformation, emerging technologies, cybersecurity and technology trends. Discover practical technology perspectives from Ephan Technologies in Kenya.",

  alternates: {
    canonical: "/insights/technology-insights",
  },

  openGraph: {
    title: "Technology Insights & Software Development | Ephan Technologies",
    description:
      "Explore technology concepts, software engineering, cybersecurity, digital transformation and emerging developments shaping the digital landscape.",
    url: "/insights/technology-insights",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Technology Insights & Software Development | Ephan Technologies",
    description:
      "Discover practical perspectives on software development, cybersecurity, digital transformation and emerging technology trends.",
  },
};

export default function TechnologyInsightsPage() {
  return (
    <InsightsCategoryPage
      number="03"
      title="Technology Insights"
      description="Explore technology concepts, industry developments and practical perspectives on how digital solutions can address real-world challenges."
      introduction="This category explores technology topics, emerging developments, software engineering, digital transformation and practical ideas that help individuals and organisations understand the changing technology landscape."
      topics={[
        "Software development",
        "Digital transformation",
        "Emerging technology",
        "Cybersecurity",
        "Technology trends",
      ]}
    />
  );
}
