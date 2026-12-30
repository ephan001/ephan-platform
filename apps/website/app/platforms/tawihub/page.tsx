
import Link from "next/link";

const projectPrinciples = [
  {
    number: "01",
    title: "Understand",
    description:
      "Establish the client's objectives, intended users and operational requirements before development begins.",
  },
  {
    number: "02",
    title: "Develop",
    description:
      "Translate agreed requirements into a practical digital solution through thoughtful software engineering.",
  },
  {
    number: "03",
    title: "Evolve",
    description:
      "Allow room for future improvements as user needs, project objectives and technology requirements change.",
  },
];

const developmentValues = [
  {
    title: "Purposeful development",
    description:
      "Technology guided by clearly understood objectives and project requirements.",
  },
  {
    title: "User consideration",
    description:
      "Attention to the people who will interact with and benefit from the solution.",
  },
  {
    title: "Dependable engineering",
    description:
      "A focus on maintainable, reliable and thoughtfully developed technology.",
  },
  {
    title: "Future improvement",
    description:
      "Solutions designed with consideration for changing needs and future development.",
  },
];

export default function TawiHubPage() {
  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#081426] py-24 text-white sm:py-32">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#397bff]/10 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-[#d5a84b]/10 blur-3xl" />

        <div className="container-width relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d5a84b]" />
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5a84b]">
                Client project · Digital platform
              </p>
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              TawiHub
              <span className="block text-[#d5a84b]">Digital Platform.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/65">
              A client digital platform included in the Ephan Technologies
              portfolio, reflecting our work in developing software and
              technology solutions around real project requirements.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="gold-button">
                Start a conversation →
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
              >
                Explore portfolio
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              <span className="border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                Client project
              </span>
              <span className="border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                Software development
              </span>
              <span className="border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70">
                Digital solutions
              </span>
            </div>
          </div>

          {/* PLATFORM SHOWCASE */}
          <div className="relative">
            <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-[#397bff]/15 to-[#d5a84b]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#10213a] p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#d5a84b]/50 bg-[#d5a84b]/10 text-xl font-bold text-[#d5a84b]">
                    T
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-white">
                      TawiHub
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      Digital platform showcase
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[#d5a84b]/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#d5a84b]">
                  Client project
                </span>
              </div>

              <div className="py-10">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Digital development
                    </p>

                    <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                      Ideas into technology.
                    </h2>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#397bff]/15 text-2xl text-[#78a4ff]">
                    ◈
                  </div>
                </div>

                <p className="max-w-sm text-sm leading-7 text-white/55">
                  A thoughtful development process starts with understanding
                  the purpose of a platform and the needs it is expected to
                  serve.
                </p>

                <div className="mt-9 space-y-3">
                  {[
                    "Understand project objectives",
                    "Develop the agreed solution",
                    "Plan for future improvements",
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
                  Ephan Technologies portfolio
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#d5a84b]">
                  TAWIHUB
                </span>
              </div>
            </div>

            <div className="absolute -bottom-7 -left-5 hidden rounded-xl border border-white/10 bg-[#142945] px-5 py-4 shadow-xl sm:block">
              <p className="text-xs text-white/40">Project classification</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Client-developed solution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-width grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="section-label mb-5">About the project</p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Building digital platforms for real-world needs.
            </h2>

            <div className="mt-8 h-1 w-16 bg-[#d5a84b]" />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#687386]">
            <p>
              TawiHub is presented in the Ephan Technologies portfolio as a
              client digital platform project. It forms part of our broader
              work in software development and digital solutions.
            </p>

            <p>
              Through projects like TawiHub, we apply our development
              capabilities to create solutions based on the requirements,
              priorities and objectives of the clients we work with.
            </p>

            <p>
              Further information about the platform, its purpose and its
              capabilities will be published when approved for public
              presentation.
            </p>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT APPROACH */}
      <section className="bg-[#f5f8fc] py-24 sm:py-28">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our development approach</p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#081426] sm:text-5xl">
              Every successful project begins with understanding.
            </h2>

            <p className="mt-6 leading-8 text-[#687386]">
              We consider the client's goals, intended users and operational
              requirements before developing a suitable digital solution.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {projectPrinciples.map((item) => (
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

      {/* DEVELOPMENT VALUES */}
      <section className="bg-white py-24">
        <div className="container-width">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="section-label mb-5">The Ephan approach</p>

              <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#081426]">
                Thoughtful engineering. Technology with purpose.
              </h2>

              <p className="mt-6 leading-8 text-[#687386]">
                Our approach is centred on delivering technology that is
                practical, maintainable and aligned with the needs of the
                people and organisations it serves.
              </p>

              <Link
                href="/services"
                className="mt-8 inline-flex font-semibold text-[#a77c2f] transition hover:text-[#081426]"
              >
                Explore our development services →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {developmentValues.map((item) => (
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
            <p className="section-label mb-5">Work with Ephan</p>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl">
              Have an idea for a digital platform?
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-white/55">
              Tell us what you are planning. Let's explore how we can develop
              the right digital solution for your vision.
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
