import Link from "next/link";

export default function RBOPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-28 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Client platform</p>

          <div className="mb-8 flex h-20 w-20 items-center justify-center border border-[#d5a84b] text-4xl font-bold text-[#d5a84b]">
            R
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold sm:text-7xl">
            RBO Digital Platform
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            A client digital platform developed as part of Ephan Technologies'
            software development and digital solutions work.
          </p>

          <p className="mt-8 inline-block border border-[#d5a84b]/40 px-5 py-3 text-sm font-semibold text-[#d5a84b]">
            Client project
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width grid gap-12 md:grid-cols-2">
          <div>
            <p className="section-label mb-5">About the project</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Digital solutions developed around client needs.
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-[#687386]">
            <p>
              RBO Digital Platform is included in the Ephan Technologies
              portfolio as a client project.
            </p>

            <p>
              Our work on client platforms reflects our commitment to
              understanding project requirements and developing technology
              solutions that support the intended objectives.
            </p>

            <p>
              Further project information and details about the platform will
              be published when approved for public presentation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width">
          <p className="section-label mb-5">Our development approach</p>

          <h2 className="max-w-2xl text-4xl font-semibold text-[#101b32]">
            Technology shaped by real requirements.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[#687386]">
            We approach client projects by understanding their needs, planning
            suitable solutions and developing software with attention to
            usability, reliability and future improvement.
          </p>

          <Link
            href="/services"
            className="mt-8 inline-block font-semibold text-[#a77c2f]"
          >
            Explore our development services →
          </Link>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Have a project in mind?</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Let's develop your digital solution.
            </h2>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Discuss a project →
          </Link>
        </div>
      </section>
    </main>
  );
}