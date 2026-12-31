
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

const countries = [
  // Africa
  { name: "Algeria", code: "+213", flag: "🇩🇿" },
  { name: "Angola", code: "+244", flag: "🇦🇴" },
  { name: "Benin", code: "+229", flag: "🇧🇯" },
  { name: "Botswana", code: "+267", flag: "🇧🇼" },
  { name: "Burkina Faso", code: "+226", flag: "🇧🇫" },
  { name: "Burundi", code: "+257", flag: "🇧🇮" },
  { name: "Cabo Verde", code: "+238", flag: "🇨🇻" },
  { name: "Cameroon", code: "+237", flag: "🇨🇲" },
  { name: "Central African Republic", code: "+236", flag: "🇨🇫" },
  { name: "Chad", code: "+235", flag: "🇹🇩" },
  { name: "Comoros", code: "+269", flag: "🇰🇲" },
  { name: "Democratic Republic of the Congo", code: "+243", flag: "🇨🇩" },
  { name: "Republic of the Congo", code: "+242", flag: "🇨🇬" },
  { name: "Côte d’Ivoire", code: "+225", flag: "🇨🇮" },
  { name: "Djibouti", code: "+253", flag: "🇩🇯" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "Equatorial Guinea", code: "+240", flag: "🇬🇶" },
  { name: "Eritrea", code: "+291", flag: "🇪🇷" },
  { name: "Eswatini", code: "+268", flag: "🇸🇿" },
  { name: "Ethiopia", code: "+251", flag: "🇪🇹" },
  { name: "Gabon", code: "+241", flag: "🇬🇦" },
  { name: "Gambia", code: "+220", flag: "🇬🇲" },
  { name: "Ghana", code: "+233", flag: "🇬🇭" },
  { name: "Guinea", code: "+224", flag: "🇬🇳" },
  { name: "Guinea-Bissau", code: "+245", flag: "🇬🇼" },
  { name: "Kenya", code: "+254", flag: "🇰🇪" },
  { name: "Lesotho", code: "+266", flag: "🇱🇸" },
  { name: "Liberia", code: "+231", flag: "🇱🇷" },
  { name: "Libya", code: "+218", flag: "🇱🇾" },
  { name: "Madagascar", code: "+261", flag: "🇲🇬" },
  { name: "Malawi", code: "+265", flag: "🇲🇼" },
  { name: "Mali", code: "+223", flag: "🇲🇱" },
  { name: "Mauritania", code: "+222", flag: "🇲🇷" },
  { name: "Mauritius", code: "+230", flag: "🇲🇺" },
  { name: "Morocco", code: "+212", flag: "🇲🇦" },
  { name: "Mozambique", code: "+258", flag: "🇲🇿" },
  { name: "Namibia", code: "+264", flag: "🇳🇦" },
  { name: "Niger", code: "+227", flag: "🇳🇪" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "Rwanda", code: "+250", flag: "🇷🇼" },
  { name: "São Tomé and Príncipe", code: "+239", flag: "🇸🇹" },
  { name: "Senegal", code: "+221", flag: "🇸🇳" },
  { name: "Seychelles", code: "+248", flag: "🇸🇨" },
  { name: "Sierra Leone", code: "+232", flag: "🇸🇱" },
  { name: "Somalia", code: "+252", flag: "🇸🇴" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "South Sudan", code: "+211", flag: "🇸🇸" },
  { name: "Sudan", code: "+249", flag: "🇸🇩" },
  { name: "Tanzania", code: "+255", flag: "🇹🇿" },
  { name: "Togo", code: "+228", flag: "🇹🇬" },
  { name: "Tunisia", code: "+216", flag: "🇹🇳" },
  { name: "Uganda", code: "+256", flag: "🇺🇬" },
  { name: "Zambia", code: "+260", flag: "🇿🇲" },
  { name: "Zimbabwe", code: "+263", flag: "🇿🇼" },

  // Asia
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Israel", code: "+972", flag: "🇮🇱" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "United Arab Emirates", code: "+971", flag: "🇦🇪" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },

  // Europe
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Finland", code: "+358", flag: "🇫🇮" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "Ireland", code: "+353", flag: "🇮🇪" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Poland", code: "+48", flag: "🇵🇱" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Ukraine", code: "+380", flag: "🇺🇦" },
  { name: "United Kingdom", code: "+44", flag: "🇬🇧" },

  // North America and the Caribbean
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Costa Rica", code: "+506", flag: "🇨🇷" },
  { name: "Cuba", code: "+53", flag: "🇨🇺" },
  { name: "Dominican Republic", code: "+1", flag: "🇩🇴" },
  { name: "Jamaica", code: "+1", flag: "🇯🇲" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Panama", code: "+507", flag: "🇵🇦" },
  { name: "United States", code: "+1", flag: "🇺🇸" },

  // South America
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "Bolivia", code: "+591", flag: "🇧🇴" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Chile", code: "+56", flag: "🇨🇱" },
  { name: "Colombia", code: "+57", flag: "🇨🇴" },
  { name: "Ecuador", code: "+593", flag: "🇪🇨" },
  { name: "Guyana", code: "+592", flag: "🇬🇾" },
  { name: "Paraguay", code: "+595", flag: "🇵🇾" },
  { name: "Peru", code: "+51", flag: "🇵🇪" },
  { name: "Uruguay", code: "+598", flag: "🇺🇾" },
  { name: "Venezuela", code: "+58", flag: "🇻🇪" },

  // Oceania
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Fiji", code: "+679", flag: "🇫🇯" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" },
  { name: "Papua New Guinea", code: "+675", flag: "🇵🇬" },
];

const enquiryPaths = [
  {
    number: "01",
    title: "Start a new project",
    description:
      "Planning a website, application, digital platform or custom software solution? Tell us about your idea.",
    action: "Explore development services",
    href: "/services",
  },
  {
    number: "02",
    title: "Maintenance and support",
    description:
      "Need updates, improvements, troubleshooting or ongoing technical support for an existing system?",
    action: "View maintenance services",
    href: "/services#maintenance",
  },
  {
    number: "03",
    title: "General enquiry",
    description:
      "Have a question, partnership proposal or another technology-related enquiry? Start a conversation.",
    action: "Contact our team",
    href: "#enquiry-form",
  },
];

const enquiryTypes = [
  "Website development",
  "Website redesign",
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
  "Domain advisory and hosting",
  "Other technology services",
];

const serviceLabels: Record<string, string> = {
  "website-development": "Website development",
  "website-redesign": "Website redesign",
  "web-application-development": "Web application development",
  "mobile-application-development": "Mobile application development",
  "desktop-application-development": "Desktop application development",
  "custom-software-development": "Custom software development",
  "domain-hosting": "Domain advisory and hosting",
  "website-maintenance": "Website maintenance",
  "web-application-maintenance": "Web application maintenance",
  "mobile-application-maintenance": "Mobile application maintenance",
  "desktop-software-maintenance": "Desktop application maintenance",
  "custom-software-maintenance": "Custom software maintenance",
  "technical-support": "Existing software technical support",
};

const packageLabels: Record<string, string> = {
  starter: "Starter Website Package",
  "custom-quote": "Custom Quote",
};

const clientTypes = [
  "Individual",
  "Professional",
  "Business",
  "School or educational institution",
  "Church or religious organisation",
  "Non-profit or community organisation",
  "Other organisation",
];

const budgets = [
  "Below KES 50,000",
  "KES 50,000 – 100,000",
  "KES 100,000 – 250,000",
  "KES 250,000 – 500,000",
  "KES 500,000 – 1,000,000",
  "Above KES 1,000,000",
  "Not yet determined",
];

const timelines = [
  "As soon as possible",
  "Within 1 month",
  "Within 1–3 months",
  "Within 3–6 months",
  "Flexible / Not yet determined",
];

function ContactPageContent() {
  const searchParams = useSearchParams();

  const [selectedCountry, setSelectedCountry] = useState(
    countries.find((country) => country.name === "Kenya")!
  );

  const selectedService =
    serviceLabels[searchParams.get("service") ?? ""] ?? "";

  const selectedPackage =
    packageLabels[searchParams.get("package") ?? ""] ?? "";

  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="dark-gradient relative isolate overflow-hidden py-24 text-white md:py-32">
        <div className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#397bff]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/4 -z-10 h-96 w-96 rounded-full bg-[#35d5e8]/10 blur-3xl" />

        <div className="container-width">
          <p className="section-label">Contact Ephan Technologies</p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Building the right product
            <br />
            <span className="gold-text">for your vision</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Every meaningful solution starts with a conversation. Whether
            you have a new idea, an existing system or a technology
            challenge, we are ready to understand what you need.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="#enquiry-form" className="gold-button">
              Submit an Enquiry
            </Link>
            <Link href="/services" className="outline-button">
              Explore Our Services
            </Link>
          </div>
          <div className="mt-16 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-sm text-white/45">01 / New opportunities</p>
              <p className="mt-2 font-semibold">Discuss your project</p>
            </div>
            <div>
              <p className="text-sm text-white/45">02 / Existing systems</p>
              <p className="mt-2 font-semibold">Get technical support</p>
            </div>
            <div>
              <p className="text-sm text-white/45">03 / Collaboration</p>
              <p className="mt-2 font-semibold">Connect with our team</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry paths */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-width">
          <div className="max-w-2xl">
            <p className="section-label">How can we help?</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
              Choose where your conversation begins.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Select the enquiry path that best describes what you need.
              We will use the information you provide to understand your
              requirements and determine the appropriate next steps.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {enquiryPaths.map((path) => (
              <div
                key={path.number}
                className="surface-card flex flex-col p-7 transition duration-300 hover:-translate-y-1"
              >
                <span className="text-sm font-semibold tracking-widest text-[#397bff]">
                  {path.number}
                </span>
                <h3 className="mt-6 text-xl font-bold text-[#081426]">
                  {path.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-[#687386]">
                  {path.description}
                </p>
                <Link
                  href={path.href}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] hover:text-[#081426]"
                >
                  {path.action}
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section
        id="enquiry-form"
        className="bg-[#f5f8fc] py-20 md:py-24"
      >
        <div className="container-width grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-label">Tell us about your needs</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#081426] md:text-4xl">
              Let's understand your project.
            </h2>
            <p className="mt-5 leading-8 text-[#687386]">
              Share a few details about what you are looking for. The more
              clearly you describe your requirements, the better we can
              understand the right solution.
            </p>

            <div className="mt-10 rounded-2xl bg-[#081426] p-7 text-white md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#35d5e8]">
                What happens next?
              </p>
              <div className="mt-7 space-y-7">
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-[#35d5e8]">
                    01
                  </span>
                  <div>
                    <h3 className="font-semibold">We review your enquiry</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      We assess your requirements and identify the appropriate
                      service.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-[#35d5e8]">
                    02
                  </span>
                  <div>
                    <h3 className="font-semibold">We prepare a proposal</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      Where applicable, we develop a project proposal and
                      quotation based on the agreed requirements.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-[#35d5e8]">
                    03
                  </span>
                  <div>
                    <h3 className="font-semibold">We agree on the next steps</h3>
                    <p className="mt-2 text-sm leading-6 text-white/60">
                      Once the proposal, scope and terms are agreed, we can
                      proceed with the project arrangements.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-bold text-[#081426]">Our location</h3>
              <p className="mt-2 text-sm text-[#687386]">Nairobi, Kenya</p>
            </div>

            <div className="mt-7 border-t border-[#dce3ec] pt-7">
              <h3 className="font-bold text-[#081426]">
                Need to explore our services first?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#687386]">
                Review our development and maintenance services to identify
                the solution that best matches your needs.
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#245fd1] hover:text-[#081426]"
              >
                View all services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="rounded-2xl border border-[#e4eaf2] bg-white p-7 shadow-[0_15px_50px_rgba(8,20,38,0.06)] md:p-10">
            <p className="section-label">Project and service enquiry</p>
            <h2 className="mt-4 text-2xl font-bold text-[#081426]">
              Send us your enquiry
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#687386]">
              Fields marked with * are required.
            </p>

            <form className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    Email address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                  />
                </div>

                {/* Phone number and country selector */}
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    Phone number *
                  </label>

                  <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2">
                    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-[#dce3ec] bg-white px-2 focus-within:border-[#397bff] focus-within:ring-2 focus-within:ring-[#397bff]/10">
                      <span className="shrink-0 text-xl" aria-hidden="true">
                        {selectedCountry.flag}
                      </span>

                      <select
                        id="countryCode"
                        name="countrySelection"
                        value={`${selectedCountry.name}|${selectedCountry.code}`}
                        onChange={(event) => {
                          const country = countries.find(
                            (item) =>
                              `${item.name}|${item.code}` ===
                              event.target.value
                          );

                          if (country) {
                            setSelectedCountry(country);
                          }
                        }}
                        required
                        aria-label="Country calling code"
                        className="w-full min-w-0 appearance-none bg-transparent py-3 text-sm text-[#081426] outline-none"
                      >
                        {countries.map((country) => (
                          <option
                            key={`${country.name}-${country.code}`}
                            value={`${country.name}|${country.code}`}
                          >
                            {country.code} — {country.name}
                          </option>
                        ))}
                      </select>

                      <input
                        type="hidden"
                        name="countryCode"
                        value={selectedCountry.code}
                      />
                    </div>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel-national"
                      placeholder="7XX XXX XXX"
                      className="min-w-0 w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#929cac]">
                    Select your country and enter your phone number without
                    the country code.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="clientType"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    I am enquiring as *
                  </label>
                  <select
                    id="clientType"
                    name="clientType"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                  >
                    <option value="" disabled>
                      Select your category
                    </option>
                    {clientTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="organisation"
                  className="mb-2 block text-sm font-semibold text-[#172033]"
                >
                  Organisation or business name
                  <span className="ml-2 font-normal text-[#929cac]">
                    (Optional)
                  </span>
                </label>
                <input
                  id="organisation"
                  name="organisation"
                  type="text"
                  placeholder="Organisation or business name"
                  className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                />
              </div>

              <div className="border-t border-[#edf0f5] pt-6">
                <h3 className="font-bold text-[#081426]">
                  What service do you need?
                </h3>

                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiryType"
                      className="mb-2 block text-sm font-semibold text-[#172033]"
                    >
                      Service category *
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      required
                      value={selectedService}
                      onChange={() => {}}
                      className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                    >
                      <option value="" disabled>
                        Select a service
                      </option>
                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="package"
                      className="mb-2 block text-sm font-semibold text-[#172033]"
                    >
                      Package or service option
                    </label>
                    <input
                      id="package"
                      name="package"
                      type="text"
                      value={selectedPackage}
                      placeholder="e.g. Starter Website"
                      readOnly
                      className="w-full rounded-xl border border-[#dce3ec] bg-[#f5f8fc] px-4 py-3 text-sm text-[#081426] outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="budget"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    Estimated budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    defaultValue=""
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                  >
                    <option value="" disabled>
                      Select a budget range
                    </option>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="timeline"
                    className="mb-2 block text-sm font-semibold text-[#172033]"
                  >
                    Expected timeline
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    defaultValue=""
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                  >
                    <option value="" disabled>
                      Select a timeline
                    </option>
                    {timelines.map((timeline) => (
                      <option key={timeline} value={timeline}>
                        {timeline}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="existingWebsite"
                  className="mb-2 block text-sm font-semibold text-[#172033]"
                >
                  Existing website or application URL
                  <span className="ml-2 font-normal text-[#929cac]">
                    (If applicable)
                  </span>
                </label>
                <input
                  id="existingWebsite"
                  name="existingWebsite"
                  type="url"
                  placeholder="https://example.com"
                  className="w-full rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-semibold text-[#172033]"
                >
                  Tell us about your requirements *
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={6}
                  placeholder="Describe your project, the challenge you are trying to solve, or the technical support you need..."
                  className="w-full resize-y rounded-xl border border-[#dce3ec] bg-white px-4 py-3 text-sm leading-7 text-[#081426] outline-none transition placeholder:text-[#9aa5b5] focus:border-[#397bff] focus:ring-2 focus:ring-[#397bff]/10"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  id="privacy"
                  name="privacy"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[#397bff]"
                />
                <label
                  htmlFor="privacy"
                  className="text-sm leading-6 text-[#687386]"
                >
                  I agree that Ephan Technologies may use the information
                  provided to review and respond to my enquiry.
                </label>
              </div>

              <button
                type="submit"
                className="primary-button w-full justify-center"
              >
                Submit Enquiry <span aria-hidden="true">→</span>
              </button>

              <p className="text-center text-xs leading-6 text-[#929cac]">
                Enquiry submission will be connected to the secure Ephan
                platform backend during the integration phase.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="dark-gradient py-16 text-white md:py-20">
        <div className="container-width flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="section-label">Your vision, our expertise</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold md:text-4xl">
              The right solution starts with the right conversation.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/60">
              Let's explore how thoughtful technology can help you move
              forward.
            </p>
          </div>

          <Link href="/services" className="gold-button shrink-0">
            Explore Our Services
          </Link>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-white" />}>
      <ContactPageContent />
    </Suspense>
  );
}
