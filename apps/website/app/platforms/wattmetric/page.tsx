
import Link from "next/link";

const productPrinciples = [
  {
    number: "01",
    title: "Purposeful innovation",
    description:
      "Develop technology products around meaningful objectives and practical real-world needs.",
  },
  {
    number: "02",
    title: "Thoughtful engineering",
    description:
      "Build with attention to usability, reliability, maintainability and quality.",
  },
  {
    number: "03",
    title: "Continuous evolution",
    description:
      "Improve our products over time as technology advances and user requirements develop.",
  },
];

const productValues = [
  {
    title: "Ephan ownership",
    description:
      "WattMetric is developed and owned within the Ephan Technologies product ecosystem.",
  },
  {
    title: "Practical technology",
    description:
      "Our focus is on developing products with clear purposes and meaningful applications.",
  },
  {
    title: "Long-term development",
    description:
      "We approach product development as an ongoing process of refinement and improvement.",
  },
  {
    title: "Responsible innovation",
    description:
      "We aim to build technology thoughtfully, with consideration for its users and applications.",
  },
];

export default function WattMetricPage() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#081426] py-24 text-white sm:py-32">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#397bff]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#d5a84b]/10 blur-3xl" />

        <div className="container-width relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d5a84b]" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a84b]">
                An Ephan Technologies product
              </p>
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              WattMetric
              <span className="block text-[#d5a84b]">
                Built with purpose.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/65">
              An independently developed technology product within the Ephan
              Technologies ecosystem, reflecting our commitment to building
              practical and purposeful digital solutions.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="gold-button">
                Enquire about WattMetric →
              </Link>

              <Link
                href="/platforms"
                className="inline-flex items-center border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
              >
                Explore our platforms
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <span className="border border-[#d5a84b]/30 bg-[#d5a84b]/5 px-4 py-2 text-xs text-[#d5a84b]">
                Ephan-owned product
              </span>
              <span className="border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                Product development
              </span>
              <span className="border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                Digital innovation
              </span>
            </div>
          </div>

          {/* PRODUCT SHOWCASE */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-[#397bff]/20 to-[#d5a84b]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#10213a] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5a84b]/50 bg-[#d5a84b]/10 text-xl font-bold text-[#d5a84b]">
                    W
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      WattMetric
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      Ephan Technologies product
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#d5a84b]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#d5a84b]">
                  Ephan owned
                </span>
              </div>

              <div className="py-10">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Product ecosystem
                    </p>

                    <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                      Innovation in progress.
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#397bff]/15 text-2xl text-[#78a4ff]">
                    ◈
                  </div>
                </div>

                <p className="max-w-sm text-sm leading-7 text-white/55">
                  A technology product shaped by purposeful development,
                  thoughtful engineering and a commitment to continuous
                  improvement.
                </p>

                <div className="mt-9 space-y-3">
                  {[
                    "Product concept and direction",
                    "Technology development",
                    "Continuous product improvement",
                  ].map((item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#397bff]/15 text-xs font-semibold text-[#78a4ff]">
                        0{index + 1}
                      </span>

                      <span className="text-sm font-medium text-white/80">
                        {item}
                      </span>

                      <span className="ml-auto text-[#d5a84b]">✦</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs text-white/35">
                  Developed by Ephan Technologies
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#d5a84b]">
                  WATTMETRIC
                </span>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden rounded-xl border border-white/10 bg-[#142945] px-5 py-4 shadow-xl sm:block">
              <p className="text-xs text-white/40">Product ownership</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Ephan Technologies
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT WATTMETRIC */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-width grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label mb-5">About WattMetric</p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Developing our own technology products.
            </h2>

            <div className="mt-8 h-1 w-16 bg-[#d5a84b]" />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#687386]">
            <p>
              WattMetric is part of the Ephan Technologies product portfolio.
              It represents our commitment to creating and developing
              technology products under our own brand.
            </p>

            <p>
              We are building our product ecosystem with an emphasis on
              thoughtful development, practical technology and long-term
              improvement.
            </p>

            <p>
              More information about WattMetric, including its capabilities,
              availability and product updates, will be published as the
              product develops.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCT DEVELOPMENT */}
      <section className="bg-[#f5f8fc] py-24 sm:py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our product philosophy</p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Building technology with a long-term vision.
            </h2>

            <p className="mt-6 leading-8 text-[#687386]">
              We see product development as an ongoing journey of
              understanding, engineering, testing and improvement.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {productPrinciples.map((item) => (
              <div
                key={item.number}
                className="group border border-[#e1e7f0] bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-[#d5a84b]/60 hover:shadow-xl"
              >
                <span className="text-sm font-bold tracking-widest text-[#d5a84b]">
                  {item.number}
                </span>

                <h3 className="mt-7 text-2xl font-bold text-[#081426]">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#687386]">
                  {item.description}
                </p>

                <div className="mt-8 h-px w-full bg-[#e8edf4] transition group-hover:bg-[#d5a84b]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT ECOSYSTEM */}
      <section className="bg-white py-24">
        <div className="container-width">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-label mb-5">Our product ecosystem</p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#081426]">
                WattMetric is part of a bigger technology vision.
              </h2>

              <p className="mt-6 leading-8 text-[#687386]">
                Ephan Technologies develops its own products while also
                delivering digital platforms and software solutions for
                clients. Both areas reflect our commitment to practical
                technology and purposeful engineering.
              </p>

              <Link
                href="/platforms"
                className="mt-8 inline-flex font-semibold text-[#a77c2f] transition hover:text-[#081426]"
              >
                Explore our platforms and projects →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {productValues.map((item) => (
                <div
                  key={item.title}
                  className="border border-[#e6ebf2] p-6"
                >
                  <div className="mb-5 h-2 w-8 bg-[#d5a84b]" />

                  <h3 className="font-bold text-[#081426]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#687386]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="relative overflow-hidden bg-[#081426] py-20 text-white sm:py-24">
        <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#397bff]/10 blur-3xl" />

        <div className="container-width relative flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Ephan Technologies</p>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
              Interested in what we are building?
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-white/55">
              Get in touch to learn more about WattMetric and the technology
              products we are developing.
            </p>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Contact us →
          </Link>
        </div>
      </section>
    </main>
  );
}
