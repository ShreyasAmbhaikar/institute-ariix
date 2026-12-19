import Image from "next/image";
import { EnquirySection } from "@/components/EnquirySection";
import { ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { Location } from "@/components/Location";
import { PageHero } from "@/components/PageHero";
import { pageMetadata } from "@/lib/seo";
import { fullAddress, mapLink, site, whatsappLink } from "@/lib/site";

export const metadata = pageMetadata({
  title: `Contact ${site.shortCode} – Anand Nagar, Sinhgad Road, Pune`,
  description: `Visit ${site.legalName} (${site.shortCode}) at 2nd Floor, Subhadra Smruti Building, Manikbag, Sinhgad Rd, opposite Indian Oil Petrol Pump, above Indian Overseas Bank, Anand Nagar, Pune 411051. Helpline ${site.phone}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={`Contact ${site.legalName}`}
        intro={`Speak with our admissions desk, message us on WhatsApp or visit our Anand Nagar, Sinhgad Road training campus in Pune.`}
        trail={[{ name: "Contact Us", path: "/contact" }]}
        backgroundImage="/images/campus-interior.jpg"
        backgroundAlt={`${site.legalName} Anand Nagar Sinhgad Road Pune campus`}
      />

      {/* Unified Quick Contact Channels Strip */}
      <section className="bg-plum-50 py-14">
        <div className="container-x">
          <div className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
            <div className="grid divide-y divide-plum-100 md:grid-cols-3 md:divide-x md:divide-y-0">
              <a
                href={site.phoneHref}
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-plum-100 text-plum-700 transition-colors duration-200 group-hover:bg-plum-600 group-hover:text-white">
                  <PhoneIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">
                    Call Admissions
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    {site.phone}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Direct helpline for batch dates &amp; fees
                  </p>
                </div>
              </a>

              <a
                href={whatsappLink(`Hello ${site.name}, I would like course details and counselling.`)}
                target="_blank"
                rel="noopener"
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#25D366]/15 text-[#128C7E] transition-colors duration-200 group-hover:bg-[#25D366] group-hover:text-white">
                  <WhatsAppIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">
                    WhatsApp Desk
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    Chat With Us
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Request brochures &amp; syllabus PDFs instantly
                  </p>
                </div>
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener"
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-plum-100 text-plum-700 transition-colors duration-200 group-hover:bg-plum-600 group-hover:text-white">
                  <PinIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">
                    Visit Campus
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    {site.branch}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Manikbag, Sinhgad Rd, above Indian Overseas Bank
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full Campus Info + Embedded Map */}
      <section className="bg-white">
        <Location />
      </section>

      {/* Campus Visit Notes + Areas Served */}
      <section className="border-t border-plum-100 bg-plum-50 py-14">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-card">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl">
              <Image
                src="/images/institute-training.jpg"
                alt="Practical training room at AIAMS Pune"
                fill
                sizes="(min-width: 1024px) 48vw, 95vw"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wide text-plum-600">Plan Your Visit</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Book a Walk-In Campus Tour
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Call ahead before visiting so our faculty or academic counsellor can walk you through our training suites,
              syllabus modules and upcoming batch schedules.
            </p>
            <div className="mt-5 space-y-2.5 text-sm text-slate-700">
              <p className="flex items-start gap-2.5">
                <PinIcon className="mt-0.5 size-4 shrink-0 text-plum-700" />
                <span>{fullAddress}</span>
              </p>
              {site.hours.map((h) => (
                <p key={h.days} className="flex items-start gap-2.5">
                  <ClockIcon className="mt-0.5 size-4 shrink-0 text-plum-700" />
                  <span>{h.days}: {h.time}</span>
                </p>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-xs font-semibold text-slate-500">Conveniently accessible from:</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {site.areasServed.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-plum-200 bg-white px-3 py-1 text-xs font-medium text-plum-800"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquirySection title="Send Us a Direct Enquiry" />
    </>
  );
}
