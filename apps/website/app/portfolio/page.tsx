import Link from "next/link";

const projects = [
  {
    number: "01",
    name: "WattMetric",
    category: "Ephan-owned product",
    description:
      "An Ephan Technologies product forming part of our growing portfolio of independently developed technology products.",
    href: "/platforms/wattmetric",
    initial: "W",
  },
  {
    number: "02",
    name: "RBO Digital Platform",
    category: "Client project",
    description:
      "A digital platform developed for a client through our software development and digital solutions work.",
    href: "/platforms/rbo",
    initial: "R",
  },
  {
    number: "03",
    name: "TawiHub",
    category: "Client project",
    description:
      "A client platform included in our expanding portfolio of technology and software development projects.",
    href: "/platforms/tawihub",
    initial: "T",
  },
];

export default function PortfolioPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Our portfolio</p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Ideas developed into digital experiences.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Explore selected products and client projects that form part of
            Ephan Technologies' growing technology portfolio.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Selected work</p>

            <h2 className="text-4xl font-semibold text-[#101b32]">
              Products and projects.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              Our portfolio includes technology products developed under the
              Ephan Technologies brand and platforms developed for clients.
              Each project is presented according to our actual role.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="flex flex-col border border-[#e5e7eb] transition hover:-translate-y-1 hover:border-[#d5a84b]"
              >
                <div className="flex h-52 items-center justify-center bg-[#101b32]">
                  <span className="text-7xl font-bold text-[#d5a84b]">
                    {project.initial}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#a77c2f]">
                    {project.category}
                  </p>

                  <h3 className="mt-5 text-xl font-semibold text-[#101b32]">
                    {project.name}
                  </h3>

                  <p className="mt-4 flex-1 leading-7 text-[#687386]">
                    {project.description}
                  </p>

                  <Link
                    href={project.href}
                    className="mt-7 inline-block text-sm font-bold text-[#a77c2f] hover:text-[#101b32]"
                  >
                    View project →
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
            <p className="section-label mb-5">Our work philosophy</p>

            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Every project deserves the right solution.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#687386]">
              We believe good technology begins with understanding the
              requirements, the people who will use it and the problems it
              should solve. Our work focuses on practical development,
              thoughtful engineering and continuous improvement.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-block font-semibold text-[#a77c2f]"
            >
              Discover our services →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Your project could be next</p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Let's build something valuable together.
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