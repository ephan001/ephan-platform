
"use client";

import Link from "next/link";
import { useRef } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Platforms", href: "/platforms" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Insights", href: "/insights" },
  { label: "Downloads", href: "/downloads" },
  { label: "FAQ", href: "/faq" },
];

export default function SiteHeader() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  function closeMobileMenu() {
    if (mobileMenuRef.current) {
      mobileMenuRef.current.open = false;
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#081426]/95 text-white shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="container-width flex min-h-[84px] items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Ephan Technologies home"
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#d5a84b]/70 bg-white/[0.04] text-xl font-bold text-[#d5a84b] transition duration-300 group-hover:border-[#35d5e8] group-hover:text-[#35d5e8]">
            E
            <span className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-[#397bff] to-[#35d5e8]" />
          </span>

          <span>
            <span className="block text-[17px] font-extrabold tracking-[0.17em] text-white">
              EPHAN
            </span>
            <span className="mt-0.5 block text-[9px] font-semibold tracking-[0.29em] text-white/55">
              TECHNOLOGIES
            </span>
          </span>
        </Link>

        {/* Desktop navigation: visible from 1280px */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 xl:flex xl:gap-5"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative py-2 text-[12px] font-medium text-white/70 transition-colors duration-200 hover:text-white xl:text-[13px]"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full bg-[#397bff] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop contact button: visible from 1280px */}
        <Link
          href="/contact"
          className="hidden shrink-0 items-center gap-2 rounded-lg bg-[#397bff] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/20 transition duration-300 hover:-translate-y-0.5 hover:bg-[#2868eb] hover:shadow-blue-500/20 xl:inline-flex"
        >
          Let's Talk
          <span aria-hidden="true">↗</span>
        </Link>

        {/* Mobile and tablet navigation: below 1280px */}
        <details ref={mobileMenuRef} className="group relative xl:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition hover:border-[#397bff]/60 hover:bg-white/[0.08] [&::-webkit-details-marker]:hidden">
            Menu
            <span className="flex w-4 flex-col gap-[5px]" aria-hidden="true">
              <span className="h-[2px] w-4 rounded-full bg-[#35d5e8]" />
              <span className="h-[2px] w-3 rounded-full bg-white transition-all group-open:w-4" />
            </span>
          </summary>

          <nav
            aria-label="Mobile navigation"
            onClick={closeMobileMenu}
            className="absolute right-0 top-full mt-4 flex w-[min(320px,calc(100vw-36px))] flex-col rounded-xl border border-white/10 bg-[#0c1d35] p-4 shadow-2xl shadow-black/30"
          >
            <div className="mb-3 border-b border-white/10 px-3 pb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#35d5e8]">
                Explore Ephan
              </p>
            </div>

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg border-b border-white/[0.06] px-3 py-3 text-sm font-medium text-white/75 transition hover:bg-white/[0.05] hover:text-[#35d5e8]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#397bff] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#2868eb]"
            >
              Let's Talk
              <span aria-hidden="true">↗</span>
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
