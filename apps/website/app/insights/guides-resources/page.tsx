
import type { Metadata } from "next";
import InsightsCategoryPage from "@/components/insights-category-page";

export const metadata: Metadata = {
  title: "Technology Guides, Tutorials & Resources | Ephan Technologies",
  description:
    "Explore practical technology guides, how-to tutorials, educational resources, digital skills and helpful explanations from Ephan Technologies for individuals, professionals, businesses and organisations.",

  alternates: {
    canonical: "/insights/guides-resources",
  },

  openGraph: {
    title: "Technology Guides, Tutorials & Resources | Ephan Technologies",
    description:
      "Access practical technology tutorials, educational materials, digital skills resources and helpful guides designed to make technology easier to understand and use.",
    url: "/insights/guides-resources",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Technology Guides, Tutorials & Resources | Ephan Technologies",
    description:
      "Discover practical how-to guides, technology tutorials, digital skills resources and educational content from Ephan Technologies.",
  },
};

export default function GuidesResourcesPage() {
  return (
    <InsightsCategoryPage
      number="04"
      title="Guides & Resources"
      description="Access educational content, practical guides and helpful resources designed to make technology easier to understand and use."
      introduction="This category provides educational materials, how-to guides, useful explanations and practical resources for individuals, professionals, businesses and organisations."
      topics={[
        "How-to guides",
        "Educational resources",
        "Practical tutorials",
        "Digital skills",
        "Technology basics",
      ]}
    />
  );
}
