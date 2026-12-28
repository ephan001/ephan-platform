import Link from "next/link";

export default function TawiHubPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-28 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Client platform</p>

          <div className="mb-8 flex h-20 w-20 items-center justify-center border border-[#d5a84b] text-4xl font-bold text-[#d5a84b]">
            T
          </div>

          <h1 className="text-5xl font-semibold sm:text-7xl">
            TawiHub
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            A client digital platform developed as part of Ephan Technologies'
            growing portfolio of software and technology projects.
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
              Building digital platforms for real-world needs.
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-[#687386]">
            <p>
              TawiHub is presented in the Ephan Technologies portfolio as a
              client platform project.
            </p>

            <p>
              Through projects like TawiHub, we apply our software development
              capabilities to create digital solutions based on the
              requirements and objectives of the clients we work with.
            </p>

            <p>
              Additional information about the platform, its purpose and its
              capabilities will be published when approved for public
              presentation.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Our approach</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Every project begins with understanding.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#687386]">
              We aim to understand each client's goals, intended users and
              operational requirements before developing a suitable digital
              solution. Our focus is on thoughtful engineering and technology
              that can evolve with changing needs.
            </p>

            <Link
              href="/services"
              className="mt-8 inline-block font-semibold text-[#a77c2f]"
            >
              Explore our services →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Work with Ephan</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Have an idea for a digital platform?
            </h2>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Start a conversation →
          </Link>
        </div>
      </section>
    </main>
  );
}