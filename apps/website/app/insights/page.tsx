
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Technology Insights, News & Resources | Ephan Technologies",
  description:
    "Explore Ephan Technologies insights, company news, product updates, software development perspectives, technology trends and practical digital guides for individuals, businesses and organisations.",

  alternates: {
    canonical: "/insights",
  },

  openGraph: {
    title: "Technology Insights, News & Resources | Ephan Technologies",
    description:
      "Discover company announcements, product developments, technology perspectives and practical resources from Ephan Technologies.",
    url: "/insights",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Technology Insights, News & Resources | Ephan Technologies",
    description:
      "Explore technology knowledge, software development insights, company updates and practical digital resources.",
  },
};

const categories = [
  {
    number: "01",
    title: "Company News",
    href: "/insights/company-news",
    description:
      "Announcements, milestones, company developments and important updates from Ephan Technologies.",
    topics: ["Company announcements", "Milestones", "Events and activities"],
    icon: "01",
  },
  {
    number: "02",
    title: "Product Updates",
    href: "/insights/product-updates",
    description:
      "Discover new features, improvements and development updates across our technology products and platforms.",
    topics: ["Product releases", "New features", "Platform improvements"],
    icon: "02",
  },
  {
    number: "03",
    title: "Technology Insights",
    href: "/insights/technology-insights",
    description:
      "Explore perspectives on software development, emerging technologies and the evolving digital landscape.",
    topics: ["Software development", "Digital innovation", "Technology trends"],
    icon: "03",
  },
  {
    number: "04",
    title: "Guides & Resources",
    href: "/insights/guides-resources",
    description:
      "Practical information and educational resources for individuals, professionals, businesses and organisations.",
    topics: ["Technology guides", "Digital resources", "Helpful articles"],
    icon: "04",
  },
];

const editorialTopics = [
  {
    number: "01",
    title: "Building digital products",
    description: "From an initial idea to a working digital solution.",
    category: "DEVELOPMENT",
  },
  {
    number: "02",
    title: "Understanding technology",
    description: "Making digital concepts easier to understand.",
    category: "EDUCATION",
  },
  {
    number: "03",
    title: "Product development",
    description: "Exploring the thinking behind useful technology.",
    category: "INNOVATION",
  },
];

export default function InsightsPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="dark-gradient relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[#397bff]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-[#35d5e8]/10 blur-3xl" />

        <div className="container-width">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-9 bg-[#D5A84B]" />
                <p className="section-label">Insights &amp; updates</p>
              </div>

              <h1 className="mt-7 max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Ideas that inform.
                <span className="gold-text block">
                  Knowledge that inspires.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/65 md:text-lg">
                Explore company news, product developments, technology
                perspectives and practical resources from Ephan Technologies.
                Knowledge should make technology more accessible and useful.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="#explore-insights" className="gold-button">
                  Explore insights
                </Link>

                <Link href="/platforms" className="outline-button">
                  Discover our platforms
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-7">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Discover
                  </p>
                  <p className="mt-2 text-sm font-medium">Company news</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Explore
                  </p>
                  <p className="mt-2 text-sm font-medium">Technology</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    Learn
                  </p>
                  <p className="mt-2 text-sm font-medium">Practical guides</p>
                </div>
              </div>
            </div>

            {/* Editorial workspace illustration */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-8 rounded-full bg-[#397bff]/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0d1d34] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f28b82]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#fbbc04]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#81c995]" />
                  </div>

                  <span className="text-[10px] font-medium tracking-[0.2em] text-white/40">
                    EPHAN / JOURNAL
                  </span>

                  <span className="text-xs text-white/40">•••</span>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-lg font-bold tracking-tight">
                        The Technology Journal<span className="text-[#D5A84B]">.</span>
                      </p>
                      <p className="mt-1 text-[10px] tracking-widest text-white/40">
                        IDEAS · KNOWLEDGE · INNOVATION
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm font-bold">
                      E.
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-[#D5A84B]/30 bg-[#D5A84B]/10 px-3 py-1.5 text-[9px] font-semibold tracking-widest text-[#e8c77f]">
                        EDITORIAL PREVIEW
                      </span>
                      <span className="text-[10px] text-white/35">
                        FEATURED TOPIC
                      </span>
                    </div>

                    <div className="relative mt-5 flex min-h-48 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#183b69] via-[#102b50] to-[#081426] p-6">
                      <div className="absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#35d5e8]/20" />
                      <div className="absolute -right-2 -top-6 h-36 w-36 rounded-full border border-[#397bff]/30" />
                      <div className="absolute -left-12 -bottom-24 h-48 w-48 rounded-full bg-[#397bff]/20 blur-2xl" />

                      <div className="relative z-10 w-full">
                        <div className="flex items-center gap-2 text-[10px] font-semibold tracking-widest text-[#35d5e8]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#35d5e8]" />
                          DIGITAL DEVELOPMENT
                        </div>

                        <h3 className="mt-5 max-w-sm text-2xl font-bold leading-tight sm:text-3xl">
                          Turning ideas into meaningful digital products.
                        </h3>

                        <p className="mt-4 text-xs text-white/50">
                          Exploring the journey from concept to solution.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D5A84B]">
                        A space for ideas
                      </p>
                      <p className="mt-2 text-sm leading-6 text-white/60">
                        Thoughtful perspectives on technology, software
                        development and the digital experiences shaping
                        everyday life.
                      </p>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-xs font-semibold text-white/75">
                        Explore topics
                      </p>
                      <span className="text-[10px] text-white/35">
                        03 COLLECTIONS
                      </span>
                    </div>

                    <div className="space-y-3">
                      {editorialTopics.map((topic) => (
                        <div
                          key={topic.number}
                          className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#397bff]/15 text-xs font-bold text-[#78a5ff]">
                            {topic.number}
                          </span>

                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-white/85">
                              {topic.title}
                            </p>
                            <p className="mt-1 text-[10px] leading-5 text-white/40">
                              {topic.description}
                            </p>
                          </div>

                          <span className="hidden text-[8px] font-semibold tracking-widest text-[#35d5e8]/70 sm:block">
                            {topic.category}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 bg-white/[0.025] px-6 py-4">
                  <p className="text-center text-[10px] tracking-widest text-white/35">
                    EPHAN TECHNOLOGIES · KNOWLEDGE AND INNOVATION
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-white/15 bg-[#132a49] p-4 shadow-xl sm:block md:-left-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D5A84B]/15 text-sm text-[#D5A84B]">
                    ✦
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Knowledge matters
                    </p>
                    <p className="mt-1 text-[10px] text-white/45">
                      Ideas worth exploring
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction and clickable categories */}
      <section id="explore-insights" className="bg-white py-20 md:py-28">
        <div className="container-width">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div className="max-w-2xl">
              <p className="section-label">Explore our content</p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#081426] md:text-5xl">
                Staying informed in a world shaped by technology.
              </h2>
            </div>

            <p className="leading-8 text-[#687386]">
              Technology continues to create new opportunities and
              possibilities. Through our Insights section, we aim to share
              useful knowledge, communicate our progress and make technology
              easier to understand.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {categories.map((category) => (
              <Link
                key={category.number}
                href={category.href}
                aria-label={`Explore ${category.title}`}
                className="surface-card group relative block overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-[#397bff]/50 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#397bff] focus-visible:ring-offset-4 sm:p-9"
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#397bff]/[0.04] transition duration-500 group-hover:scale-150" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold tracking-widest text-[#D5A84B]">
                      {category.number}
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e5eaf1] bg-[#f5f8fc] text-xs font-bold text-[#397bff] transition duration-300 group-hover:border-[#397bff] group-hover:bg-[#397bff] group-hover:text-white">
                      {category.icon}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-[#081426] transition-colors group-hover:text-[#245fd1]">
                    {category.title}
                  </h3>

                  <p className="mt-4 leading-7 text-[#687386]">
                    {category.description}
                  </p>

                  <div className="mt-7 border-t border-[#e8edf3] pt-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#929cac]">
                      What to expect
                    </p>

                    <ul className="mt-5 space-y-3">
                      {category.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-3 text-sm text-[#526075]"
                        >
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#397bff]" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#e8edf3] pt-5">
                    <span className="text-sm font-bold text-[#245fd1]">
                      Explore category
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-xl text-[#245fd1] transition-transform duration-300 group-hover:translate-x-2"
                    >
                      →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial philosophy */}
      <section className="bg-[#f5f8fc] py-20 md:py-28">
        <div className="container-width">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <p className="section-label">Our publishing approach</p>

              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-[#081426] md:text-4xl">
                Making technology knowledge useful and accessible.
              </h2>

              <p className="mt-6 leading-8 text-[#687386]">
                We believe technology knowledge should go beyond complex
                terminology. It should help people understand possibilities,
                make informed decisions and discover practical solutions.
              </p>

              <p className="mt-5 leading-8 text-[#687386]">
                Our editorial approach will focus on clarity, relevance,
                responsible innovation and information that serves real
                people and organisations.
              </p>
            </div>

            <div className="rounded-3xl border border-[#e3eaf3] bg-white p-7 shadow-sm sm:p-10">
              <div className="flex items-center justify-between border-b border-[#e8edf3] pb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#397bff]">
                    Our principles
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-[#081426]">
                    What guides our content
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#102b50] text-lg font-bold text-white">
                  E.
                </div>
              </div>

              <div className="mt-3 divide-y divide-[#e8edf3]">
                {[
                  {
                    number: "01",
                    title: "Clarity",
                    description:
                      "Communicating ideas in a way people can understand.",
                  },
                  {
                    number: "02",
                    title: "Relevance",
                    description:
                      "Focusing on useful knowledge and meaningful developments.",
                  },
                  {
                    number: "03",
                    title: "Responsibility",
                    description:
                      "Promoting ethical, informed and thoughtful use of technology.",
                  },
                  {
                    number: "04",
                    title: "Practical value",
                    description:
                      "Connecting technology knowledge to real-world needs.",
                  },
                ].map((principle) => (
                  <div key={principle.number} className="flex gap-5 py-5">
                    <span className="pt-1 text-xs font-bold text-[#D5A84B]">
                      {principle.number}
                    </span>

                    <div>
                      <h4 className="font-bold text-[#081426]">
                        {principle.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-[#687386]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publishing notice */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-width">
          <div className="dark-gradient relative isolate overflow-hidden rounded-3xl p-8 text-white md:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 -z-10 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -right-8 -top-8 -z-10 h-48 w-48 rounded-full border border-[#35d5e8]/15" />

            <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="max-w-2xl">
                <p className="section-label">Our publishing journey</p>

                <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
                  A growing collection of ideas and resources.
                </h2>

                <p className="mt-6 leading-8 text-white/65">
                  We are building this space to share meaningful updates,
                  useful technology knowledge and resources. New articles
                  and announcements will be published as our company,
                  products and initiatives continue to develop.
                </p>

                <div className="mt-8 flex items-center gap-3 text-sm text-white/55">
                  <span className="h-2 w-2 rounded-full bg-[#D5A84B]" />
                  More knowledge and updates to come.
                </div>
              </div>

              <div className="flex h-32 w-32 items-center justify-center rounded-3xl border border-white/15 bg-white/[0.05] text-5xl font-bold text-white shadow-2xl">
                E<span className="text-[#D5A84B]">.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="dark-gradient py-20 text-white md:py-24">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="section-label">Explore Ephan Technologies</p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-4xl">
                Building the right product for your vision.
              </h2>

              <p className="mt-5 leading-8 text-white/65">
                Discover our digital platforms and the technology
                solutions we develop for individuals, businesses and
                organisations.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-4">
              <Link href="/platforms" className="gold-button">
                Explore platforms
              </Link>

              <Link href="/contact" className="outline-button">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
