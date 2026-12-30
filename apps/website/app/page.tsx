
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Website, App & Software Development in Kenya | Ephan Technologies",
  description:
    "Ephan Technologies builds websites, web and mobile applications, desktop software and custom digital platforms. We also provide website maintenance and support, domain advisory and web hosting across Kenya.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Website, App & Software Development in Kenya | Ephan Technologies",
    description:
      "Building the right product for your vision. Discover our website development, software engineering, mobile applications, maintenance, domain advisory and hosting services.",
    url: "/",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "Website, App & Software Development in Kenya | Ephan Technologies",
    description:
      "Websites, applications, custom software, website maintenance, domain advisory and hosting services by Ephan Technologies.",
  },
};

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Personal websites, professional portfolios, business websites, church websites, school websites and purpose-driven organisational websites.",
    tag: "Web presence",
    symbol: "W",
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Interactive web applications, management systems, educational platforms, community portals, booking systems and browser-based solutions.",
    tag: "Digital platforms",
    symbol: "A",
  },
  {
    number: "03",
    title: "Mobile Application Development",
    description:
      "Android and iOS applications for individuals, businesses, educational institutions, communities and other legitimate purposes.",
    tag: "Mobile experiences",
    symbol: "M",
  },
  {
    number: "04",
    title: "Desktop Application Development",
    description:
      "Purpose-built desktop applications for individuals, businesses and institutions across Windows, macOS and Linux.",
    tag: "Desktop software",
    symbol: "D",
  },
  {
    number: "05",
    title: "Custom Software Development",
    description:
      "Tailored software, automation, integrations and specialised digital solutions designed around your requirements.",
    tag: "Custom engineering",
    symbol: "S",
  },
  {
    number: "06",
    title: "Software Maintenance & Support",
    description:
      "Ongoing updates, security improvements, bug fixes, performance optimisation and technical support for digital products.",
    tag: "Continuous support",
    symbol: "↗",
  },
];

const platforms = [
  {
    name: "WattMetric",
    category: "Ephan-owned product",
    description:
      "An independently developed Ephan Technologies product and part of our growing technology portfolio.",
    href: "/platforms/wattmetric",
    initial: "W",
    accent: "from-blue-500 to-cyan-400",
    number: "01",
  },
  {
    name: "RBO Digital Platform",
    category: "Client project",
    description:
      "A digital platform developed for a client as part of our software solutions work.",
    href: "/platforms/rbo",
    initial: "R",
    accent: "from-indigo-500 to-blue-400",
    number: "02",
  },
  {
    name: "TawiHub",
    category: "Client project",
    description:
      "A client digital platform reflecting our work in developing purposeful technology solutions.",
    href: "/platforms/tawihub",
    initial: "T",
    accent: "from-cyan-500 to-blue-500",
    number: "03",
  },
];

const principles = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your idea, your users, your objectives and the problem your technology needs to solve.",
  },
  {
    number: "02",
    title: "Develop",
    description:
      "We turn the agreed requirements into a practical digital solution through thoughtful design and engineering.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "We support ongoing improvements, maintenance and the evolution of your digital product as needs change.",
  },
];

const highlights = [
  "Websites and professional online presence",
  "Web and mobile applications",
  "Desktop software and custom systems",
  "Automation, integrations and technical support",
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section
        id="home"
        className="dark-gradient relative isolate overflow-hidden text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 -top-40 h-[720px] w-[720px] rounded-full border border-white/[0.055]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[560px] w-[560px] rounded-full border border-blue-300/[0.10]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-32 h-[390px] w-[390px] rounded-full border border-cyan-300/[0.10]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgba(57,123,255,0.13),transparent_42%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-[#081426]/80 to-transparent"
        />

        <div className="container-width relative z-10 py-20 sm:py-24 lg:py-28">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
            <div className="max-w-3xl">
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/[0.07] px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(53,213,232,0.9)]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-blue-100/85">
                  Ephan Technologies
                </span>
              </div>

              <p className="section-label mb-6 text-cyan-300">
                Technology · Engineering · Innovation
              </p>

              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-[-0.045em] sm:text-6xl lg:text-[68px] xl:text-[76px]">
                Building the right product{" "}
                <span className="gold-text">for your vision.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-blue-50/65 sm:text-lg">
                We build websites, applications, software and digital
                platforms for individuals, professionals, businesses,
                churches, schools, institutions and organisations.
                Practical technology begins with understanding what
                matters to you.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                <Link href="/contact" className="gold-button justify-center">
                  Start a project <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href="/services"
                  className="outline-button justify-center"
                >
                  Explore our services <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <div className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-7 sm:mt-16 sm:gap-6">
                <div>
                  <p className="text-lg font-semibold text-white sm:text-2xl">
                    Web
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-blue-100/50 sm:text-xs">
                    Websites & applications
                  </p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white sm:text-2xl">
                    Software
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-blue-100/50 sm:text-xs">
                    Custom engineering
                  </p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white sm:text-2xl">
                    Support
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-blue-100/50 sm:text-xs">
                    Maintenance & care
                  </p>
                </div>
              </div>
            </div>

            {/* Technology showcase */}
            <div className="relative mx-auto flex min-h-[430px] w-full max-w-[560px] items-center justify-center sm:min-h-[530px]">
              <div
                aria-hidden="true"
                className="absolute h-[330px] w-[330px] rounded-full border border-blue-300/15 sm:h-[440px] sm:w-[440px]"
              />
              <div
                aria-hidden="true"
                className="absolute h-[250px] w-[250px] rounded-full border border-cyan-300/15 sm:h-[350px] sm:w-[350px]"
              />
              <div
                aria-hidden="true"
                className="absolute h-[170px] w-[170px] rounded-full border border-blue-300/20 sm:h-[250px] sm:w-[250px]"
              />
              <div
                aria-hidden="true"
                className="absolute h-64 w-64 rounded-full bg-blue-500/20 blur-[90px] motion-safe:animate-pulse motion-reduce:animate-none"
              />

              {/* Browser-style product showcase */}
              <div className="relative z-10 w-[92%] max-w-[410px] overflow-hidden rounded-2xl border border-white/15 bg-[#0d1e36]/95 shadow-[0_30px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-300/30">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff7777]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e7b95d]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#54c99a]" />
                  </div>
                  <div className="rounded-md border border-white/10 bg-white/[0.04] px-5 py-1.5 text-[9px] tracking-wider text-blue-100/45">
                    ephantechnologies.co.ke
                  </div>
                  <span className="text-xs text-blue-100/45">↗</span>
                </div>

                <div className="p-5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-lg font-bold text-white shadow-lg">
                        E
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">
                          Ephan Technologies
                        </p>
                        <p className="mt-1 text-[9px] text-blue-100/45">
                          Technology with purpose
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-2.5 py-1 text-[8px] font-bold tracking-wider text-cyan-200">
                      EPHAN
                    </span>
                  </div>

                  <div className="mt-8 border-b border-white/10 pb-6">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-cyan-300/80">
                      From idea to solution
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl">
                      Technology built around{" "}
                      <span className="text-cyan-300">your vision.</span>
                    </h2>
                    <p className="mt-3 max-w-xs text-[11px] leading-6 text-blue-100/50 sm:text-xs">
                      Digital experiences and software engineered around
                      real needs.
                    </p>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {services.slice(0, 4).map((service, index) => (
                      <div
                        key={service.number}
                        className="rounded-xl border border-white/10 bg-white/[0.035] p-3 transition duration-300 hover:border-cyan-300/30 hover:bg-white/[0.07] sm:p-4"
                      >
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold ${
                            index % 2 === 0
                              ? "bg-blue-500/20 text-blue-200"
                              : "bg-cyan-400/15 text-cyan-200"
                          }`}
                        >
                          {service.symbol}
                        </div>
                        <p className="mt-3 text-[10px] font-semibold leading-5 text-blue-50/85 sm:text-xs">
                          {service.title}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-[8px] font-semibold tracking-[0.18em] text-blue-100/35">
                      EPHAN TECHNOLOGIES
                    </span>
                    <span className="text-[9px] font-semibold text-cyan-300">
                      Built with purpose →
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-1 top-12 z-20 rounded-xl border border-white/15 bg-[#142b4b]/95 p-3 shadow-xl backdrop-blur-lg motion-safe:animate-[bounce_5s_ease-in-out_infinite] motion-reduce:animate-none sm:left-0 sm:top-16 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-sm font-bold text-blue-300">
                    W
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-white">
                      Web solutions
                    </p>
                    <p className="mt-1 text-[9px] text-blue-100/45">
                      Built for your goals
                    </p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-1 bottom-12 z-20 rounded-xl border border-white/15 bg-[#142b4b]/95 p-3 shadow-xl backdrop-blur-lg motion-safe:animate-[bounce_6s_ease-in-out_infinite] motion-reduce:animate-none sm:right-0 sm:bottom-16 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/15 text-sm font-bold text-cyan-300">
                    S
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-white">
                      Custom software
                    </p>
                    <p className="mt-1 text-[9px] text-blue-100/45">
                      Thoughtful engineering
                    </p>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute right-[13%] top-[12%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(53,213,232,0.9)] motion-safe:animate-pulse motion-reduce:animate-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-[14%] left-[12%] h-2.5 w-2.5 rounded-full bg-blue-400 shadow-[0_0_20px_rgba(57,123,255,0.9)] motion-safe:animate-pulse motion-reduce:animate-none"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#d5a84b]" />
      </section>

      {/* INTRODUCTION */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-width grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <div>
            <p className="section-label mb-6">Who we are</p>
            <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight text-[#081426] sm:text-5xl">
              Technology built around real needs and meaningful ideas.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-[#69788d]">
              Ephan Technologies is a technology company focused on
              creating digital products, software solutions and connected
              experiences for individuals, professionals, businesses,
              institutions, communities and organisations.
            </p>
            <p className="mt-5 leading-8 text-[#69788d]">
              From personal websites and professional portfolios to
              business platforms, church and school systems, mobile
              applications and custom software, we build practical
              technology designed to address real needs and deliver value.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#397bff] transition hover:gap-3"
            >
              Learn more about Ephan <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#f5f8fc] py-24 sm:py-28">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-label mb-6">What we do</p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
                The technology you need. Built with purpose.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-[#69788d]">
              Whether you are an individual with an idea, a professional
              building your online presence, a business, school, church,
              institution or organisation, we develop solutions around
              your goals.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="surface-card group relative overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(8,20,38,0.09)] sm:p-8"
              >
                <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-full bg-blue-50/80 transition duration-300 group-hover:bg-blue-100" />

                <div className="relative flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-[#397bff]">
                    {service.number}
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-[#9aa7b8]">
                    {service.tag}
                  </span>
                </div>

                <div className="relative mt-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#397bff]/10 to-[#35d5e8]/15 text-lg font-bold text-[#397bff] transition duration-300 group-hover:scale-110">
                    {service.symbol}
                  </div>

                  <h3 className="text-xl font-semibold leading-snug text-[#102b50]">
                    {service.title}
                  </h3>

                  <p className="mt-4 min-h-[112px] text-sm leading-7 text-[#69788d]">
                    {service.description}
                  </p>

                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#397bff] transition group-hover:gap-3"
                  >
                    Explore service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/services" className="gold-button">
              View all services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-width">
          <div className="mx-auto max-w-2xl text-center">
            <p className="section-label mb-6">How we work</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              A thoughtful process from idea to implementation.
            </h2>
            <p className="mt-6 leading-8 text-[#69788d]">
              Good technology starts with a clear understanding of the
              problem. Our approach keeps your objectives at the centre
              of the development process.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {principles.map((principle, index) => (
              <article
                key={principle.number}
                className="relative rounded-2xl border border-[#e4eaf2] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(8,20,38,0.07)] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-[#397bff]">
                    {principle.number}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0f5ff] text-sm font-bold text-[#397bff]">
                    {index === 0 ? "?" : index === 1 ? "↗" : "＋"}
                  </span>
                </div>
                <h3 className="mt-10 text-2xl font-semibold text-[#102b50]">
                  {principle.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#69788d]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORMS AND PROJECTS */}
      <section id="platforms" className="bg-[#f5f8fc] py-24 sm:py-28">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-label mb-6">Platforms & projects</p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#081426] sm:text-5xl">
                Ideas becoming digital products.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-[#69788d]">
              Our portfolio includes products developed within Ephan
              Technologies and digital projects created for clients.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.name}
                className="group overflow-hidden rounded-2xl border border-[#e4eaf2] bg-white transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-[0_20px_55px_rgba(8,20,38,0.10)]"
              >
                <div className="relative flex h-52 items-center justify-center overflow-hidden bg-[#081426]">
                  <div className="absolute h-56 w-56 rounded-full border border-white/10 transition duration-700 group-hover:scale-125" />
                  <div className="absolute h-40 w-40 rounded-full border border-white/10" />
                  <div className="absolute h-28 w-28 rounded-full border border-white/10" />
                  <div
                    className={`relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.accent} text-4xl font-bold text-white shadow-2xl transition duration-300 group-hover:scale-110`}
                  >
                    {platform.initial}
                  </div>
                  <span className="absolute left-6 top-6 text-[9px] font-bold tracking-[0.2em] text-white/45">
                    PROJECT {platform.number}
                  </span>
                  <span className="absolute bottom-5 left-6 text-[9px] font-bold uppercase tracking-[0.2em] text-white/45">
                    EPHAN PORTFOLIO
                  </span>
                </div>

                <div className="p-8">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#397bff]">
                    {platform.category}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-[#102b50]">
                    {platform.name}
                  </h3>
                  <p className="mt-4 min-h-[84px] text-sm leading-7 text-[#69788d]">
                    {platform.description}
                  </p>
                  <Link
                    href={platform.href}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#397bff] transition group-hover:gap-3"
                  >
                    Explore project <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/platforms"
              className="inline-flex items-center gap-2 font-semibold text-[#397bff] transition hover:gap-3"
            >
              Explore all platforms and projects{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY EPHAN */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-width grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-6">Why Ephan Technologies</p>
            <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight text-[#081426] sm:text-5xl">
              Practical thinking. Thoughtful engineering. Lasting value.
            </h2>
            <p className="mt-7 leading-8 text-[#69788d]">
              Every project starts with understanding its purpose. We
              focus on building useful, reliable and responsible technology
              that meets legitimate needs, respects users and follows
              applicable laws and ethical standards.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#397bff] transition hover:gap-3"
            >
              Discover our approach <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="grid gap-4">
            {highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="group flex items-center gap-5 rounded-xl border border-[#e4eaf2] bg-white p-5 shadow-[0_5px_20px_rgba(8,20,38,0.03)] transition duration-300 hover:border-blue-200 hover:shadow-md sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-[#397bff] transition group-hover:bg-[#397bff] group-hover:text-white">
                  0{index + 1}
                </span>
                <p className="font-semibold leading-6 text-[#102b50]">
                  {highlight}
                </p>
                <span className="ml-auto text-[#397bff] transition group-hover:translate-x-1">
                  →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="bg-[#f5f8fc] py-20 sm:py-24">
        <div className="container-width">
          <div className="relative overflow-hidden rounded-3xl bg-[#081426] px-8 py-14 text-white sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-blue-300/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -top-12 h-64 w-64 rounded-full border border-cyan-300/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-full w-1/2 bg-gradient-to-r from-blue-500/[0.08] to-transparent"
            />

            <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="section-label mb-6 text-cyan-300">
                  Ephan applications
                </p>
                <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                  Technology that moves with you.
                </h2>
                <p className="mt-6 leading-8 text-blue-50/60">
                  Explore our application distribution page for information
                  about supported platforms. Applications will be listed
                  when officially released.
                </p>
              </div>

              <div className="relative shrink-0">
                <Link href="/downloads" className="gold-button">
                  Explore downloads <span aria-hidden="true">→</span>
                </Link>
                <p className="mt-4 text-xs text-blue-100/45">
                  Official application availability will be announced.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="dark-gradient relative overflow-hidden py-24 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full border border-white/[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-20 h-[360px] w-[360px] rounded-full border border-cyan-300/[0.12]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_10%_90%,rgba(57,123,255,0.14),transparent_45%)]"
        />

        <div className="container-width relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <p className="section-label mb-6 text-cyan-300">
                Start a conversation
              </p>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Your idea deserves the right technology.
              </h2>
              <p className="mt-6 max-w-2xl leading-8 text-blue-50/60">
                Whether you need a personal website, professional portfolio,
                business application, school or church platform, or custom
                software, tell us what you have in mind. Let us explore
                how to turn your vision into a practical solution.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <Link href="/contact" className="gold-button shrink-0">
                Talk to our team <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/faq"
                className="text-sm font-medium text-blue-100/60 transition hover:text-white"
              >
                Have questions? Visit our FAQs →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
