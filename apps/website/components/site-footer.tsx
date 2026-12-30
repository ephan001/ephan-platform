
import Link from "next/link";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Platforms", href: "/platforms" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Downloads", href: "/downloads" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#081426] text-white">
      {/* Decorative brand accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#397bff]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#35d5e8]/[0.06] blur-3xl"
      />

      <div className="container-width relative">
        {/* Main footer */}
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.1fr] lg:gap-16">
          {/* Brand */}
          <div>
            <Link
              href="/"
              aria-label="Ephan Technologies home"
              className="group inline-flex items-center gap-3"
            >
              <span className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[#d5a84b]/60 bg-white/[0.04] text-xl font-bold text-[#d5a84b] transition group-hover:border-[#35d5e8] group-hover:text-[#35d5e8]">
                E
                <span className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#397bff] to-[#35d5e8]" />
              </span>

              <span>
                <span className="block text-lg font-extrabold tracking-[0.17em]">
                  EPHAN
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.29em] text-white/45">
                  TECHNOLOGIES
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm font-semibold leading-7 text-white/85">
              Building the right product for your vision.
            </p>

            <p className="mt-3 max-w-sm text-sm leading-7 text-white/50">
              We design and develop websites, software and digital platforms
              that turn ideas into practical technology.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#35d5e8]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
                Technology · Innovation · Delivery
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d5a84b]">
              Explore
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
              {exploreLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/55 transition-colors duration-200 hover:translate-x-1 hover:text-[#35d5e8]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Our focus */}
          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d5a84b]">
              What We Do
            </h2>

            <p className="mt-6 text-sm leading-7 text-white/55">
              We create and support digital solutions across software
              development, websites, web applications, mobile applications,
              desktop applications and ongoing technical maintenance.
            </p>

            <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.035] p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#35d5e8]">
                Our Location
              </p>
              <p className="mt-2 text-sm font-semibold text-white/85">
                Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-7 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © 2026 Ephan Technologies. All rights reserved.
          </p>

          <p className="tracking-wide">
            Building the right product for your vision.
          </p>
        </div>
      </div>
    </footer>
  );
}
