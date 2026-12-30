
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Software & App Downloads | Ephan Technologies Kenya",
  description:
    "Explore the Ephan Technologies download centre for Android, iOS, Windows, macOS and Linux applications. Find platform information, official release updates and installation guidance.",

  alternates: {
    canonical: "/downloads",
  },

  openGraph: {
    title: "Software & App Downloads | Ephan Technologies",
    description:
      "Discover Ephan Technologies applications, supported operating systems, official distribution channels and installation guidance.",
    url: "/downloads",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Software & App Downloads | Ephan Technologies",
    description:
      "Explore Ephan applications for Android, iOS, Windows, macOS and Linux, with official release information and installation guidance.",
  },
};

const platforms = [
  {
    number: "01",
    name: "Android",
    description:
      "Discover Ephan mobile applications for supported Android smartphones and tablets.",
    status: "Coming Soon",
    logo: "https://cdn.simpleicons.org/android/3DDC84",
    type: "Mobile",
  },
  {
    number: "02",
    name: "iOS",
    description:
      "Explore Ephan applications designed for supported iPhone and iPad devices.",
    status: "Coming Soon",
    logo: "https://cdn.simpleicons.org/apple/FFFFFF",
    type: "Mobile",
  },
  {
    number: "03",
    name: "Windows",
    description:
      "Access Ephan desktop applications for supported Microsoft Windows computers.",
    status: "Coming Soon",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg",
    type: "Desktop",
  },
  {
    number: "04",
    name: "macOS",
    description:
      "Discover desktop applications developed for supported Apple Mac computers.",
    status: "Coming Soon",
    logo: "https://cdn.simpleicons.org/apple/FFFFFF",
    type: "Desktop",
  },
  {
    number: "05",
    name: "Linux",
    description:
      "Explore applications for supported Linux distributions and environments.",
    status: "Coming Soon",
    logo: "https://cdn.simpleicons.org/linux/FCC624",
    type: "Desktop",
  },
  {
    number: "06",
    name: "More platforms",
    description:
      "Additional devices and operating systems as our application ecosystem expands.",
    status: "Future Support",
    logo: null,
    type: "Expanding",
  },
];

const installationSteps = [
  {
    number: "01",
    title: "Choose your platform",
    description:
      "Identify the operating system and device you want to use.",
  },
  {
    number: "02",
    title: "Review the application",
    description:
      "Check its requirements, version information and installation guidance.",
  },
  {
    number: "03",
    title: "Download and install",
    description:
      "Use the official distribution link and follow the installation instructions.",
  },
];

function PlatformLogo({
  logo,
  name,
}: {
  logo: string | null;
  name: string;
}) {
  if (!logo) {
    return (
      <span
        aria-hidden="true"
        className="text-4xl font-light text-[#D5A84B]"
      >
        +
      </span>
    );
  }

  return (
    <Image
      src={logo}
      alt={`${name} official logo`}
      width={40}
      height={40}
      unoptimized
      className="h-9 w-9 object-contain"
    />
  );
}

export default function DownloadsPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="dark-gradient relative overflow-hidden py-20 text-white sm:py-28 lg:py-32">
        <div className="container-width relative z-10">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="max-w-3xl">
              <p className="section-label mb-6">
                Ephan Download Centre
              </p>

              <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Technology that moves with you.{" "}
                <span className="gold-text">
                  Across your devices.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                Discover official Ephan applications, explore supported
                platforms and access installation resources from one
                central destination.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#available-platforms"
                  className="primary-button"
                >
                  Explore platforms
                </Link>

                <Link
                  href="/platforms"
                  className="secondary-button"
                >
                  Discover our products
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/15 pt-7 text-sm text-white/55">
                <span>Official releases</span>
                <span>Platform information</span>
                <span>Installation guidance</span>
              </div>
            </div>

            {/* Illustrative download interface */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-8 rounded-full bg-[#397BFF]/15 blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0D2039] shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
                      Ephan Technologies
                    </p>
                    <p className="mt-1 font-semibold">
                      Application Centre
                    </p>
                  </div>

                  <div className="rounded-full border border-[#35D5E8]/30 bg-[#35D5E8]/10 px-3 py-1.5 text-xs text-[#35D5E8]">
                    Preview
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="rounded-2xl border border-white/10 bg-[#081426] p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-widest text-white/40">
                        Platform selection
                      </span>
                      <span className="text-xs text-[#35D5E8]">
                        06 categories
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {platforms.map((platform) => (
                        <div
                          key={platform.number}
                          className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-center transition hover:border-[#397BFF]/50"
                        >
                          <div className="mx-auto flex h-10 w-10 items-center justify-center">
                            <PlatformLogo
                              logo={platform.logo}
                              name={platform.name}
                            />
                          </div>

                          <p className="mt-3 text-xs font-medium text-white/80">
                            {platform.name}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#397BFF]/20 text-2xl text-[#35D5E8]">
                        ↓
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-semibold">
                          Official applications
                        </p>
                        <p className="mt-1 text-xs text-white/45">
                          Release information and verified links
                        </p>
                      </div>

                      <span className="rounded-full bg-[#D5A84B]/10 px-3 py-1 text-[10px] font-semibold text-[#D5A84B]">
                        Coming Soon
                      </span>
                    </div>

                    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#397BFF] to-[#35D5E8]" />
                    </div>

                    <p className="mt-3 text-xs text-white/35">
                      Illustrative interface — not a live download service.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs text-white/35">
                  <span>EPHAN DOWNLOAD CENTRE</span>
                  <span>Building with purpose</span>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-5 hidden rounded-2xl border border-white/10 bg-[#102B50] p-4 shadow-xl sm:block">
                <p className="text-xs text-white/45">
                  Distribution
                </p>
                <p className="mt-1 text-sm font-semibold text-[#35D5E8]">
                  Official channels
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-cyan-300/10" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-blue-400/15" />
      </section>

      {/* Platforms */}
      <section
        id="available-platforms"
        className="bg-white py-24 sm:py-28"
      >
        <div className="container-width">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="section-label mb-5">
                Supported platforms
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#081426] sm:text-5xl">
                One ecosystem. Multiple ways to connect.
              </h2>
            </div>

            <p className="leading-8 text-[#687386]">
              We aim to make our applications accessible across the
              devices people use every day. Explore the intended
              application environments and their current release status.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <article
                key={platform.number}
                className="surface-card group flex flex-col p-8 transition duration-300 hover:-translate-y-1 hover:border-[#397BFF]/40 hover:shadow-xl"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#102B50] transition duration-300 group-hover:bg-[#102B50]/95">
                    <PlatformLogo
                      logo={platform.logo}
                      name={platform.name}
                    />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-[#a0a9b7]">
                    {platform.number}
                  </span>
                </div>

                <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-[#397BFF]">
                  {platform.type}
                </p>

                <h3 className="mt-3 text-2xl font-semibold text-[#081426]">
                  {platform.name}
                </h3>

                <p className="mt-4 flex-1 leading-8 text-[#687386]">
                  {platform.description}
                </p>

                <div className="mt-8 border-t border-[#e8edf3] pt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#D5A84B]/40 bg-[#D5A84B]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#94702f]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D5A84B]" />
                    {platform.status}
                  </span>

                  <p className="mt-4 text-xs leading-6 text-[#8b96a7]">
                    Official download links will be published here
                    when available.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Installation process */}
      <section className="bg-[#081426] py-24 text-white sm:py-28">
        <div className="container-width">
          <div className="max-w-3xl">
            <p className="section-label mb-5">
              Getting started
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              A straightforward path to getting started.
            </h2>

            <p className="mt-6 leading-8 text-white/60">
              When applications become available, the download centre
              will provide the relevant information to help users
              identify, obtain and install the correct software.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {installationSteps.map((step) => (
              <div
                key={step.number}
                className="border-t border-white/15 pt-7"
              >
                <p className="text-sm font-semibold tracking-widest text-[#D5A84B]">
                  STEP {step.number}
                </p>

                <h3 className="mt-6 text-2xl font-semibold">
                  {step.title}
                </h3>

                <p className="mt-4 leading-8 text-white/55">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security */}
      <section className="bg-[#F5F8FC] py-24 sm:py-28">
        <div className="container-width">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="section-label mb-5">
                Safety &amp; authenticity
              </p>

              <h2 className="text-4xl font-semibold tracking-tight text-[#081426] sm:text-5xl">
                Download with confidence.
              </h2>

              <p className="mt-6 leading-8 text-[#687386]">
                Your security matters. Ephan applications will be
                distributed through official channels, with verified
                download links and relevant installation guidance.
              </p>
            </div>

            <div className="surface-card p-8 sm:p-10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#102B50] text-white">
                <span className="text-2xl">✓</span>
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-[#081426]">
                Official distribution
              </h3>

              <p className="mt-4 leading-8 text-[#687386]">
                Always use download links published on the official
                Ephan website or through distribution channels
                explicitly identified by Ephan Technologies.
              </p>

              <div className="mt-7 border-t border-[#e8edf3] pt-6">
                <p className="text-sm leading-7 text-[#526075]">
                  Check application requirements, supported devices
                  and installation instructions before installing
                  any software.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="dark-gradient py-20 text-white sm:py-24">
        <div className="container-width">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="section-label mb-5">
                Explore Ephan Technologies
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Building the right product for your vision.
              </h2>

              <p className="mt-5 leading-8 text-white/65">
                Discover the platforms and digital solutions we
                develop for individuals, businesses and organisations.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-4">
              <Link href="/platforms" className="primary-button">
                Explore platforms
              </Link>

              <Link href="/contact" className="secondary-button">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
