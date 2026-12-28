import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Professional portfolio, personal, business, organisational, church and school websites.",
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Powerful browser-based platforms, management systems, client portals and business applications.",
  },
  {
    number: "03",
    title: "Mobile Application Development",
    description:
      "Modern mobile applications for Android and iOS, designed around real user needs.",
  },
  {
    number: "04",
    title: "Desktop Application Development",
    description:
      "Purpose-built desktop software for Windows, macOS and Linux environments.",
  },
  {
    number: "05",
    title: "Custom Software Development",
    description:
      "Specialised software, automation, integrations and digital solutions for organisations.",
  },
  {
    number: "06",
    title: "Software Maintenance & Support",
    description:
      "Ongoing updates, security improvements, bug fixes, performance optimisation and technical support.",
  },
];

const platforms = [
  {
    name: "WattMetric",
    category: "Ephan-owned platform",
    description:
      "An Ephan Technologies product and part of our own growing technology portfolio.",
    href: "/platforms/wattmetric",
    initial: "W",
  },
  {
    name: "RBO Digital Platform",
    category: "Client project",
    description:
      "A digital platform developed for a client as part of our software solutions work.",
    href: "/platforms/rbo",
    initial: "R",
  },
  {
    name: "TawiHub",
    category: "Client project",
    description:
      "A digital platform developed for a client as part of our expanding project portfolio.",
    href: "/platforms/tawihub",
    initial: "T",
  },
];

const highlights = [
  "Business and organisational websites",
  "Custom web and mobile applications",
  "Desktop software and integrations",
  "Digital platforms and ongoing maintenance",
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[680px] items-center overflow-hidden bg-[#101b32] py-24 text-white"
      >
        <div className="pointer-events-none absolute -right-32 top-12 h-[520px] w-[520px] rounded-full border border-[#d5a84b]/15" />
        <div className="pointer-events-none absolute -right-16 top-28 h-[390px] w-[390px] rounded-full border border-[#d5a84b]/20" />
        <div className="pointer-events-none absolute right-20 top-48 h-[170px] w-[170px] rounded-full border border-[#d5a84b]/20" />

        <div className="container-width relative z-10">
          <div className="max-w-3xl">
            <p className="section-label mb-7">
              Technology • Innovation • Possibility
            </p>

            <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Building technology for a{" "}
              <span className="gold-text">smarter future.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/65">
              We design, develop and deliver websites, software and digital
              platforms that help businesses and organisations innovate,
              operate and grow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/services" className="gold-button">
                Explore our services <span aria-hidden="true">→</span>
              </Link>

              <Link href="/platforms" className="outline-button">
                Discover our platforms
              </Link>
            </div>

            <div className="mt-20 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-7">
              <div>
                <p className="text-2xl font-semibold text-[#d5a84b]">
                  Digital
                </p>
                <p className="mt-2 text-xs text-white/55">Experiences</p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-[#d5a84b]">
                  Smart
                </p>
                <p className="mt-2 text-xs text-white/55">Solutions</p>
              </div>

              <div>
                <p className="text-2xl font-semibold text-[#d5a84b]">
                  Future
                </p>
                <p className="mt-2 text-xs text-white/55">Focused</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-28">
        <div className="container-width grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Who we are</p>

            <h2 className="text-4xl font-semibold leading-tight text-[#101b32] sm:text-5xl">
              Technology should move your business forward.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-[#687386]">
              Ephan Technologies is a technology company focused on creating
              digital products, software solutions and connected experiences.
              We turn ideas into practical technology through thoughtful
              engineering, innovation and a commitment to quality.
            </p>

            <p className="mt-5 leading-8 text-[#687386]">
              From professional websites and custom applications to digital
              platforms and ongoing software support, we build technology
              designed to deliver lasting value.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex font-semibold text-[#a77c2f] hover:text-[#101b32]"
            >
              Learn more about Ephan <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#f5f6f8] py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">What we do</p>

            <h2 className="text-4xl font-semibold text-[#101b32] sm:text-5xl">
              Complete digital solutions for growing organisations.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              We combine technology, creativity and engineering to help
              organisations solve problems and unlock new opportunities.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden border border-[#e5e7eb] bg-[#e5e7eb] sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group bg-white p-9 transition hover:bg-[#101b32]"
              >
                <p className="text-sm font-bold text-[#b68b3e]">
                  {service.number}
                </p>

                <h3 className="mt-8 text-xl font-semibold text-[#101b32] transition group-hover:text-white">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-[#687386] transition group-hover:text-white/65">
                  {service.description}
                </p>

                <Link
                  href="/services"
                  className="mt-7 inline-block text-sm font-semibold text-[#a77c2f] transition group-hover:text-[#d5a84b]"
                >
                  Explore service →
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/services" className="gold-button">
              View all services →
            </Link>
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="bg-white py-28">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-label mb-5">Platforms & projects</p>

              <h2 className="text-4xl font-semibold text-[#101b32] sm:text-5xl">
                Creating technology with purpose.
              </h2>
            </div>

            <p className="max-w-md leading-7 text-[#687386]">
              We develop our own technology products while also building
              digital solutions for clients.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.name}
                className="border border-[#e5e7eb] p-8 transition hover:-translate-y-1 hover:border-[#d5a84b]"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a77c2f]">
                  {platform.category}
                </p>

                <div className="my-8 flex h-16 w-16 items-center justify-center bg-[#101b32] text-2xl font-bold text-[#d5a84b]">
                  {platform.initial}
                </div>

                <h3 className="text-xl font-semibold text-[#101b32]">
                  {platform.name}
                </h3>

                <p className="mt-4 leading-7 text-[#687386]">
                  {platform.description}
                </p>

                <Link
                  href={platform.href}
                  className="mt-7 inline-block text-sm font-semibold text-[#a77c2f] hover:text-[#101b32]"
                >
                  Learn more →
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <Link href="/platforms" className="font-semibold text-[#a77c2f]">
              Explore all platforms and projects →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Ephan */}
      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Why Ephan Technologies</p>

            <h2 className="text-4xl font-semibold leading-tight text-[#101b32] sm:text-5xl">
              Practical thinking. Thoughtful engineering. Lasting value.
            </h2>

            <p className="mt-6 leading-8 text-[#687386]">
              Technology should solve real problems. Our approach focuses on
              understanding requirements, building appropriate solutions and
              supporting them as needs evolve.
            </p>
          </div>

          <div className="grid gap-5">
            {highlights.map((highlight, index) => (
              <div
                key={highlight}
                className="flex items-center gap-5 border border-[#e5e7eb] bg-white p-6"
              >
                <span className="font-bold text-[#b68b3e]">
                  0{index + 1}
                </span>

                <p className="font-semibold text-[#101b32]">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="bg-white py-24">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Ephan applications</p>

            <h2 className="text-4xl font-semibold leading-tight text-[#101b32] sm:text-5xl">
              Your digital workspace, across devices.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              We are working towards making Ephan applications accessible
              across mobile, desktop and other supported platforms.
            </p>
          </div>

          <div className="shrink-0">
            <Link href="/downloads" className="gold-button">
              Explore downloads →
            </Link>

            <p className="mt-3 text-xs text-[#687386]">
              Applications will be listed when officially released.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="section-label mb-5">
              Let's create something meaningful
            </p>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Have an idea? Let's build its future.
            </h2>

            <p className="mt-5 leading-8 text-white/60">
              Tell us about your business, your challenge or the solution
              you want to bring to life.
            </p>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Start a conversation →
          </Link>
        </div>
      </section>
    </main>
  );
}