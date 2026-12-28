
import Link from "next/link";

const enquiryTypes = [
  "Website development",
  "Website maintenance",
  "Web application development",
  "Web application maintenance",
  "Mobile application development",
  "Mobile application maintenance",
  "Desktop application development",
  "Desktop application maintenance",
  "Custom software development",
  "Custom software maintenance",
  "Existing software technical support",
  "Other technology services",
];

export default function ContactPage() {
  return (
    <main>
      <section className="bg-[#101b32] py-24 text-white">
        <div className="container-width">
          <p className="section-label">Contact Ephan Technologies</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            Let's build something meaningful together.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">
            Have a project, an idea, or an existing system that needs
            professional technical support? We would be glad to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container-width grid gap-14 lg:grid-cols-2">
          <div>
            <p className="section-label">Start a conversation</p>
            <h2 className="mt-4 text-3xl font-bold text-[#101b32]">
              Tell us what you need.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Whether you are starting a new project, improving an existing
              platform, or looking for reliable maintenance and technical
              support, Ephan Technologies can help you plan the next step.
            </p>

            <div className="mt-10 border-l-4 border-[#d5a84b] bg-[#f7f8fa] p-6">
              <h3 className="font-bold text-[#101b32]">
                Development and maintenance
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#687386]">
                We provide ongoing maintenance for websites, web applications,
                mobile applications, desktop applications and custom software.
                We can also assess and support systems originally developed
                by other providers.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-[#101b32]">Our location</h3>
              <p className="mt-2 text-sm text-[#687386]">
                Nairobi, Kenya
              </p>
            </div>
          </div>

          <div className="bg-[#f7f8fa] p-8 md:p-10">
            <p className="section-label">What can we help with?</p>
            <h2 className="mt-4 text-2xl font-bold text-[#101b32]">
              Enquiry categories
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#687386]">
              We welcome enquiries across the following areas:
            </p>

            <ul className="mt-6 space-y-3">
              {enquiryTypes.map((type) => (
                <li key={type} className="flex items-start gap-3 text-sm text-[#172033]">
                  <span className="mt-1 text-[#a77c2f]">✓</span>
                  <span>{type}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-[#dce0e7] pt-6">
              <h3 className="font-bold text-[#101b32]">
                Contact channels
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#687386]">
                Our official email address, telephone number and enquiry
                submission form will be published here once configured.
                We will connect this page to the Ephan backend so enquiries
                can be securely received and managed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#101b32] py-16 text-white">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label">Have a project in mind?</p>
            <h2 className="mt-4 text-3xl font-bold">
              Let's turn your idea into a solution.
            </h2>
          </div>
          <Link href="/services" className="gold-button shrink-0">
            Explore Our Services
          </Link>
        </div>
      </section>
    </main>
  );
}
