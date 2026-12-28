import Link from "next/link";

export default function WattMetricPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-28 text-white">
        <div className="container-width">
          <p className="section-label mb-5">
            An Ephan Technologies product
          </p>

          <div className="mb-8 flex h-20 w-20 items-center justify-center border border-[#d5a84b] text-4xl font-bold text-[#d5a84b]">
            W
          </div>

          <h1 className="text-5xl font-semibold sm:text-7xl">
            WattMetric
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            A technology product developed and owned by Ephan Technologies,
            forming part of our growing digital product ecosystem.
          </p>

          <p className="mt-8 inline-block border border-[#d5a84b]/40 px-5 py-3 text-sm font-semibold text-[#d5a84b]">
            Ephan-owned product
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width grid gap-12 md:grid-cols-2">
          <div>
            <p className="section-label mb-5">About WattMetric</p>
            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Developing our own technology products.
            </h2>
          </div>

          <div className="space-y-5 leading-8 text-[#687386]">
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

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width">
          <p className="section-label mb-5">Our product ecosystem</p>

          <h2 className="max-w-2xl text-4xl font-semibold text-[#101b32]">
            WattMetric is part of a bigger technology vision.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[#687386]">
            Ephan Technologies develops its own products while also delivering
            digital platforms and software solutions for clients.
          </p>

          <div className="mt-10">
            <Link href="/platforms" className="font-semibold text-[#a77c2f]">
              Explore our platforms and projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Ephan Technologies</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Interested in our technology?
            </h2>
          </div>

          <Link href="/contact" className="gold-button shrink-0">
            Contact us →
          </Link>
        </div>
      </section>
    </main>
  );
}