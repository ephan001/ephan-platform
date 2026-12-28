import Link from "next/link";

const categories = [
  {
    number: "01",
    title: "Company News",
    description:
      "Announcements, milestones and important updates from Ephan Technologies.",
  },
  {
    number: "02",
    title: "Product Updates",
    description:
      "News and development updates about our technology products and platforms.",
  },
  {
    number: "03",
    title: "Technology Insights",
    description:
      "Perspectives on software development, emerging technologies and digital innovation.",
  },
  {
    number: "04",
    title: "Guides & Resources",
    description:
      "Helpful educational content for businesses, organisations and people exploring technology.",
  },
];

export default function InsightsPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Insights & updates</p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Ideas, knowledge and perspectives on technology.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Discover company announcements, product updates, technology
            insights and useful resources from Ephan Technologies.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Explore our content</p>

            <h2 className="text-4xl font-semibold text-[#101b32]">
              Knowledge that moves technology forward.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              Our Insights section is designed to share useful information
              about our work, our products and the wider technology landscape.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {categories.map((category) => (
              <article
                key={category.number}
                className="border border-[#e5e7eb] p-8 transition hover:border-[#d5a84b]"
              >
                <p className="text-sm font-bold text-[#b68b3e]">
                  {category.number}
                </p>

                <h3 className="mt-6 text-2xl font-semibold text-[#101b32]">
                  {category.title}
                </h3>

                <p className="mt-4 leading-7 text-[#687386]">
                  {category.description}
                </p>

                <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-[#a77c2f]">
                  Content category
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width">
          <p className="section-label mb-5">Coming to Insights</p>

          <h2 className="max-w-2xl text-4xl font-semibold text-[#101b32]">
            More knowledge. More updates. More possibilities.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[#687386]">
            Articles, announcements and resources will be published here as
            our company, products and technology initiatives continue to grow.
          </p>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Explore Ephan</p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Discover what we are building.
            </h2>
          </div>

          <Link href="/platforms" className="gold-button shrink-0">
            Explore our platforms →
          </Link>
        </div>
      </section>
    </main>
  );
}