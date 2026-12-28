import Link from "next/link";

const values = [
  {
    number: "01",
    title: "Innovation",
    description:
      "We explore better ways to use technology to solve problems and create new opportunities.",
  },
  {
    number: "02",
    title: "Quality",
    description:
      "We value thoughtful engineering, reliable systems and solutions built with care.",
  },
  {
    number: "03",
    title: "Practicality",
    description:
      "We focus on technology that addresses real needs and delivers meaningful value.",
  },
  {
    number: "04",
    title: "Growth",
    description:
      "We build with the future in mind, creating solutions that can evolve as organisations grow.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label mb-5">About Ephan Technologies</p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Technology built around ideas, people and possibilities.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            We are a technology company focused on designing, developing and
            supporting digital products and software solutions for businesses,
            organisations and individuals.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width grid gap-14 md:grid-cols-2">
          <div>
            <p className="section-label mb-5">Who we are</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Turning ideas into useful technology.
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-[#687386]">
            <p>
              Ephan Technologies is an emerging technology company building
              digital solutions for an increasingly connected world. Our work
              spans website development, web applications, mobile applications,
              desktop software and custom digital platforms.
            </p>
            <p>
              We also develop our own technology products while undertaking
              software and platform projects for clients. This allows us to
              combine product thinking with practical software development.
            </p>
            <p>
              Our focus is to create dependable, accessible and adaptable
              technology that helps people and organisations work more
              effectively.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Our purpose</p>
            <h2 className="text-4xl font-semibold text-[#101b32]">
              Making technology work for progress.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              We aim to develop technology that makes everyday processes
              simpler, improves access to digital services and gives businesses
              and organisations tools to achieve more.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="bg-[#101b32] p-9 text-white">
              <p className="text-sm font-bold uppercase tracking-widest text-[#d5a84b]">
                Our mission
              </p>
              <h3 className="mt-5 text-2xl font-semibold">
                To design and deliver meaningful technology solutions.
              </h3>
              <p className="mt-5 leading-7 text-white/60">
                We work to transform ideas and real-world needs into practical
                digital products, software and platforms.
              </p>
            </article>

            <article className="border border-[#e5e7eb] bg-white p-9">
              <p className="text-sm font-bold uppercase tracking-widest text-[#a77c2f]">
                Our vision
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-[#101b32]">
                To contribute to a smarter digital future.
              </h3>
              <p className="mt-5 leading-7 text-[#687386]">
                We aspire to grow into a trusted technology company recognised
                for useful products, dependable software and lasting digital
                value.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">What guides us</p>
            <h2 className="text-4xl font-semibold text-[#101b32]">
              The values behind our work.
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.number}
                className="border border-[#e5e7eb] p-7"
              >
                <p className="font-bold text-[#b68b3e]">{value.number}</p>
                <h3 className="mt-7 text-xl font-semibold text-[#101b32]">
                  {value.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#687386]">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-4">Work with us</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Have a digital idea to bring to life?
            </h2>
          </div>
          <Link href="/contact" className="gold-button shrink-0">
            Contact Ephan →
          </Link>
        </div>
      </section>
    </main>
  );
}