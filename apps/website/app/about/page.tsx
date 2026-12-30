
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Ephan Technologies | Our Mission, Vision & Values",
  description:
    "Discover Ephan Technologies, a technology company in Kenya focused on website development, software engineering, mobile applications and digital products. Learn about our mission, vision, values and approach to building purposeful technology.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About Ephan Technologies | Our Mission, Vision & Values",
    description:
      "Learn about Ephan Technologies, our mission, vision and values, and our commitment to developing practical websites, applications, software and digital platforms.",
    url: "/about",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Ephan Technologies | Our Mission, Vision & Values",
    description:
      "Discover our mission, vision, values and approach to building meaningful technology solutions.",
  },
};

const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "We explore better ways to apply technology, develop useful products and solve problems through thoughtful digital solutions.",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "We value thoughtful engineering, dependable systems and carefully designed experiences that meet high standards.",
  },
  {
    number: "03",
    title: "Practicality",
    description:
      "We focus on technology that addresses real needs, simplifies processes and delivers meaningful value.",
  },
  {
    number: "04",
    title: "Growth",
    description:
      "We build with the future in mind, creating adaptable products and solutions that can evolve as organisations grow.",
  },
];

const capabilities = [
  {
    number: "01",
    title: "Digital Experiences",
    description:
      "Designing and developing websites and digital experiences that help organisations establish and strengthen their online presence.",
  },
  {
    number: "02",
    title: "Software Development",
    description:
      "Creating web, mobile and desktop applications that address business needs and support everyday operations.",
  },
  {
    number: "03",
    title: "Digital Products",
    description:
      "Developing our own technology platforms while creating tailored digital products and solutions for clients.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We explore the idea, understand the challenge and identify what the solution needs to achieve.",
    icon: "◎",
  },
  {
    number: "02",
    title: "Develop",
    description:
      "We translate requirements into thoughtful designs, software architecture and working technology.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "We test, refine and deliver a practical solution built around its intended users.",
    icon: "↗",
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* HERO */}
      <section className="dark-gradient relative isolate overflow-hidden py-20 text-white sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full border border-white/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 -z-10 h-[360px] w-[360px] rounded-full border border-[#35d5e8]/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[12%] top-[25%] -z-10 h-72 w-72 rounded-full bg-[#397bff]/15 blur-[100px]"
        />

        <div className="container-width">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
            <div className="max-w-2xl">
              <p className="section-label mb-7">
                About Ephan Technologies
              </p>

              <h1 className="text-4xl font-semibold leading-[1.13] tracking-tight sm:text-6xl lg:text-7xl">
                Building the right product{" "}
                <span className="gold-text">for your vision.</span>
              </h1>

              <p className="mt-8 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
                We are a technology company focused on designing, developing
                and delivering websites, software and digital platforms that
                turn ideas into practical technology.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/services" className="gold-button">
                  Explore our services <span aria-hidden="true">→</span>
                </Link>
                <Link href="/contact" className="outline-button">
                  Get in touch
                </Link>
              </div>
            </div>

            {/* REALISTIC DEVELOPMENT WORKSPACE */}
            <div className="relative mx-auto w-full max-w-[580px]">
              <div className="absolute inset-8 rounded-full bg-[#397bff]/20 blur-[100px]" />

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1424] shadow-2xl shadow-black/40">
                {/* EDITOR TOP BAR */}
                <div className="flex items-center justify-between border-b border-white/10 bg-[#111e31] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f5bd4f]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#35c98b]" />
                  </div>

                  <p className="text-[10px] font-medium tracking-wide text-white/50">
                    EPHAN DEVELOPMENT ENVIRONMENT
                  </p>

                  <span className="text-[10px] text-[#35d5e8]">● LIVE</span>
                </div>

                {/* FILE TABS */}
                <div className="flex gap-5 overflow-hidden border-b border-white/10 px-4 py-3">
                  <span className="border-b-2 border-[#35d5e8] pb-1 text-[10px] text-white">
                    page.tsx
                  </span>
                  <span className="text-[10px] text-white/35">layout.tsx</span>
                  <span className="text-[10px] text-white/35">globals.css</span>
                </div>

                {/* CODE EDITOR */}
                <div className="grid grid-cols-[30px_1fr] gap-3 overflow-hidden px-3 py-5 sm:px-5">
                  <div className="space-y-[9px] text-right font-mono text-[10px] leading-[1.7] text-white/20">
                    {Array.from({ length: 12 }, (_, i) => (
                      <p key={i}>{i + 1}</p>
                    ))}
                  </div>

                  <div className="min-w-0 overflow-hidden font-mono text-[10px] leading-[1.7] sm:text-[11px]">
                    <p>
                      <span className="text-[#c792ea]">export default</span>{" "}
                      <span className="text-[#82aaff]">function</span>{" "}
                      <span className="text-[#ffcb6b]">Website</span>() {"{"}
                    </p>
                    <p className="pl-3 text-white/70">
                      <span className="text-[#c792ea]">return</span> (
                    </p>
                    <p className="pl-6">
                      <span className="text-[#89ddff]">{"<main"}</span>{" "}
                      <span className="text-[#f78c6c]">className</span>=
                      <span className="text-[#c3e88d]">"website-container"</span>
                      <span className="text-[#89ddff]">{">"}</span>
                    </p>
                    <p className="pl-9">
                      <span className="text-[#89ddff]">{"<section>"}</span>
                    </p>
                    <p className="pl-12">
                      <span className="text-[#89ddff]">{"<h1>"}</span>
                      <span className="text-[#c3e88d]">Build something meaningful.</span>
                      <span className="text-[#89ddff]">{"</h1>"}</span>
                    </p>
                    <p className="pl-12">
                      <span className="text-[#89ddff]">{"<p>"}</span>
                      <span className="text-white/60">Technology for real needs.</span>
                      <span className="text-[#89ddff]">{"</p>"}</span>
                    </p>
                    <p className="pl-9">
                      <span className="text-[#89ddff]">{"</section>"}</span>
                    </p>
                    <p className="pl-6">
                      <span className="text-[#89ddff]">{"</main>"}</span>
                    </p>
                    <p className="pl-3 text-white/70">);</p>
                    <p>{"}"}</p>
                    <p className="mt-2 text-[#35d5e8]">
                      <span className="animate-pulse motion-reduce:animate-none">▋</span>
                      <span className="ml-2 text-white/40">Developing interface...</span>
                    </p>
                  </div>
                </div>

                {/* WEBSITE PREVIEW */}
                <div className="mx-3 mb-4 overflow-hidden rounded-xl border border-white/10 bg-white sm:mx-5">
                  <div className="flex items-center justify-between border-b border-[#e8edf4] bg-[#f5f8fc] px-3 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#397bff]" />
                      <span className="text-[9px] font-semibold text-[#081426]">
                        WEBSITE PREVIEW
                      </span>
                    </div>
                    <span className="text-[9px] text-[#69788d]">
                      example-project.com
                    </span>
                  </div>

                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#102b50] text-[10px] font-bold text-white">
                          B
                        </div>
                        <span className="text-[10px] font-bold text-[#081426]">
                          Business Portal
                        </span>
                      </div>

                      <div className="flex gap-3 text-[8px] text-[#69788d]">
                        <span>Home</span>
                        <span>About</span>
                        <span>Services</span>
                      </div>
                    </div>

                    <div className="mt-5 grid items-center gap-4 sm:grid-cols-[1.1fr_0.9fr]">
                      <div>
                        <p className="text-[8px] font-semibold uppercase tracking-widest text-[#397bff]">
                          Digital solutions
                        </p>
                        <h3 className="mt-2 text-base font-bold leading-tight text-[#081426] sm:text-xl">
                          Growing your business through technology.
                        </h3>
                        <p className="mt-2 text-[9px] leading-4 text-[#69788d]">
                          Better tools. Smarter processes. Meaningful growth.
                        </p>
                        <div className="mt-3 inline-flex rounded-md bg-[#397bff] px-3 py-2 text-[8px] font-semibold text-white">
                          Explore services →
                        </div>
                      </div>

                      <div className="rounded-lg bg-[#edf3fc] p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[8px] font-semibold text-[#081426]">
                            Business overview
                          </span>
                          <span className="text-[8px] text-[#397bff]">
                            Dashboard
                          </span>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <div className="rounded-md bg-white p-2">
                            <p className="text-[7px] text-[#69788d]">Projects</p>
                            <p className="mt-1 text-sm font-bold text-[#081426]">24</p>
                          </div>
                          <div className="rounded-md bg-white p-2">
                            <p className="text-[7px] text-[#69788d]">Completed</p>
                            <p className="mt-1 text-sm font-bold text-[#397bff]">18</p>
                          </div>
                        </div>

                        <div className="mt-2 rounded-md bg-white p-2">
                          <p className="text-[7px] text-[#69788d]">Recent activity</p>
                          <div className="mt-2 space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#35b98b]" />
                              <span className="text-[7px] text-[#081426]">
                                Website published
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#397bff]" />
                              <span className="text-[7px] text-[#081426]">
                                New project created
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DEVELOPMENT TASKS */}
                <div className="border-t border-white/10 bg-[#101d30] px-4 py-4 sm:px-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-semibold text-white/80">
                      DEVELOPMENT ACTIVITY
                    </p>
                    <span className="text-[9px] text-[#35d5e8]">
                      Project workflow
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#35d5e8]/15 text-[9px] text-[#35d5e8]">
                          ✓
                        </span>
                        <span className="text-[10px] text-white/75">
                          Interface design completed
                        </span>
                      </div>
                      <span className="text-[9px] text-white/35">Done</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#397bff]/20 text-[9px] text-[#7ba8ff]">
                          ↻
                        </span>
                        <span className="text-[10px] text-white/75">
                          Application development
                        </span>
                      </div>
                      <span className="text-[9px] text-[#7ba8ff]">In progress</span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/5 text-[9px] text-white/40">
                          3
                        </span>
                        <span className="text-[10px] text-white/45">
                          Testing and delivery
                        </span>
                      </div>
                      <span className="text-[9px] text-white/35">Pending</span>
                    </div>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-[#397bff] to-[#35d5e8]" />
                  </div>
                  <p className="mt-2 text-right text-[9px] text-white/40">
                    Illustrative project progress
                  </p>
                </div>
              </div>

              {/* FLOATING STATUS */}
              <div className="absolute -bottom-5 -left-2 rounded-xl border border-white/10 bg-[#102b50] p-3 shadow-xl sm:-left-7 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#35d5e8]/10 text-lg text-[#35d5e8]">
                    ✓
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Quality focused
                    </p>
                    <p className="mt-1 text-[10px] text-white/45">
                      Built with purpose
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* HERO INFORMATION STRIP */}
          <div className="mt-24 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-sm font-semibold text-[#35d5e8]">
                Our approach
              </p>
              <p className="mt-2 text-sm text-white/55">
                Understand first. Build with purpose.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#35d5e8]">
                Our focus
              </p>
              <p className="mt-2 text-sm text-white/55">
                Useful software and digital products.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#35d5e8]">
                Our commitment
              </p>
              <p className="mt-2 text-sm text-white/55">
                Quality, practicality and continuous improvement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section-padding bg-white">
        <div className="container-width grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label mb-5">Who we are</p>

            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Technology shaped around real needs and meaningful ideas.
            </h2>

            <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-[#397bff] to-[#35d5e8]" />

            <div className="mt-10 overflow-hidden rounded-2xl bg-[#081426] p-7 text-white sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35d5e8]">
                Our philosophy
              </p>
              <p className="mt-5 text-2xl font-semibold leading-snug sm:text-3xl">
                Technology should work for people, not the other way around.
              </p>
              <div className="mt-7 flex items-center gap-3">
                <div className="h-px w-10 bg-[#d5a84b]" />
                <span className="text-xs text-white/45">
                  Ephan Technologies
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-base leading-8 text-[#69788d]">
            <p>
              Ephan Technologies is a technology company focused on building
              digital solutions for businesses, organisations and individuals.
              We bring together product thinking, design and software
              development to turn ideas and requirements into practical
              technology.
            </p>

            <p>
              Our work includes website development, web applications, mobile
              applications, desktop software and custom digital platforms.
              We also provide domain advisory and hosting-related services
              to support our clients&apos; digital presence.
            </p>

            <p>
              Alongside client projects, we develop our own technology
              products. This gives us the opportunity to understand technology
              from both the product owner&apos;s and the client&apos;s
              perspective.
            </p>

            <p>
              We believe good technology should be useful, dependable and
              designed with the people who use it in mind.
            </p>
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="section-padding bg-[#f5f8fc]">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our approach</p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              From an idea to a solution that works.
            </h2>

            <p className="mt-6 leading-8 text-[#69788d]">
              Every successful digital product begins with understanding the
              problem it needs to solve. We approach technology with a focus
              on purpose, usability and the long-term needs of the people and
              organisations we serve.
            </p>
          </div>

          <div className="relative mt-14 grid gap-5 md:grid-cols-3">
            <div
              aria-hidden="true"
              className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-[#397bff]/20 via-[#35d5e8]/60 to-[#d5a84b]/40 md:block"
            />

            {process.map((item) => (
              <article
                key={item.number}
                className="surface-card relative bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#397bff]/10 bg-[#397bff]/[0.06] text-3xl text-[#397bff]">
                  {item.icon}
                </div>

                <p className="mt-7 text-xs font-bold tracking-widest text-[#397bff]">
                  STEP {item.number}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[#081426]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#69788d]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-16 border-t border-[#dce5f0] pt-12">
            <p className="section-label mb-5">What we do</p>

            <div className="grid gap-5 md:grid-cols-3">
              {capabilities.map((item) => (
                <article
                  key={item.number}
                  className="surface-card bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <p className="text-sm font-extrabold tracking-widest text-[#397bff]">
                    {item.number}
                  </p>

                  <h3 className="mt-7 text-xl font-semibold text-[#081426]">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#69788d]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="section-padding bg-white">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our purpose</p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Guided by purpose. Driven by possibilities.
            </h2>

            <p className="mt-6 leading-8 text-[#69788d]">
              Our mission and vision shape the way we approach technology,
              develop products and build relationships with the people and
              organisations we serve.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="dark-gradient group relative overflow-hidden rounded-2xl p-8 text-white sm:p-11">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125"
              />

              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#35d5e8]">
                Our mission
              </p>

              <h3 className="mt-7 max-w-md text-2xl font-semibold leading-snug sm:text-3xl">
                To design, develop and deliver meaningful technology
                solutions that address real-world needs.
              </h3>

              <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
                We aim to transform ideas and challenges into practical
                digital products, dependable software and accessible
                technology experiences.
              </p>

              <div className="mt-9 flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg border border-[#35d5e8]/20 bg-[#35d5e8]/10" />
                <div className="h-px w-16 bg-[#35d5e8]/50" />
                <span className="text-[10px] tracking-widest text-white/40">
                  PURPOSEFUL DEVELOPMENT
                </span>
              </div>
            </article>

            <article className="group relative overflow-hidden rounded-2xl border border-[#e4eaf2] bg-[#f5f8fc] p-8 sm:p-11">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#397bff]/10 transition-transform duration-700 group-hover:scale-125"
              />

              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#397bff]">
                Our vision
              </p>

              <h3 className="mt-7 max-w-md text-2xl font-semibold leading-snug text-[#081426] sm:text-3xl">
                To become a trusted technology company recognised for
                products and solutions that make a difference.
              </h3>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#69788d]">
                We aspire to build lasting value through useful technology,
                continuous innovation, dependable software and meaningful
                digital experiences.
              </p>

              <div className="mt-9 flex items-center gap-3">
                <div className="h-9 w-9 rounded-lg border border-[#397bff]/20 bg-[#397bff]/10" />
                <div className="h-px w-16 bg-[#397bff]/40" />
                <span className="text-[10px] tracking-widest text-[#69788d]">
                  LONG-TERM INNOVATION
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-padding bg-[#f5f8fc]">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">What guides us</p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              The values behind our work.
            </h2>

            <p className="mt-6 leading-8 text-[#69788d]">
              These principles guide our decisions, our approach to
              development and the way we work with clients and partners.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.number}
                className="group surface-card bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <p className="text-sm font-extrabold tracking-widest text-[#397bff]">
                  {value.number}
                </p>

                <div className="mt-7 h-1 w-10 rounded-full bg-[#d5a84b] transition-all duration-300 group-hover:w-16" />

                <h3 className="mt-6 text-xl font-semibold text-[#081426]">
                  {value.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#69788d]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="dark-gradient relative overflow-hidden py-20 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#397bff]/15 blur-[90px]"
        />

        <div className="container-width relative flex flex-col justify-between gap-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Work with Ephan</p>

            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
              Have an idea or a challenge worth solving?
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-white/60">
              Let&apos;s discuss your requirements and explore how the right
              digital solution can help bring your vision to life.
            </p>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Start a conversation <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
