
import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Professional websites that establish your online presence, communicate your brand and help your organisation reach its audience.",
    features: [
      "Business and organisational websites",
      "Portfolio and personal websites",
      "Church and school websites",
      "E-commerce and informational websites",
      "Responsive design and SEO foundations",
      "Website maintenance, updates and security",
    ],
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Interactive web-based systems that help businesses and organisations manage operations, users, information and services.",
    features: [
      "Business and management systems",
      "Customer and employee portals",
      "School and church management systems",
      "Inventory, accounting and booking systems",
      "E-commerce and custom digital platforms",
      "Application maintenance, monitoring and upgrades",
    ],
  },
  {
    number: "03",
    title: "Mobile Application Development",
    description:
      "Mobile experiences designed to help organisations connect with customers and deliver services through smartphones and tablets.",
    features: [
      "Android applications",
      "iOS applications",
      "Cross-platform mobile applications",
      "Business and customer-facing apps",
      "API and backend integrations",
      "Mobile app maintenance, updates and support",
    ],
  },
  {
    number: "04",
    title: "Desktop Application Development",
    description:
      "Reliable desktop software for organisations that need dedicated applications for their daily operations and specialised workflows.",
    features: [
      "Windows applications",
      "macOS applications",
      "Linux applications",
      "Business and productivity software",
      "Data management and reporting tools",
      "Desktop software maintenance and upgrades",
    ],
  },
  {
    number: "05",
    title: "Custom Software Development",
    description:
      "Purpose-built software solutions designed around specific business processes, operational requirements and industry needs.",
    features: [
      "Business process automation",
      "Enterprise and organisational software",
      "Internal tools and dashboards",
      "Data management and reporting systems",
      "API development and system integrations",
      "Custom software maintenance and improvements",
    ],
  },
];

const maintenanceServices = [
  "Website maintenance and content updates",
  "Web application maintenance and monitoring",
  "Mobile application maintenance and updates",
  "Desktop application maintenance and upgrades",
  "Custom software maintenance and improvements",
  "Bug fixes and troubleshooting",
  "Security updates and vulnerability remediation",
  "Performance optimisation",
  "Database maintenance and backup support",
  "Hosting, deployment and technical support",
  "System assessments and support for third-party software",
];

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label">What We Do</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Technology solutions built around your needs.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            From professional websites to advanced software platforms,
            mobile applications and ongoing technical maintenance, we help
            transform ideas into practical digital solutions.
          </p>
          <Link href="/contact" className="gold-button mt-9">
            Discuss Your Project
          </Link>
        </div>
      </section>

      <section className="py-20">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">Our Services</p>
            <h2 className="mt-4 text-3xl font-bold text-[#101b32]">
              Development and digital solutions
            </h2>
            <p className="mt-4 leading-8 text-[#687386]">
              Every project is different. We work with clients to understand
              their requirements and recommend an appropriate solution.
              Ongoing maintenance is available for the solutions we develop.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            {services.map((service) => (
              <article
                key={service.number}
                className="grid gap-8 border border-[#e5e8ee] p-7 transition hover:border-[#d5a84b] md:grid-cols-[100px_1fr_1fr] md:p-10"
              >
                <div className="text-4xl font-bold text-[#d5a84b]">
                  {service.number}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#101b32]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#687386]">
                    {service.description}
                  </p>
                  <p className="mt-5 text-sm font-semibold text-[#a77c2f]">
                    Pricing: Request a Quote
                  </p>
                </div>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-[#4d596c]"
                    >
                      <span className="text-[#a77c2f]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f8fa] py-20">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">Ongoing Support</p>
            <h2 className="mt-4 text-3xl font-bold text-[#101b32]">
              Software Maintenance and Technical Support
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Technology needs continuous care. We provide standalone
              maintenance and technical support for websites, applications
              and software, including systems originally developed by other
              providers, subject to a technical assessment.
            </p>
            <p className="mt-5 text-sm font-semibold text-[#a77c2f]">
              Pricing: Request a Quote
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {maintenanceServices.map((service) => (
              <div
                key={service}
                className="border border-[#e1e5ec] bg-white p-5"
              >
                <span className="text-lg text-[#d5a84b]">✓</span>
                <p className="mt-3 text-sm font-medium leading-6 text-[#172033]">
                  {service}
                </p>
              </div>
            ))}
          </div>

          <Link href="/contact" className="gold-button mt-10">
            Request Maintenance Support
          </Link>
        </div>
      </section>

      <section className="bg-[#101b32] py-20 text-white">
        <div className="container-width text-center">
          <p className="section-label">Let's Work Together</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
            Have a project or an existing system that needs attention?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/65">
            Tell us what you want to build, improve or maintain. We will
            work with you to identify the right approach.
          </p>
          <Link href="/contact" className="gold-button mt-8">
            Contact Our Team
          </Link>
        </div>
      </section>
    </main>
  );
}
