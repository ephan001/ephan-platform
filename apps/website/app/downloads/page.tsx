import Link from "next/link";

const platforms = [
  {
    number: "01",
    name: "Android",
    description:
      "Discover Ephan applications for Android smartphones and tablets.",
    availability: "Coming Soon",
    icon: "A",
  },
  {
    number: "02",
    name: "iOS",
    description:
      "Ephan applications for iPhone and iPad through Apple's ecosystem.",
    availability: "Coming Soon",
    icon: "i",
  },
  {
    number: "03",
    name: "Windows",
    description:
      "Desktop applications for supported Microsoft Windows devices.",
    availability: "Coming Soon",
    icon: "W",
  },
  {
    number: "04",
    name: "macOS",
    description:
      "Desktop applications designed for supported Apple Mac computers.",
    availability: "Coming Soon",
    icon: "M",
  },
  {
    number: "05",
    name: "Linux",
    description:
      "Desktop applications for supported Linux distributions.",
    availability: "Coming Soon",
    icon: "L",
  },
  {
    number: "06",
    name: "More platforms",
    description:
      "Additional operating systems and devices as our application ecosystem expands.",
    availability: "Future support",
    icon: "+",
  },
];

export default function DownloadsPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label mb-5">Ephan applications</p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-tight sm:text-6xl">
            Your Ephan experience, across devices.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
            Find official Ephan applications for mobile devices, computers
            and other supported platforms as our ecosystem grows.
          </p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label mb-5">Download centre</p>

            <h2 className="text-4xl font-semibold text-[#101b32]">
              One destination for Ephan applications.
            </h2>

            <p className="mt-5 leading-8 text-[#687386]">
              We intend to make our applications accessible across the major
              operating systems. Official download links will appear here
              when each application is ready for release.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.number}
                className="flex flex-col border border-[#e5e7eb] p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-[#101b32] text-2xl font-bold text-[#d5a84b]">
                  {platform.icon}
                </div>

                <h3 className="mt-7 text-xl font-semibold text-[#101b32]">
                  {platform.name}
                </h3>

                <p className="mt-3 flex-1 leading-7 text-[#687386]">
                  {platform.description}
                </p>

                <div className="mt-7 border-t border-[#e5e7eb] pt-5">
                  <span className="inline-block border border-[#d5a84b]/50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#a77c2f]">
                    {platform.availability}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f5f6f8] py-24">
        <div className="container-width grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="section-label mb-5">Official downloads</p>

            <h2 className="text-4xl font-semibold leading-tight text-[#101b32]">
              Your security matters.
            </h2>
          </div>

          <div>
            <p className="leading-8 text-[#687386]">
              Always obtain Ephan applications through official distribution
              channels linked from this website. We will publish verified
              installation instructions and release information when
              applications become available.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label mb-5">Discover our products</p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Explore the Ephan technology ecosystem.
            </h2>
          </div>

          <Link href="/platforms" className="gold-button shrink-0">
            Explore platforms →
          </Link>
        </div>
      </section>
    </main>
  );
}