
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software Development Portfolio & Projects in Kenya",
  description:
    "Explore the Ephan Technologies portfolio, featuring WattMetric, RBO Digital Platform and TawiHub. Discover our work in website development, web applications, mobile apps, desktop software and custom digital solutions.",

  alternates: {
    canonical: "/portfolio",
  },

  openGraph: {
    title: "Software Development Portfolio | Ephan Technologies",
    description:
      "Explore selected Ephan Technologies products and client projects, showcasing our approach to software engineering and practical digital solutions.",
    url: "/portfolio",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Software Development Portfolio | Ephan Technologies",
    description:
      "Discover WattMetric, RBO Digital Platform, TawiHub and our software development capabilities.",
  },
};

const projects = [
  {
    number: "01",
    name: "WattMetric",
    category: "Ephan-owned product",
    status: "Ephan Technologies product",
    description:
      "An independently developed technology product within the Ephan Technologies ecosystem, reflecting our commitment to building practical and purposeful digital solutions.",
    href: "/platforms/wattmetric",
    initial: "W",
    accent: "from-[#397bff] to-[#35d5e8]",
  },
  {
    number: "02",
    name: "RBO Digital Platform",
    category: "Client project",
    status: "Developed for a client",
    description:
      "A digital platform developed through our software engineering work, demonstrating our approach to building solutions around specific organisational requirements.",
    href: "/platforms/rbo",
    initial: "R",
    accent: "from-[#d5a84b] to-[#f0d18b]",
  },
  {
    number: "03",
    name: "TawiHub",
    category: "Client project",
    status: "Developed for a client",
    description:
      "A client-facing digital platform forming part of our expanding portfolio of technology projects and purpose-driven software solutions.",
    href: "/platforms/tawihub",
    initial: "T",
    accent: "from-[#35d5e8] to-[#397bff]",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Websites",
    description:
      "Professional websites designed to establish an online presence, communicate information and support organisational goals.",
  },
  {
    number: "02",
    title: "Web applications",
    description:
      "Interactive browser-based applications, management systems, portals and other specialised digital platforms.",
  },
  {
    number: "03",
    title: "Mobile applications",
    description:
      "Mobile software designed to support individuals, businesses, institutions and communities.",
  },
  {
    number: "04",
    title: "Desktop applications",
    description:
      "Purpose-built desktop software for workflows, specialised tasks and operational requirements.",
  },
  {
    number: "05",
    title: "Custom software",
    description:
      "Tailored software solutions, integrations and automation designed around specific problems.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="overflow-hidden">
      {/* Portfolio hero */}
      <section className="dark-gradient relative isolate overflow-hidden py-20 text-white md:py-28">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#397bff]/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#35d5e8]/10 blur-3xl" />

        <div className="container-width grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="section-label">Our portfolio</p>

            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Building the right product{" "}
              <span className="gold-text">for your vision.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              Explore selected technology products and client projects
              that reflect how Ephan Technologies approaches software
              development, digital innovation and practical
              problem-solving.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="#selected-work" className="gold-button">
                Explore selected work
              </Link>

              <Link href="/contact" className="outline-button">
                Discuss your project
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
              <div>
                <p className="text-2xl font-bold">01</p>
                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Ephan-owned product
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">02</p>
                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Client platforms
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold">05</p>
                <p className="mt-2 text-xs leading-5 text-white/55 sm:text-sm">
                  Development capabilities
                </p>
              </div>
            </div>
          </div>

          {/* Illustrative project workspace */}
          <div className="relative mx-auto w-full max-w-2xl">
            <div className="absolute -inset-5 rounded-[2rem] bg-[#397bff]/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1b31] shadow-2xl">
              {/* Browser toolbar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#10233e] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                </div>

                <div className="mx-4 flex min-w-0 flex-1 justify-center">
                  <div className="w-full max-w-xs truncate rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-center text-[10px] text-white/40">
                    ephan / project-showcase
                  </div>
                </div>

                <span className="text-[10px] text-white/40">PREVIEW</span>
              </div>

              <div className="grid gap-0 md:grid-cols-[125px_1fr]">
                {/* Workspace sidebar */}
                <div className="hidden border-r border-white/10 bg-[#091629] p-4 md:block">
                  <p className="text-[9px] font-bold tracking-[0.2em] text-white/40">
                    WORKSPACE
                  </p>

                  <div className="mt-6 space-y-4">
                    {[
                      ["01", "Projects"],
                      ["02", "Interfaces"],
                      ["03", "Features"],
                      ["04", "Delivery"],
                    ].map(([number, label]) => (
                      <div key={number} className="flex items-center gap-2">
                        <span className="text-[9px] text-[#35d5e8]">
                          {number}
                        </span>
                        <span className="text-[10px] text-white/60">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 rounded-lg border border-white/10 bg-white/[0.03] p-3">
                    <div className="h-1.5 w-10 rounded-full bg-[#397bff]" />
                    <p className="mt-3 text-[9px] text-white/50">
                      Development
                    </p>
                    <p className="mt-1 text-[10px] font-semibold text-white">
                      Project workspace
                    </p>
                  </div>
                </div>

                {/* Main project preview */}
                <div className="min-w-0 p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[9px] tracking-[0.18em] text-[#35d5e8]">
                        DIGITAL PRODUCT DEVELOPMENT
                      </p>
                      <h2 className="mt-2 text-lg font-bold sm:text-xl">
                        Ideas into products.
                      </h2>
                    </div>

                    <div className="rounded-lg border border-[#35d5e8]/20 bg-[#35d5e8]/10 px-2.5 py-1.5 text-[9px] text-[#35d5e8]">
                      SHOWCASE
                    </div>
                  </div>

                  <div className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#f5f8fc] p-4 text-[#081426] sm:p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#102b50] text-xs font-bold text-white">
                          E
                        </div>
                        <span className="text-[10px] font-bold">
                          Digital experience
                        </span>
                      </div>

                      <div className="flex gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#397bff]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d5a84b]" />
                        <span className="h-1.5 w-1.5 rounded-full bg-[#35d5e8]" />
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                      <div>
                        <p className="text-[8px] font-bold tracking-[0.15em] text-[#397bff]">
                          PRODUCT INTERFACE
                        </p>
                        <div className="mt-3 h-3 w-4/5 rounded bg-[#102b50]" />
                        <div className="mt-2 h-2 w-full rounded bg-[#dce4ef]" />
                        <div className="mt-1.5 h-2 w-3/4 rounded bg-[#dce4ef]" />

                        <div className="mt-5 flex gap-2">
                          <div className="rounded-md bg-[#245fd1] px-3 py-2 text-[8px] font-semibold text-white">
                            Explore
                          </div>
                          <div className="rounded-md border border-[#dce4ef] px-3 py-2 text-[8px] font-semibold text-[#526176]">
                            Learn more
                          </div>
                        </div>
                      </div>

                      <div className="relative min-h-28 overflow-hidden rounded-xl bg-gradient-to-br from-[#102b50] to-[#245fd1] p-3">
                        <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full border border-white/20" />
                        <div className="absolute -right-2 top-3 h-16 w-16 rounded-full border border-white/20" />

                        <div className="relative flex h-full flex-col justify-between">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-sm text-white">
                            ◇
                          </div>
                          <div>
                            <div className="h-1.5 w-14 rounded-full bg-white/70" />
                            <div className="mt-2 h-1.5 w-9 rounded-full bg-white/30" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {["Experience", "Functionality", "Reliability"].map(
                        (item, index) => (
                          <div
                            key={item}
                            className="rounded-lg border border-[#e2e8f0] bg-white p-2"
                          >
                            <div
                              className={`h-1.5 w-5 rounded-full ${
                                index === 0
                                  ? "bg-[#397bff]"
                                  : index === 1
                                    ? "bg-[#35d5e8]"
                                    : "bg-[#d5a84b]"
                              }`}
                            />
                            <p className="mt-2 text-[8px] font-semibold text-[#526176]">
                              {item}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-2">
                    {[
                      ["01", "Understand"],
                      ["02", "Develop"],
                      ["03", "Deliver"],
                    ].map(([number, label]) => (
                      <div
                        key={number}
                        className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5"
                      >
                        <p className="text-[9px] text-[#35d5e8]">{number}</p>
                        <p className="mt-1 text-[10px] font-semibold text-white/80">
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 px-4 py-3 sm:px-5">
                <p className="text-[9px] text-white/40">
                  Illustrative development workspace
                </p>
                <p className="text-[9px] text-[#35d5e8]">
                  EPHAN TECHNOLOGIES
                </p>
              </div>
            </div>

            {/* Floating development card */}
            <div className="absolute -bottom-7 -left-3 hidden w-48 rounded-xl border border-white/15 bg-[#10233e] p-4 shadow-2xl sm:block md:-left-8">
              <p className="text-[9px] tracking-widest text-white/40">
                ENGINEERING APPROACH
              </p>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#397bff]/20 text-sm text-[#35d5e8]">
                  ↗
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Purposeful solutions
                  </p>
                  <p className="mt-1 text-[9px] text-white/45">
                    Built around real needs
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected projects */}
      <section id="selected-work" className="bg-white py-20 md:py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">Selected work</p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
              Products and platforms.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              Our portfolio brings together products developed under
              the Ephan Technologies brand and platforms created for
              clients. We present each project according to our actual
              involvement and ownership.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="surface-card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1"
              >
                <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-[#081426]">
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#397bff]/20 blur-3xl transition duration-500 group-hover:scale-125" />

                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:30px_30px]" />
                  </div>

                  <span className="absolute left-6 top-6 text-xs font-semibold tracking-widest text-white/45">
                    PROJECT / {project.number}
                  </span>

                  <div
                    className={`relative flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br ${project.accent} text-5xl font-bold text-[#081426] shadow-2xl transition duration-300 group-hover:scale-105`}
                  >
                    {project.initial}
                  </div>

                  <span className="absolute bottom-5 right-5 text-[9px] tracking-widest text-white/35">
                    PROJECT PREVIEW
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#397bff]">
                    {project.category}
                  </p>

                  <h3 className="mt-4 text-xl font-bold text-[#081426]">
                    {project.name}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[#687386]">
                    {project.description}
                  </p>

                  <div className="mt-7 border-t border-[#e5eaf1] pt-5">
                    <p className="text-xs text-[#929cac]">
                      {project.status}
                    </p>

                    <Link
                      href={project.href}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] transition hover:gap-3 hover:text-[#081426]"
                    >
                      Explore project
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#929cac]">
            Project artwork above is illustrative. Official project
            identities and visual assets will be presented as they
            become available.
          </p>
        </div>
      </section>

      {/* Development capabilities */}
      <section className="bg-[#f5f8fc] py-20 md:py-28">
        <div className="container-width">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="section-label">What we develop</p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
                Different technologies. One engineering approach.
              </h2>
            </div>

            <p className="leading-8 text-[#687386]">
              Beyond our featured projects, we work across several
              areas of software and digital product development.
              Each solution is shaped around its intended users,
              requirements and purpose.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div
                key={capability.number}
                className="rounded-2xl border border-[#e3eaf3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#397bff]/40"
              >
                <p className="text-sm font-bold tracking-widest text-[#397bff]">
                  {capability.number}
                </p>

                <h3 className="mt-5 text-xl font-bold text-[#081426]">
                  {capability.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#687386]">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] hover:text-[#081426]"
          >
            Discover our development services
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Development philosophy */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-width">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="section-label">Our work philosophy</p>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#081426] md:text-4xl">
                Every project deserves the right solution.
              </h2>

              <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-[#397bff] to-[#35d5e8]" />
            </div>

            <div>
              <p className="leading-8 text-[#687386]">
                We believe good technology begins with understanding
                requirements, the people who will use it and the
                problems it should solve. Our work focuses on practical
                development, thoughtful engineering, quality and
                continuous improvement.
              </p>

              <p className="mt-5 leading-8 text-[#687386]">
                We also recognise that client projects and independently
                developed products have different ownership arrangements.
                Transparency and responsible development remain important
                throughout our work.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-4 border-t border-[#e5eaf1] pt-10 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Understand",
                description: "Start with the problem and requirements.",
              },
              {
                number: "02",
                title: "Engineer",
                description: "Build with purpose, quality and care.",
              },
              {
                number: "03",
                title: "Improve",
                description: "Refine solutions as needs evolve.",
              },
            ].map((stage) => (
              <div key={stage.number} className="flex gap-4">
                <span className="text-sm font-bold text-[#397bff]">
                  {stage.number}
                </span>
                <div>
                  <h3 className="font-bold text-[#081426]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#687386]">
                    {stage.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="dark-gradient relative isolate overflow-hidden py-16 text-white md:py-20">
        <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-[#397bff]/15 blur-3xl" />

        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label">Your project could be next</p>

            <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
              Let's build something valuable together.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
              Have an idea, a business challenge or a software
              requirement? Let's discuss the possibilities.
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
