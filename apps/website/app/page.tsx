
const services = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Purpose-built software designed around your business operations, challenges and ambitions.",
  },
  {
    number: "02",
    title: "Web Development",
    description:
      "Professional websites and powerful web applications built for performance and growth.",
  },
  {
    number: "03",
    title: "Mobile Applications",
    description:
      "Modern Android and iOS applications that connect your business with its customers.",
  },
  {
    number: "04",
    title: "Digital Transformation",
    description:
      "Practical technology solutions that improve efficiency and modernise business processes.",
  },
  {
    number: "05",
    title: "Cloud & IT Solutions",
    description:
      "Reliable digital infrastructure, integrations and technology support for growing organisations.",
  },
  {
    number: "06",
    title: "UI/UX & Digital Design",
    description:
      "Thoughtful, intuitive digital experiences that make technology easier to use.",
  },
];

const platforms = [
  {
    name: "RBO Digital Platform",
    category: "Digital Platform",
    description:
      "A digital platform initiative within the expanding Ephan technology ecosystem.",
  },
  {
    name: "TawiHun",
    category: "Digital Product",
    description:
      "A developing digital product in the wider technology portfolio.",
  },
  {
    name: "More Innovations",
    category: "Coming Next",
    description:
      "We continue to explore and develop technology that solves meaningful problems.",
  },
];

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Platforms", "#platforms"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101b32]/95 text-white backdrop-blur">
        <div className="container-width flex min-h-20 items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center border border-[#d5a84b] text-lg font-bold text-[#d5a84b]">
              E
            </span>
            <span>
              <span className="block text-lg font-bold tracking-[0.16em]">
                EPHAN
              </span>
              <span className="block text-[9px] tracking-[0.28em] text-white/60">
                TECHNOLOGIES
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm text-white/75 transition hover:text-[#d5a84b]"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="gold-button hidden sm:inline-flex"
          >
            Let's Talk
          </a>
        </div>
      </header>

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
              We design, develop and deliver digital solutions that help
              businesses innovate, operate and grow.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#services" className="gold-button">
                Explore our services <span aria-hidden="true">→</span>
              </a>
              <a href="#platforms" className="outline-button">
                Discover our platforms
              </a>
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

      <section id="about" className="bg-white py-28">
        <div className="container-width grid gap-14 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Who we are</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32] sm:text-5xl">
              Technology should move your business forward.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-[#687386]">
              Ephan Technologies is a technology company focused on
              creating digital products, software solutions and connected
              experiences. We bring ideas to life through thoughtful
              engineering, practical innovation and a commitment to
              quality.
            </p>
            <p className="mt-5 leading-8 text-[#687386]">
              From business websites and custom applications to integrated
              digital platforms, our focus is on building technology that
              delivers lasting value.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex font-semibold text-[#a77c2f] hover:text-[#101b32]"
            >
              Get to know us <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f5f6f8] py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">What we do</p>
            <h2 className="text-4xl font-semibold text-[#101b32] sm:text-5xl">
              Solutions designed around your ambitions.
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
                <a
                  href="#contact"
                  className="mt-7 inline-block text-sm font-semibold text-[#a77c2f] transition group-hover:text-[#d5a84b]"
                >
                  Enquire about this service →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="platforms" className="bg-white py-28">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="section-label mb-5">Our ecosystem</p>
              <h2 className="text-4xl font-semibold text-[#101b32] sm:text-5xl">
                Building beyond services.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-[#687386]">
              We are developing a growing portfolio of digital platforms
              and products designed to address real-world needs.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {platforms.map((platform, index) => (
              <article
                key={platform.name}
                className="border border-[#e5e7eb] p-8 transition hover:-translate-y-1 hover:border-[#d5a84b]"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a77c2f]">
                  {platform.category}
                </p>
                <div className="my-8 flex h-16 w-16 items-center justify-center bg-[#101b32] text-2xl font-bold text-[#d5a84b]">
                  {index === 0 ? "R" : index === 1 ? "T" : "+"}
                </div>
                <h3 className="text-xl font-semibold text-[#101b32]">
                  {platform.name}
                </h3>
                <p className="mt-4 leading-7 text-[#687386]">
                  {platform.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Let's create something meaningful</p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Have an idea? Let's build its future.
            </h2>
            <p className="mt-5 leading-8 text-white/60">
              Tell us about your business, your challenge or the solution
              you want to bring to life.
            </p>
          </div>
          <a href="#contact" className="gold-button shrink-0">
            Start a conversation →
          </a>
        </div>
      </section>

      <section id="contact" className="bg-[#f5f6f8] py-24">
        <div className="container-width grid gap-12 md:grid-cols-2">
          <div>
            <p className="section-label mb-5">Contact us</p>
            <h2 className="text-4xl font-semibold text-[#101b32] sm:text-5xl">
              Let's talk about what comes next.
            </h2>
            <p className="mt-6 max-w-md leading-8 text-[#687386]">
              Whether you are exploring an idea or planning a major
              digital project, we would be glad to hear from you.
            </p>
          </div>
          <div className="border border-[#e0e3e8] bg-white p-9">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#a77c2f]">
              Get in touch
            </p>
            <p className="mt-5 text-2xl font-semibold text-[#101b32]">
              Ephan Technologies
            </p>
            <p className="mt-3 leading-7 text-[#687386]">
              Nairobi, Kenya
            </p>
            <p className="mt-6 text-sm text-[#687386]">
              Email address to be confirmed before launch.
            </p>
            <a
              href="mailto:info@ephan.co.ke"
              className="mt-2 inline-block font-semibold text-[#a77c2f] hover:text-[#101b32]"
            >
              Contact Ephan →
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b1426] py-9 text-white">
        <div className="container-width flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="font-bold tracking-[0.16em]">EPHAN TECHNOLOGIES</p>
            <p className="mt-2 text-xs text-white/45">
              Building technology for a smarter future.
            </p>
          </div>
          <p className="text-xs text-white/45">
           © 2026 Ephan Technologies. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
