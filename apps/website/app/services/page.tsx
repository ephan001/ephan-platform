
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Website, App & Software Development Services in Kenya",
  description:
    "Explore Ephan Technologies services in Kenya: website design and development from KES 50,000, website redesign, web applications, mobile apps, desktop software, custom software development, domain advisory, hosting assistance and ongoing maintenance.",

  alternates: {
    canonical: "/services",
  },

  openGraph: {
    title: "Website, App & Software Development Services | Ephan Technologies",
    description:
      "Discover professional website development, web and mobile applications, desktop software, custom software, website maintenance, domain advisory and hosting assistance from Ephan Technologies.",
    url: "/services",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Website, App & Software Development Services | Ephan Technologies",
    description:
      "Explore Ephan Technologies website development, software engineering, mobile applications, maintenance, domain advisory and hosting services in Kenya.",
  },
};

const developmentServices = [
  {
    number: "01",
    title: "Website Design and Development",
    description:
      "Professional, responsive websites for individuals, professionals, businesses, schools, churches, institutions and organisations. We create websites that establish your online presence, communicate your identity and connect you with your audience.",
    price: "From KES 50,000",
    priceNote: "Domain registration and hosting are quoted separately.",
    features: [
      "Up to 5 standard website pages",
      "Professional UI/UX design",
      "Mobile, tablet and desktop responsiveness",
      "Contact forms and social media integration",
      "Basic search engine optimisation (SEO)",
      "Performance and security configuration",
      "Website testing and deployment",
      "Basic website management guidance",
      "30 days of initial post-launch support",
    ],
    href: "/contact?service=website-development&package=starter#enquiry-form",
    cta: "Get Started",
  },
  {
    number: "02",
    title: "Website Redesign",
    description:
      "Transform an existing website with a refreshed visual identity, improved user experience, better navigation and a modern responsive design.",
    price: "Request a Custom Quote",
    priceNote:
      "Pricing depends on the existing website, its size and the required improvements.",
    features: [
      "Existing website assessment",
      "Modern visual redesign",
      "Improved UI/UX and navigation",
      "Mobile and tablet responsiveness",
      "Content layout improvements",
      "Performance and basic SEO review",
      "Website testing and deployment",
      "Retention of an existing domain where possible",
    ],
    href: "/contact?service=website-redesign&package=custom-quote#enquiry-form",
    cta: "Request a Redesign Quote",
  },
  {
    number: "03",
    title: "Web Application Development",
    description:
      "Interactive web-based systems that help individuals, businesses and institutions manage information, operations and digital services.",
    price: "Request a Custom Quote",
    features: [
      "Business and management systems",
      "Customer and employee portals",
      "School and church management systems",
      "Booking and appointment platforms",
      "Inventory and information management",
      "Custom dashboards and integrations",
      "UI/UX design based on project complexity",
    ],
    href: "/contact?service=web-application-development&package=custom-quote#enquiry-form",
    cta: "Discuss Your Application",
  },
  {
    number: "04",
    title: "Mobile Application Development",
    description:
      "Mobile applications designed to deliver useful digital experiences across smartphones and tablets.",
    price: "Request a Custom Quote",
    features: [
      "Android application development",
      "iOS application development",
      "Cross-platform applications",
      "Business and customer-facing applications",
      "API and backend integrations",
      "UI/UX design and usability planning",
      "Testing and deployment support",
    ],
    href: "/contact?service=mobile-application-development&package=custom-quote#enquiry-form",
    cta: "Discuss Your Mobile App",
  },
  {
    number: "05",
    title: "Desktop Application Development",
    description:
      "Dedicated desktop software for individuals, businesses and institutions with specialised operational and productivity needs.",
    price: "Request a Custom Quote",
    features: [
      "Windows applications",
      "macOS applications",
      "Linux applications",
      "Business and productivity software",
      "Data management and reporting tools",
      "UI/UX design for desktop environments",
      "Testing and deployment support",
    ],
    href: "/contact?service=desktop-application-development&package=custom-quote#enquiry-form",
    cta: "Discuss Your Desktop App",
  },
  {
    number: "06",
    title: "Custom Software Development",
    description:
      "Purpose-built software designed around your unique requirements, workflows, operational processes and organisational objectives.",
    price: "Request a Custom Quote",
    features: [
      "Business process automation",
      "Enterprise and organisational software",
      "Internal tools and dashboards",
      "Data management and reporting systems",
      "API development and system integrations",
      "Custom interfaces and user experiences",
      "Software testing and deployment",
    ],
    href: "/contact?service=custom-software-development&package=custom-quote#enquiry-form",
    cta: "Discuss Your Software",
  },
  {
    number: "07",
    title: "Domain Advisory and Hosting",
    description:
      "Practical guidance and assistance to help you choose, register, configure and manage your domain and website hosting.",
    price: "Request a Quote",
    features: [
      "Domain name selection and advisory",
      "Domain registration assistance",
      "Domain renewal guidance",
      "Hosting plan recommendations",
      "Hosting account setup assistance",
      "Domain and DNS configuration",
      "SSL configuration where supported",
      "Website migration assistance",
    ],
    href: "/contact?service=domain-hosting&package=custom-quote#enquiry-form",
    cta: "Get Domain and Hosting Assistance",
  },
];

const maintenanceServices = [
  {
    title: "Website Maintenance",
    slug: "website-maintenance",
    description:
      "Website updates, content changes, security checks, backups and performance improvements.",
  },
  {
    title: "Web Application Maintenance",
    slug: "web-application-maintenance",
    description:
      "Application monitoring, bug fixes, feature improvements and technical updates.",
  },
  {
    title: "Mobile Application Maintenance",
    slug: "mobile-application-maintenance",
    description:
      "Application updates, compatibility improvements, troubleshooting and ongoing support.",
  },
  {
    title: "Desktop Software Maintenance",
    slug: "desktop-software-maintenance",
    description:
      "Software upgrades, bug fixes, compatibility updates and operational improvements.",
  },
  {
    title: "Custom Software Maintenance",
    slug: "custom-software-maintenance",
    description:
      "Ongoing improvements, system optimisation, troubleshooting and technical support.",
  },
  {
    title: "Technical Support",
    slug: "technical-support",
    description:
      "Technical assessments, troubleshooting, database support and assistance with third-party systems.",
  },
];

const projectStages = [
  { number: "01", name: "Discovery", detail: "Understand the idea" },
  { number: "02", name: "Design", detail: "Plan the experience" },
  { number: "03", name: "Development", detail: "Build the solution" },
  { number: "04", name: "Delivery", detail: "Test and launch" },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Hero */}
      <section className="dark-gradient relative overflow-hidden py-20 text-white md:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#397bff]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#35d5e8]/10 blur-3xl" />

        <div className="container-width relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
            {/* Hero content */}
            <div className="max-w-2xl">
              <p className="section-label">Our Services</p>

              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
                Building the right product{" "}
                <span className="gold-text">
                  for your vision.
                </span>
              </h1>

              <p className="mt-6 text-lg leading-8 text-white/70">
                From professional websites to advanced applications and
                purpose-built software, we design and develop practical
                technology solutions for individuals, professionals,
                businesses, institutions and communities.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/contact#enquiry-form"
                  className="gold-button"
                >
                  Discuss Your Project
                </Link>

                <a
                  href="#development-services"
                  className="secondary-button border-white/20 text-white hover:bg-white/10"
                >
                  Explore Our Services
                </a>
              </div>

              <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-7">
                <div>
                  <p className="text-2xl font-bold text-white">01</p>
                  <p className="mt-1 text-xs leading-5 text-white/50">
                    Understand your needs
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">02</p>
                  <p className="mt-1 text-xs leading-5 text-white/50">
                    Develop the solution
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">03</p>
                  <p className="mt-1 text-xs leading-5 text-white/50">
                    Deliver with care
                  </p>
                </div>
              </div>
            </div>

            {/* Project development visual */}
            <div className="relative mx-auto w-full max-w-[580px]">
              <div className="absolute -inset-5 rounded-[2rem] bg-[#397bff]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0c1b30] shadow-2xl shadow-black/40">
                {/* Workspace header */}
                <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.035] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#397bff]/20 text-sm font-bold text-[#8eb5ff]">
                      E
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Project workspace
                      </p>
                      <p className="text-[10px] text-white/40">
                        Illustrative project workflow
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-[#35d5e8]/20 bg-[#35d5e8]/10 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#35d5e8]" />
                    <span className="text-[10px] font-medium text-[#8ceaf2]">
                      Development process
                    </span>
                  </div>
                </div>

                <div className="grid gap-0 sm:grid-cols-[0.88fr_1.12fr]">
                  {/* Project brief and stages */}
                  <div className="border-b border-white/10 p-5 sm:border-b-0 sm:border-r">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8ca0ba]">
                      Project brief
                    </p>

                    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-white/40">
                          PROJECT TYPE
                        </span>
                        <span className="rounded-md bg-[#397bff]/15 px-2 py-1 text-[9px] font-semibold text-[#9dbdff]">
                          Web platform
                        </span>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold text-white">
                        Business Portal
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-white/50">
                        A sample digital platform for managing information,
                        services and customer interactions.
                      </p>

                      <div className="mt-5 space-y-3">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-white/40">Interface</span>
                          <span className="text-white/70">Responsive</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-full rounded-full bg-[#397bff]" />
                        </div>

                        <div className="flex items-center justify-between text-[10px]">
                          <span className="text-white/40">Experience</span>
                          <span className="text-white/70">User-focused</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div className="h-full w-4/5 rounded-full bg-[#35d5e8]" />
                        </div>
                      </div>
                    </div>

                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8ca0ba]">
                      Development stages
                    </p>

                    <div className="mt-4 space-y-4">
                      {projectStages.map((stage, index) => (
                        <div
                          key={stage.number}
                          className="group flex items-center gap-3"
                        >
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[10px] font-bold text-[#8eb5ff] transition group-hover:border-[#397bff]/50 group-hover:bg-[#397bff]/15">
                            {stage.number}
                          </div>

                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-white/85">
                              {stage.name}
                            </p>
                            <p className="mt-0.5 text-[10px] text-white/40">
                              {stage.detail}
                            </p>
                          </div>

                          {index === 0 && (
                            <span className="h-1.5 w-1.5 rounded-full bg-[#35d5e8]" />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Product preview */}
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8ca0ba]">
                        Product preview
                      </p>
                      <span className="text-[10px] text-white/35">
                        Sample interface
                      </span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#f5f8fc]">
                      {/* Browser controls */}
                      <div className="flex items-center gap-1.5 border-b border-[#e5eaf1] bg-white px-3 py-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#f28b82]" />
                        <span className="h-2 w-2 rounded-full bg-[#fbbc04]" />
                        <span className="h-2 w-2 rounded-full bg-[#81c995]" />
                        <div className="ml-3 flex-1 rounded-md bg-[#f1f4f8] px-3 py-1 text-[8px] text-[#8993a3]">
                          example-project.co.ke
                        </div>
                      </div>

                      {/* Sample website */}
                      <div className="p-4 text-[#102b50]">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#102b50] text-[9px] font-bold text-white">
                              B
                            </div>
                            <span className="text-[10px] font-bold">
                              BUSINESS PORTAL
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <span className="h-1.5 w-5 rounded bg-[#dce3ed]" />
                            <span className="h-1.5 w-5 rounded bg-[#dce3ed]" />
                            <span className="h-1.5 w-5 rounded bg-[#dce3ed]" />
                          </div>
                        </div>

                        <div className="mt-5 rounded-lg bg-[#eaf1fb] p-4">
                          <span className="text-[8px] font-bold uppercase tracking-widest text-[#397bff]">
                            A sample digital experience
                          </span>
                          <h3 className="mt-2 max-w-[210px] text-xl font-bold leading-tight">
                            Better ways to connect and grow.
                          </h3>
                          <p className="mt-2 max-w-[220px] text-[9px] leading-4 text-[#687386]">
                            Present your services and connect with your
                            customers through a clear digital experience.
                          </p>
                          <div className="mt-4 inline-flex rounded-md bg-[#102b50] px-3 py-2 text-[8px] font-semibold text-white">
                            Explore Services
                          </div>
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {[
                            "Services",
                            "Solutions",
                            "Support",
                          ].map((item) => (
                            <div
                              key={item}
                              className="rounded-md border border-[#e4e9f0] bg-white p-2"
                            >
                              <div className="h-4 w-4 rounded bg-[#397bff]/10" />
                              <p className="mt-2 text-[8px] font-semibold">
                                {item}
                              </p>
                              <div className="mt-1 h-1 w-full rounded bg-[#e8edf3]" />
                              <div className="mt-1 h-1 w-2/3 rounded bg-[#e8edf3]" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Development activity */}
                    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.035] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-white/60">
                          Development checklist
                        </p>
                        <span className="text-[9px] text-[#8ceaf2]">
                          Example tasks
                        </span>
                      </div>

                      <div className="mt-4 space-y-3">
                        {[
                          "Understand project requirements",
                          "Plan interface and user experience",
                          "Develop and integrate features",
                          "Test and prepare for delivery",
                        ].map((task, index) => (
                          <div
                            key={task}
                            className="flex items-center gap-2.5"
                          >
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#35d5e8]/40 text-[9px] text-[#35d5e8]">
                              {index + 1}
                            </span>
                            <span className="text-[10px] text-white/65">
                              {task}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Workspace footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-white/[0.025] px-5 py-3">
                  <span className="text-[9px] text-white/35">
                    Illustrative demonstration — not a live client project
                  </span>
                  <span className="text-[9px] font-semibold tracking-wide text-[#8eb5ff]">
                    EPHAN TECHNOLOGIES
                  </span>
                </div>
              </div>

              {/* Floating supporting card */}
              <div className="absolute -bottom-6 -left-3 hidden rounded-xl border border-white/15 bg-[#142b49] p-4 shadow-xl sm:block md:-left-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#35d5e8]/15 text-lg text-[#35d5e8]">
                    ✓
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Built with purpose
                    </p>
                    <p className="mt-1 text-[10px] text-white/45">
                      Designed around your needs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development services */}
      <section
        id="development-services"
        className="py-20 md:py-28"
      >
        <div className="container-width">
          <div className="max-w-3xl">
            <p className="section-label">
              Development and Digital Solutions
            </p>
            <h2 className="mt-4 text-3xl font-bold text-[#101b32] md:text-4xl">
              The right solution for what you want to achieve.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Every project starts with understanding your needs. We offer
              clearly defined starting packages where possible, while
              specialised requirements are assessed and quoted according
              to their scope and complexity.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {developmentServices.map((service) => (
              <article
                key={service.number}
                className="surface-card flex flex-col p-7 transition duration-300 hover:-translate-y-1 hover:border-[#d5a84b] md:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-[#b38a3d]">
                    {service.number}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#8993a3]">
                    Ephan Services
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#101b32]">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#687386]">
                  {service.description}
                </p>

                <div className="mt-6 rounded-xl bg-[#f5f8fc] p-5">
                  <p className="text-lg font-bold text-[#102b50]">
                    {service.price}
                  </p>
                  {service.priceNote && (
                    <p className="mt-2 text-xs leading-5 text-[#687386]">
                      {service.priceNote}
                    </p>
                  )}
                </div>

                <div className="mt-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8993a3]">
                    Service Features
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm leading-6 text-[#4d596c]"
                      >
                        <span className="mt-0.5 text-[#b38a3d]">
                          ✓
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <Link
                    href={service.href}
                    className="primary-button w-full justify-center"
                  >
                    {service.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Maintenance */}
      <section
        id="maintenance"
        className="bg-[#f5f8fc] py-20 md:py-28"
      >
        <div className="container-width">
          <div className="max-w-3xl">
            <p className="section-label">Ongoing Support</p>
            <h2 className="mt-4 text-3xl font-bold text-[#101b32] md:text-4xl">
              Maintenance and Technical Support
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Digital solutions need continuous care. Our maintenance
              services help keep websites, applications and software
              reliable, secure and up to date. We also assess and support
              eligible systems developed by other providers.
            </p>
            <p className="mt-5 text-sm font-semibold text-[#a77c3d]">
              Maintenance packages and pricing are based on the system,
              support requirements and selected service level.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {maintenanceServices.map((service, index) => (
              <article
                key={service.slug}
                className="surface-card flex flex-col p-6"
              >
                <span className="text-sm font-bold text-[#b38a3d]">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#101b32]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#687386]">
                  {service.description}
                </p>
                <div className="mt-auto pt-6">
                  <Link
                    href={`/contact?service=${service.slug}&package=custom-quote#enquiry-form`}
                    className="primary-button w-full justify-center"
                  >
                    Request Support
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <Link
            href="/contact?service=technical-support&package=custom-quote#enquiry-form"
            className="primary-button mt-10"
          >
            Request Maintenance Support
          </Link>
        </div>
      </section>

      {/* Project policy */}
      <section className="py-16 md:py-20">
        <div className="container-width">
          <div className="surface-card p-7 md:p-10">
            <p className="section-label">Our Commitment</p>
            <h2 className="mt-4 text-2xl font-bold text-[#101b32]">
              Technology developed responsibly.
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-[#687386]">
              Ephan Technologies undertakes projects that are lawful,
              ethical and aligned with responsible technology practices.
              We reserve the right to decline projects involving illegal
              activities, exploitation, harmful content or applications
              that compromise people&apos;s safety, privacy or rights.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="dark-gradient py-20 text-white md:py-24">
        <div className="container-width text-center">
          <p className="section-label">Let&apos;s Work Together</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold md:text-5xl">
            Have an idea, a project or an existing system to improve?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/70">
            Tell us what you want to build, redesign or maintain.
            Our team will help you identify the right solution.
          </p>
          <Link
            href="/contact#enquiry-form"
            className="gold-button mt-8"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}