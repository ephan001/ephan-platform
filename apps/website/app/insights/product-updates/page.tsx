
import type { Metadata } from "next";
import InsightsCategoryPage from "@/components/insights-category-page";

export const metadata: Metadata = {
  title: "Product Updates & Release Notes | Ephan Technologies",
  description:
    "Discover Ephan Technologies product releases, new features, software improvements, release notes and announcements about our digital products and platforms.",

  alternates: {
    canonical: "/insights/product-updates",
  },

  openGraph: {
    title: "Product Updates & Release Notes | Ephan Technologies",
    description:
      "Follow product development at Ephan Technologies through release announcements, new features, improvements and important product updates.",
    url: "/insights/product-updates",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Product Updates & Release Notes | Ephan Technologies",
    description:
      "Explore product releases, new features, software improvements and release announcements from Ephan Technologies.",
  },
};

export default function ProductUpdatesPage() {
  return (
    <InsightsCategoryPage
      number="02"
      title="Product Updates"
      description="Follow the development of Ephan products, discover new releases and learn about improvements, features and product-related announcements."
      introduction="This category focuses on products developed within the Ephan Technologies ecosystem, including release announcements, new features, improvements and important product developments."
      topics={[
        "Product releases",
        "New features",
        "Improvements",
        "Release notes",
        "Product announcements",
      ]}
    />
  );
}
