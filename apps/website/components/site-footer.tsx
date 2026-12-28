import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#0b1426] py-12 text-white">
      <div className="container-width">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="font-bold tracking-[0.16em]">
              EPHAN TECHNOLOGIES
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-7 text-white/50">
              Building technology for a smarter future through software,
              digital platforms and innovative solutions.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#d5a84b]">
              Explore
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-white/60">
              <Link href="/about" className="hover:text-[#d5a84b]">
                About
              </Link>
              <Link href="/services" className="hover:text-[#d5a84b]">
                Services
              </Link>
              <Link href="/platforms" className="hover:text-[#d5a84b]">
                Platforms
              </Link>
              <Link href="/portfolio" className="hover:text-[#d5a84b]">
                Portfolio
              </Link>
              <Link href="/insights" className="hover:text-[#d5a84b]">
                Insights
              </Link>
              <Link href="/downloads" className="hover:text-[#d5a84b]">
                Downloads
              </Link>
              <Link href="/contact" className="hover:text-[#d5a84b]">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-[#d5a84b]">
              Our Focus
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/60">
              Software development, web applications, websites, mobile
              applications, desktop applications and ongoing technical
              maintenance.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/40 sm:flex-row">
          <p>© 2026 Ephan Technologies. All rights reserved.</p>
          <p>Nairobi, Kenya</p>
        </div>
      </div>
    </footer>
  );
}