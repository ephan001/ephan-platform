import Link from "next/link";

const platforms = [
  {
    number: "01",
    name: "WattMetric",
    type: "Ephan Technologies product",
    description:
      "WattMetric is part of the Ephan Technologies product portfolio. We are developing it as one of our own technology products.",
    href: "/platforms/wattmetric",
    initial: "W",
    ownership: "Owned product",
  },
  {
    number: "02",
    name: "RBO Digital Platform",
    type: "Client project",
    description:
      "A digital platform developed for a client as part of Ephan Technologies' software and platform development work.",
    href: "/platforms/rbo",
    initial: "R",
    ownership: "Client platform",
  },
  {
    number: "03",
    name: "TawiHub",
    type: "Client project",
    description:
      "A client-facing digital platform developed as part of our expanding portfolio of technology projects.",
    href: "/platforms/tawihub",
    initial: "T",
    ownership: "Client platform",
  },
];

export default function PlatformsPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Our technology ecosystem</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Platforms and products creating digital possibilities.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Explore technology products developed by Ephan Technologies and
            digital platforms built through our client projects.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our portfolio of platforms</p>
            <h2 className="text-4xl font-semibold text-[#101b32]">
              Different projects. One commitment to useful technology.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Our ecosystem includes products we own and develop, alongside
              platforms created for clients. We identify these categories
              clearly to reflect the role of Ephan Technologies in each project.
            </p>
          </div>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.number}
                className="flex flex-col border border-[#e5e7eb] p-8 transition hover:-translate-y-1 hover:border-[#d5a84b]"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#a77c2f]">
                  {platform.type}
                </p>

                <div className="my-9 flex h-20 w-20 items-center justify-center bg-[#101b32] text-3xl font-bold text-[#d5a84b]">
                  {platform.initial}
                </div>

                <h2 className="text-2xl font-semibold text-[#101b32]">
                  {platform.name}
                </h2>

                <p className="mt-4 flex-1 leading-7 text-[#687386]">
                  {platform.description}
                </p>

                <div className="mt-8 border-t border-[#e5e7eb] pt-5">
                  <p className="text-xs font-semibold text-[#687386]">
                    {platform.ownership}
                  </p>

                  <Link
                    href={platform.href}
                    className="mt-5 inline-block text-sm font-bold text-[#a77c2f] hover:text-[#101b32]"
                  >
                    Explore platform →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Beyond our current portfolio</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Building the next generation of digital products.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#687386]">
              Our technology ecosystem will continue to evolve as we develop
              new products, undertake client projects and explore opportunities
              to solve practical challenges through software.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-block font-semibold text-[#a77c2f] hover:text-[#101b32]"
            >
              Explore our development services →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Have a platform idea?</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Let's turn your idea into technology.
            </h2>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Start a project →
          </Link>
        </div>
      </section>
    </main>
  );
}