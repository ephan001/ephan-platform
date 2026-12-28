import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Platforms", href: "/platforms" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Downloads", href: "/downloads" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#101b32]/95 text-white backdrop-blur">
      <div className="container-width flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center border border-[#d5a84b] text-lg font-bold text-[#d5a84b]">
            E
          </span>

          <span>
            <span className="block text-lg font-bold tracking-[0.16em]">
              EPHAN
            </span>
            <span className="block text-[9px] tracking-[0.28em] text-white/60">
              TECHNOLOGIES
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-white/75 transition hover:text-[#d5a84b]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="gold-button hidden shrink-0 sm:inline-flex"
        >
          Let's Talk
        </Link>

        <details className="group relative lg:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-2 border border-white/20 px-4 py-3 text-sm font-semibold">
            Menu
            <span aria-hidden="true">☰</span>
          </summary>

          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-full mt-3 flex w-64 flex-col border border-white/10 bg-[#101b32] p-4 shadow-xl"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-white/10 px-3 py-3 text-sm text-white/80 transition hover:text-[#d5a84b]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="mt-4 bg-[#d5a84b] px-4 py-3 text-center text-sm font-bold text-[#101b32]"
            >
              Let's Talk
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}