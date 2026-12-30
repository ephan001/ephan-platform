
import Link from "next/link";

type InsightsCategoryPageProps = {
  number: string;
  title: string;
  description: string;
  introduction: string;
  topics: string[];
};

export default function InsightsCategoryPage({
  number,
  title,
  description,
  introduction,
  topics,
}: InsightsCategoryPageProps) {
  return (
    <main className="overflow-hidden bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#081426] px-6 py-20 text-white md:px-10 md:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#397BFF]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#35D5E8]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-[#35D5E8]"
          >
            <span aria-hidden="true">←</span>
            Back to Insights
          </Link>

          <div className="mt-14 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#35D5E8]">
                Insights / {title}
              </p>

              <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-[#D5A84B]">
                CATEGORY {number}
              </p>

              <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
                {title}
                <span className="text-[#D5A84B]">.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
                {description}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur md:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                  Ephan Editorial
                </span>
                <span className="rounded-full border border-[#35D5E8]/30 px-3 py-1 text-xs text-[#35D5E8]">
                  Knowledge & Updates
                </span>
              </div>

              <div className="py-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#397BFF]/15 text-2xl font-bold text-[#35D5E8]">
                  {number}
                </div>

                <h2 className="mt-7 text-2xl font-semibold">
                  Ideas. Information. Progress.
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  A dedicated space for relevant information, useful
                  perspectives and updates from Ephan Technologies.
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-5 text-xs text-white/40">
                <span>EPHAN TECHNOLOGIES</span>
                <span>Building with purpose</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#397BFF]">
              Explore this category
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-[#081426] md:text-4xl">
              Information that keeps you informed.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-slate-600">
              {introduction}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content collection */}
      <section className="border-y border-slate-200 bg-[#F5F8FC] px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#397BFF]">
                The collection
              </p>
              <h2 className="mt-3 text-3xl font-bold text-[#081426] md:text-4xl">
                Latest {title}
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-500">
              New content will appear here as it is prepared and published.
            </p>
          </div>

          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center md:px-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#397BFF]/10 text-2xl text-[#397BFF]">
              <span aria-hidden="true">✦</span>
            </div>

            <h3 className="mt-7 text-2xl font-bold text-[#081426]">
              Content is on its way.
            </h3>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-slate-500">
              We are preparing content for this category. Please check
              back as Ephan Technologies publishes new articles,
              announcements and resources.
            </p>

            <Link
              href="/insights"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#081426] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#102B50]"
            >
              Explore all insights
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 rounded-3xl bg-[#081426] p-8 text-white md:flex-row md:items-center md:p-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#35D5E8]">
              Stay connected
            </p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Have a question or an idea to discuss?
            </h2>
            <p className="mt-4 leading-7 text-white/60">
              Get in touch with Ephan Technologies to discuss your
              technology needs or explore a potential collaboration.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#397BFF] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Contact us
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
