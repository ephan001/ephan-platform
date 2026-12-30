
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Digital Platforms & Technology Products | Ephan Technologies",
  description:
    "Explore the Ephan Technologies portfolio of digital products and platforms, including WattMetric, RBO Digital Platform and TawiHub. Discover our Ephan-owned product and client platform development work.",

  alternates: {
    canonical: "/platforms",
  },

  openGraph: {
    title: "Digital Platforms & Technology Products | Ephan Technologies",
    description:
      "Discover technology products developed by Ephan Technologies and digital platforms built through our client partnerships.",
    url: "/platforms",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Platforms & Technology Products | Ephan Technologies",
    description:
      "Explore WattMetric, RBO Digital Platform, TawiHub and the growing Ephan Technologies digital ecosystem.",
  },
};

const platforms = [
  {
    number: "01",
    name: "WattMetric",
    category: "Ephan Technologies product",
    ownership: "Owned and developed by Ephan Technologies",
    description:
      "WattMetric is part of our own technology product portfolio. It represents our commitment to developing practical digital solutions through thoughtful software engineering.",
    href: "/platforms/wattmetric",
    initial: "W",
    accent: "from-[#397bff] to-[#35d5e8]",
    label: "Our product",
    type: "product",
  },
  {
    number: "02",
    name: "RBO Digital Platform",
    category: "Client project",
    ownership: "Developed for a client",
    description:
      "A digital platform delivered as part of our client software development work, demonstrating our ability to design and build solutions around specific organisational requirements.",
    href: "/platforms/rbo",
    initial: "R",
    accent: "from-[#d5a84b] to-[#f0d18b]",
    label: "Client platform",
    type: "client",
  },
  {
    number: "03",
    name: "TawiHub",
    category: "Client project",
    ownership: "Developed for a client",
    description:
      "A client-facing digital platform within our expanding project portfolio, reflecting our approach to developing purpose-driven technology solutions.",
    href: "/platforms/tawihub",
    initial: "T",
    accent: "from-[#35d5e8] to-[#397bff]",
    label: "Client platform",
    type: "client",
  },
];

const developmentStages = [
  {
    number: "01",
    title: "Product thinking",
    description: "Understand the problem and define the opportunity.",
  },
  {
    number: "02",
    title: "Product development",
    description: "Design and engineer a practical digital solution.",
  },
  {
    number: "03",
    title: "Continuous improvement",
    description: "Refine products as needs and opportunities evolve.",
  },
];

export default function PlatformsPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="dark-gradient relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-40 -top-24 -z-10 h-[480px] w-[480px] rounded-full bg-[#397bff]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#35d5e8]/10 blur-3xl" />

        <div className="container-width relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
            {/* Hero copy */}
            <div className="max-w-2xl">
              <p className="section-label">
                Our technology ecosystem
              </p>

              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
                Building the right product{" "}
                <span className="gold-text">
                  for your vision.
                </span>
              </h1>

              <p className="mt-6 text-base leading-8 text-white/70 md:text-lg">
                Discover technology products developed by Ephan Technologies
                and digital platforms built through our client partnerships.
                Each project reflects our commitment to useful, purposeful
                technology.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link href="#our-platforms" className="gold-button">
                  Explore our platforms
                </Link>

                <Link
                  href="/contact"
                  className="secondary-button border-white/20 text-white hover:bg-white/10"
                >
                  Discuss a project
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
                <div>
                  <p className="text-2xl font-bold text-white md:text-3xl">
                    01
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    Ephan-owned product
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-white md:text-3xl">
                    02
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    Client platforms
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-bold text-white md:text-3xl">
                    ∞
                  </p>
                  <p className="mt-2 text-xs leading-5 text-white/50">
                    Future possibilities
                  </p>
                </div>
              </div>
            </div>

            {/* Product ecosystem visual */}
            <div className="relative mx-auto w-full max-w-[570px]">
              <div className="absolute -inset-6 rounded-full bg-[#397bff]/10 blur-3xl" />

              <div className="relative rounded-2xl border border-white/15 bg-[#0c1b30] p-5 shadow-2xl shadow-black/40 sm:p-7">
                {/* Visual header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8ca0ba]">
                      Ephan ecosystem
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Digital products and platforms
                    </p>
                  </div>

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#397bff]/15 text-sm font-bold text-[#8eb5ff]">
                    E
                  </div>
                </div>

                {/* Main product window */}
                <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#10233c]">
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#35d5e8]" />
                      <span className="text-[10px] font-semibold text-white/70">
                        PRODUCT ECOSYSTEM
                      </span>
                    </div>

                    <span className="text-[9px] text-white/35">
                      Illustrative overview
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[10px] text-white/40">
                          OUR TECHNOLOGY PORTFOLIO
                        </p>
                        <h3 className="mt-1 text-lg font-bold text-white">
                          Products with purpose.
                        </h3>
                      </div>

                      <div className="hidden rounded-lg border border-[#35d5e8]/20 bg-[#35d5e8]/10 px-3 py-2 sm:block">
                        <p className="text-[9px] font-semibold text-[#8ceaf2]">
                          EPHAN TECHNOLOGIES
                        </p>
                      </div>
                    </div>

                    {/* Product cards */}
                    <div className="mt-5 space-y-3">
                      {platforms.map((platform) => (
                        <Link
                          key={platform.number}
                          href={platform.href}
                          className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] p-3 transition duration-300 hover:border-[#397bff]/50 hover:bg-white/[0.07]"
                        >
                          <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${platform.accent} text-lg font-bold text-[#081426] shadow-lg transition duration-300 group-hover:scale-105`}
                          >
                            {platform.initial}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="text-sm font-semibold text-white">
                                {platform.name}
                              </p>
                              {platform.type === "product" && (
                                <span className="rounded-full bg-[#397bff]/15 px-2 py-0.5 text-[8px] font-semibold text-[#9dbdff]">
                                  Ephan product
                                </span>
                              )}
                            </div>

                            <p className="mt-1 text-[10px] text-white/40">
                              {platform.category}
                            </p>
                          </div>

                          <span className="text-sm text-white/40 transition group-hover:translate-x-1 group-hover:text-[#8eb5ff]">
                            →
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-[9px] text-white/40">
                        Independent projects. Shared commitment to quality.
                      </span>
                      <span className="text-[9px] font-semibold text-[#8eb5ff]">
                        EP / 01–03
                      </span>
                    </div>
                  </div>
                </div>

                {/* Ecosystem connection */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[
                    { title: "Concept", subtitle: "Ideas" },
                    { title: "Engineering", subtitle: "Solutions" },
                    { title: "Evolution", subtitle: "Growth" },
                  ].map((item, index) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-white/[0.035] p-3 text-center"
                    >
                      <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-lg bg-[#397bff]/15 text-[10px] font-bold text-[#8eb5ff]">
                        0{index + 1}
                      </div>
                      <p className="mt-2 text-[10px] font-semibold text-white/80">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[9px] text-white/40">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-center text-[9px] text-white/35">
                  Illustrative portfolio representation. Visit each platform
                  for its individual information.
                </p>
              </div>

              {/* Floating visual detail */}
              <div className="absolute -right-3 -top-4 hidden rounded-xl border border-white/15 bg-[#173352] p-3 shadow-xl sm:block md:-right-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#35d5e8]" />
                  <span className="text-[10px] font-semibold text-white/80">
                    Product ecosystem
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform showcase */}
      <section id="our-platforms" className="bg-white py-20 md:py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">
              Our platforms and products
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
              Different visions. Purpose-built technology.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              Our portfolio brings together products we own and develop
              alongside platforms created for clients. We clearly identify
              the ownership and role of each project.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.number}
                className="surface-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1"
              >
                <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-[#081426] p-8">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#397bff]/20 blur-3xl transition duration-500 group-hover:scale-125" />

                  <div className="absolute left-6 top-6 text-xs font-semibold tracking-widest text-white/45">
                    EP / {platform.number}
                  </div>

                  <div
                    className={`relative flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br ${platform.accent} text-5xl font-bold text-[#081426] shadow-2xl transition duration-300 group-hover:scale-105`}
                  >
                    {platform.initial}
                  </div>

                  <div className="absolute bottom-6 right-6 text-xs text-white/45">
                    {platform.label}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#397bff]">
                    {platform.category}
                  </p>

                  <h3 className="mt-4 text-2xl font-bold text-[#081426]">
                    {platform.name}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#687386]">
                    {platform.description}
                  </p>

                  <div className="mt-7 border-t border-[#e5eaf1] pt-5">
                    <p className="text-xs text-[#929cac]">
                      {platform.ownership}
                    </p>

                    <Link
                      href={platform.href}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] transition hover:gap-3 hover:text-[#081426]"
                    >
                      Explore platform
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ownership distinction */}
      <section className="bg-[#f5f8fc] py-20 md:py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">Our role in every project</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
              Clear ownership. Thoughtful development.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              We believe in being transparent about the products we own
              and the platforms we develop for clients. Both are important
              parts of our technology journey.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="group rounded-2xl border border-[#e3eaf3] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#397bff]/40 md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf1ff] text-xl font-bold text-[#397bff]">
                E
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#081426]">
                Our own products
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#687386]">
                Products developed and managed within the Ephan Technologies
                ecosystem. These represent our own product development
                initiatives and long-term technology ambitions.
              </p>
            </div>

            <div className="group rounded-2xl border border-[#e3eaf3] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d5a84b]/50 md:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff5df] text-xl font-bold text-[#a77c2f]">
                P
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#081426]">
                Client platforms
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#687386]">
                Platforms and software solutions developed through client
                engagements. Their ownership and usage arrangements are
                governed by the applicable project agreements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Development approach */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-width">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="section-label">
                Beyond our current portfolio
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#081426] md:text-4xl">
                The next idea could become our next digital solution.
              </h2>

              <p className="mt-5 leading-8 text-[#687386]">
                Our ecosystem will continue to evolve as we develop new
                products, collaborate with clients and explore opportunities
                to solve practical challenges through technology.
              </p>

              <Link
                href="/services"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] transition hover:gap-3 hover:text-[#081426]"
              >
                Explore our development services
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl bg-[#397bff]/5 blur-2xl" />

              <div className="relative rounded-2xl border border-[#e3eaf3] bg-[#f5f8fc] p-6 md:p-8">
                <div className="flex items-center justify-between border-b border-[#dfe6ef] pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-[#397bff]">
                      Product lifecycle
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-[#081426]">
                      From idea to evolution
                    </h3>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102b50] text-sm font-bold text-white">
                    EP
                  </div>
                </div>

                <div className="mt-6 space-y-5">
                  {developmentStages.map((stage, index) => (
                    <div
                      key={stage.number}
                      className="group flex gap-4"
                    >
                      <div className="relative flex flex-col items-center">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#397bff]/20 bg-white text-xs font-bold text-[#397bff] transition group-hover:bg-[#102b50] group-hover:text-white">
                          {stage.number}
                        </div>

                        {index !== developmentStages.length - 1 && (
                          <div className="mt-2 h-full min-h-6 w-px bg-[#d5dfeb]" />
                        )}
                      </div>

                      <div className="pb-3">
                        <h4 className="text-sm font-bold text-[#102b50]">
                          {stage.title}
                        </h4>
                        <p className="mt-1 text-xs leading-6 text-[#687386]">
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl bg-[#102b50] p-4 text-white">
                  <p className="text-xs font-semibold">
                    Every product begins with a purpose.
                  </p>
                  <p className="mt-1 text-[10px] text-white/50">
                    Thoughtful engineering. Practical outcomes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="dark-gradient py-16 text-white md:py-20">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label">Have a platform idea?</p>

            <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
              Let&apos;s turn your vision into a digital solution.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
              From the first idea to a working product, let&apos;s explore
              what thoughtful technology can achieve.
            </p>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Start a project
          </Link>
        </div>
      </section>
    </main>
  );
}