
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Ephan Technologies Kenya",
  description:
    "Find answers about Ephan Technologies services, website development pricing from KES 50,000, web and mobile applications, custom software, maintenance, technical support, domain advisory, hosting and project processes.",

  alternates: {
    canonical: "/faq",
  },

  openGraph: {
    title: "Frequently Asked Questions | Ephan Technologies",
    description:
      "Learn about our website development packages, software services, project processes, pricing, maintenance, domain advisory and hosting arrangements.",
    url: "/faq",
    siteName: "Ephan Technologies",
    type: "website",
    locale: "en_KE",
  },

  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | Ephan Technologies",
    description:
      "Answers about website development, software, pricing, maintenance, hosting and working with Ephan Technologies.",
  },
};

const faqGroups = [
  {
    number: "01",
    title: "About Ephan Technologies",
    description: "Understanding our company and the solutions we provide.",
    questions: [
      {
        question: "What is Ephan Technologies?",
        answer:
          "Ephan Technologies is a technology company focused on designing, developing and delivering digital products and software solutions. We serve individuals, professionals, businesses, schools, churches, institutions, communities and organisations.",
      },
      {
        question: "What services does Ephan Technologies offer?",
        answer:
          "Our services include website design and development, website redesign, web application development, mobile application development, desktop application development, custom software development, software maintenance, technical support, domain advisory and hosting-related services.",
      },
      {
        question: "Who can work with Ephan Technologies?",
        answer:
          "We work with individuals, professionals, startups, established businesses, schools, churches, institutions, communities and organisations that need websites, applications or customised technology solutions.",
      },
    ],
  },
  {
    number: "02",
    title: "Website Development & Pricing",
    description: "Understanding website packages, scope and costs.",
    questions: [
      {
        question: "How much does website development cost?",
        answer:
          "Our Starter website development package begins at KES 50,000. This is the starting price for website design and development. More advanced websites, additional functionality and specialised requirements are quoted according to the project scope.",
      },
      {
        question: "What is included in the KES 50,000 Starter website package?",
        answer:
          "The proposed Starter package is intended for a professional, relatively straightforward website. Its planned scope includes up to five standard pages, professional UI/UX design, responsive layouts for mobile and desktop, contact form integration, social media links, basic search engine optimisation, performance and security configuration, testing and deployment, and basic content management guidance. The final deliverables and terms will be confirmed in your project proposal.",
      },
      {
        question: "Does the Starter package include domain registration and hosting?",
        answer:
          "No. The KES 50,000 Starter package covers website design and development. Domain registration and hosting are separate costs. We can advise you on suitable domain and hosting options based on your requirements.",
      },
      {
        question: "Can I request additional website features?",
        answer:
          "Yes. Additional pages, advanced functionality, integrations, booking systems, payment features, portals and other specialised requirements can be discussed and included in a customised quotation.",
      },
      {
        question: "Does Ephan redesign existing websites?",
        answer:
          "Yes. We offer website redesign services for clients who want to improve an existing website's appearance, usability, performance, responsiveness or functionality. The project is assessed before a quotation is prepared.",
      },
    ],
  },
  {
    number: "03",
    title: "Applications & Custom Software",
    description: "Understanding our different software development services.",
    questions: [
      {
        question: "What is the difference between a website and a web application?",
        answer:
          "A website primarily presents information and content to visitors, such as a company website or professional portfolio. A web application provides interactive functionality, allowing users to perform tasks, manage information, submit transactions or work within a digital system through a web browser.",
      },
      {
        question: "What is the difference between web, mobile and desktop applications?",
        answer:
          "Web applications run through internet browsers and can be accessed on supported devices. Mobile applications are designed for smartphones and tablets, such as Android and iOS devices. Desktop applications are installed and run on supported computer operating systems such as Windows, macOS and Linux.",
      },
      {
        question: "Does Ephan develop custom software?",
        answer:
          "Yes. We develop customised software based on specific business, institutional or individual requirements. This may include management systems, workflow automation, specialised platforms, integrations and other purpose-built solutions.",
      },
      {
        question: "How much does application or custom software development cost?",
        answer:
          "Application and custom software development costs depend on functionality, complexity, integrations, security requirements and project scope. We assess your requirements and prepare a project-specific proposal and quotation.",
      },
    ],
  },
  {
    number: "04",
    title: "Maintenance & Technical Support",
    description: "Keeping your digital solutions reliable after delivery.",
    questions: [
      {
        question: "Does Ephan provide website maintenance?",
        answer:
          "Yes. We offer website maintenance services to help keep websites updated, functional, secure and performing as expected. Maintenance arrangements and pricing depend on the website and the level of support required.",
      },
      {
        question: "Can Ephan maintain software developed by another company?",
        answer:
          "We can assess existing websites, applications and software developed by other providers. Following a technical review, we can advise whether maintenance, improvements or technical support can be provided.",
      },
      {
        question: "What happens after my website or application is completed?",
        answer:
          "After development, the solution undergoes testing and review before handover. We provide the agreed documentation and guidance, together with any initial support included in your project agreement. Ongoing maintenance can be arranged separately.",
      },
      {
        question: "Is maintenance included in the development price?",
        answer:
          "Maintenance is treated as a separate service unless a specific support period or maintenance arrangement is expressly included in your project proposal. Your quotation will explain the applicable support terms.",
      },
    ],
  },
  {
    number: "05",
    title: "Projects, Proposals & Payments",
    description: "How we take projects from an enquiry to delivery.",
    questions: [
      {
        question: "How do I start a project with Ephan Technologies?",
        answer:
          "Start by submitting an enquiry through our Contact page. Share the service you need, your objectives and any important project requirements. Our team will review the enquiry and determine the appropriate next steps.",
      },
      {
        question: "What is a project proposal?",
        answer:
          "A project proposal explains our understanding of your requirements, the recommended solution, project scope, features, deliverables, milestones, estimated timeline, pricing, exclusions and applicable terms. It helps both parties understand what will be delivered before proceeding.",
      },
      {
        question: "Can I request changes to a proposal?",
        answer:
          "Yes. You can review the proposed scope and request clarification or adjustments before accepting. Any agreed changes will be reflected in the final project scope and quotation.",
      },
      {
        question: "What is Ephan's standard payment structure?",
        answer:
          "Our proposed standard project payment structure is 50% deposit, 30% milestone payment and 20% final payment. The exact milestones and payment conditions will be stated in the approved project proposal or agreement.",
      },
      {
        question: "Which payment methods are supported?",
        answer:
          "Our planned payment options include M-Pesa, bank transfer and card payments. The available payment instructions and applicable arrangements will be communicated during the project approval and invoicing process.",
      },
      {
        question: "When does project development begin?",
        answer:
          "Project commencement follows approval of the agreed scope and quotation, completion of the required initial payment and confirmation of the necessary project arrangements.",
      },
    ],
  },
  {
    number: "06",
    title: "Domains, Hosting & General Information",
    description: "Additional information about website infrastructure and working with us.",
    questions: [
      {
        question: "Can Ephan help me register a domain name?",
        answer:
          "Yes. We provide domain advisory and can assist clients in understanding domain registration options, selecting suitable domain names and arranging the necessary configuration.",
      },
      {
        question: "Does Ephan provide hosting services?",
        answer:
          "We provide hosting-related guidance and assistance in identifying suitable hosting arrangements for websites and applications. The hosting provider, service costs and responsibilities will be clarified before engagement.",
      },
      {
        question: "Who pays for domain and hosting renewals?",
        answer:
          "Domain registration and hosting are separate from the website development fee. Their renewal costs depend on the selected provider and service. Renewal arrangements and payment responsibilities should be agreed upon with the client.",
      },
      {
        question: "How can I contact Ephan Technologies?",
        answer:
          "You can reach us through the Contact page on this website. Select the relevant enquiry category and provide details about your request so our team can review it.",
      },
    ],
  },
];

const heroCategories = [
  { number: "01", title: "About Ephan Technologies", target: "faq-01" },
  { number: "02", title: "Website development & pricing", target: "faq-02" },
  { number: "03", title: "Applications & software", target: "faq-03" },
  { number: "04", title: "Maintenance & support", target: "faq-04" },
];

export default function FAQPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="dark-gradient relative overflow-hidden py-24 text-white sm:py-32">
        <div className="container-width relative z-10">
          <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="max-w-3xl">
              <p className="section-label mb-6">
                Knowledge & Support
              </p>

              <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                Clarity before your{" "}
                <span className="gold-text">
                  next digital step.
                </span>
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
                Good technology partnerships begin with clear
                expectations. Find answers about our services,
                pricing, project processes and the solutions
                we deliver.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="#faq-content" className="primary-button">
                  Browse questions
                </Link>

                <Link href="/contact" className="secondary-button">
                  Ask us directly
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
                <div>
                  <p className="text-3xl font-semibold text-white">06</p>
                  <p className="mt-1 text-sm text-white/50">Topic categories</p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-white">25+</p>
                  <p className="mt-1 text-sm text-white/50">Helpful answers</p>
                </div>

                <div>
                  <p className="text-3xl font-semibold text-white">Direct</p>
                  <p className="mt-1 text-sm text-white/50">Enquiry support</p>
                </div>
              </div>
            </div>

            {/* Interactive FAQ interface */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#10233e] p-5 shadow-2xl sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                      Ephan Support
                    </p>
                    <p className="mt-2 text-lg font-semibold text-white">
                      Help centre
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-xl font-bold text-blue-300">
                    ?
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs text-white/40">
                    EXPLORE A TOPIC
                  </p>

                  <div className="mt-4 space-y-3">
                    {heroCategories.map((item) => (
                      <Link
                        key={item.number}
                        href={`#${item.target}`}
                        className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-white/[0.04] p-4 transition hover:border-cyan-300/40 hover:bg-white/[0.09]"
                      >
                        <span className="text-xs font-semibold text-cyan-300">
                          {item.number}
                        </span>

                        <span className="flex-1 text-sm font-medium text-white/85 transition group-hover:text-white">
                          {item.title}
                        </span>

                        <span className="text-white/40 transition group-hover:translate-x-1 group-hover:text-cyan-300">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="#faq-02"
                  className="mt-5 block rounded-2xl border border-blue-400/20 bg-blue-500/[0.08] p-5 transition hover:border-cyan-300/40 hover:bg-blue-500/[0.12]"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-cyan-300" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                      Popular question
                    </p>
                  </div>

                  <p className="mt-4 text-base font-semibold leading-7 text-white">
                    How much does website development cost?
                  </p>

                  <p className="mt-3 text-sm leading-6 text-white/60">
                    Our Starter website development package begins at
                    KES 50,000. Domain registration and hosting are
                    separate.
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="text-xs text-white/40">
                      View pricing answers
                    </span>
                    <span className="text-lg text-cyan-300 transition group-hover:translate-x-1">
                      ↗
                    </span>
                  </div>
                </Link>

                <p className="mt-5 text-center text-xs text-white/30">
                  Interactive help-centre navigation
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-cyan-300/10" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-blue-400/15" />
      </section>

      {/* FAQ content */}
      <section id="faq-content" className="bg-[#f5f8fc] py-20 sm:py-28">
        <div className="container-width">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="section-label mb-5">
                Find your answers
              </p>

              <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-[#081426] sm:text-5xl">
                Everything you need to know before getting started.
              </h2>
            </div>

            <p className="leading-8 text-[#687386]">
              Browse the topics below to understand our services,
              how we approach projects and what to expect when
              engaging Ephan Technologies.
            </p>
          </div>

          {/* Category navigation */}
          <div className="mt-12 flex flex-wrap gap-3">
            {faqGroups.map((group) => (
              <a
                key={group.number}
                href={`#faq-${group.number}`}
                className="rounded-full border border-[#dfe7f0] bg-white px-5 py-3 text-sm font-medium text-[#526075] transition hover:border-[#397BFF] hover:text-[#397BFF]"
              >
                {group.title}
              </a>
            ))}
          </div>

          {/* Questions */}
          <div className="mt-16 space-y-14">
            {faqGroups.map((group) => (
              <section
                key={group.number}
                id={`faq-${group.number}`}
                className="scroll-mt-28"
              >
                <div className="mb-7 flex flex-col gap-4 border-b border-[#dfe7f0] pb-7 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#D5A84B]">
                      {group.number} / FAQ CATEGORY
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold text-[#081426] sm:text-3xl">
                      {group.title}
                    </h3>

                    <p className="mt-3 leading-7 text-[#687386]">
                      {group.description}
                    </p>
                  </div>

                  <p className="shrink-0 text-sm font-medium text-[#8995a6]">
                    {group.questions.length} questions
                  </p>
                </div>

                <div className="space-y-3">
                  {group.questions.map((item, index) => (
                    <details
                      key={item.question}
                      id={
                        group.number === "02" && index === 0
                          ? "faq-website-pricing"
                          : undefined
                      }
                      className="group overflow-hidden rounded-2xl border border-[#e2eaf3] bg-white transition hover:border-[#397BFF]/40 hover:shadow-[0_8px_30px_rgba(8,20,38,0.04)]"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                        <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                          <span className="mt-1 text-xs font-semibold text-[#D5A84B]">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          <h4 className="text-base font-semibold leading-7 text-[#081426] sm:text-lg">
                            {item.question}
                          </h4>
                        </div>

                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dce5ef] text-xl text-[#397BFF] transition duration-300 group-open:rotate-45 group-open:border-[#397BFF] group-open:bg-[#397BFF] group-open:text-white">
                          +
                        </span>
                      </summary>

                      <div className="border-t border-[#edf1f6] px-5 pb-7 pt-5 sm:px-7 sm:pl-[4.5rem]">
                        <p className="max-w-3xl text-sm leading-8 text-[#687386] sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="dark-gradient relative overflow-hidden py-20 text-white sm:py-28">
        <div className="container-width relative z-10">
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="section-label mb-5">
                Still have questions?
              </p>

              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Let's discuss what you have in mind.
              </h2>

              <p className="mt-5 leading-8 text-white/65">
                Every project has its own requirements. Tell us
                what you are looking to achieve and our team will
                help you understand the appropriate next steps.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-4">
              <Link href="/contact" className="primary-button">
                Contact Ephan
              </Link>

              <Link href="/services" className="secondary-button">
                Explore services
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/[0.06]" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-cyan-300/[0.08]" />
      </section>
    </main>
  );
}
