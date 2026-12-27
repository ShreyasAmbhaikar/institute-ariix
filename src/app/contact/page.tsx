import { PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { Location } from "@/components/Location";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { pageMetadata } from "@/lib/seo";
import { mapLink, site, whatsappLink } from "@/lib/site";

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
        intro="Speak with our admissions desk, message us on WhatsApp or visit our Anand Nagar, Sinhgad Road training campus in Pune."
        trail={[{ name: "Contact Us", path: "/contact" }]}
        backgroundImage="/images/campus-interior.jpg"
        backgroundAlt={`${site.legalName} Anand Nagar Sinhgad Road Pune campus`}
      />

      {/* Unified Quick Contact Channels Strip */}
      <section aria-labelledby="quick-contact-heading" className="bg-plum-50 py-14">
        <Reveal className="container-x">
          <h2 id="quick-contact-heading" className="sr-only">Direct Contact Channels</h2>
          <div className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
            <div className="grid divide-y divide-plum-100 md:grid-cols-3 md:divide-x md:divide-y-0">
              <a
                href={site.phoneHref}
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 ring-1 ring-plum-200 transition-colors duration-200 group-hover:bg-plum-700 group-hover:text-white">
                  <PhoneIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">Call Admissions</p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    {site.phone}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">Direct helpline for batch dates &amp; fees</p>
                </div>
              </a>

              <a
                href={whatsappLink(`Hello ${site.name}, I would like course details and counselling.`)}
                target="_blank"
                rel="noopener"
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366]/15 text-[#128C7E] ring-1 ring-[#25D366]/30 transition-colors duration-200 group-hover:bg-[#25D366] group-hover:text-white">
                  <WhatsAppIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">WhatsApp Desk</p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    Chat With Us
                  </p>
                  <p className="mt-1 text-xs text-slate-600">Request brochures &amp; syllabus PDFs instantly</p>
                </div>
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener"
                className="group flex items-start gap-4 p-7 transition-colors duration-200 hover:bg-plum-100/80"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 ring-1 ring-plum-200 transition-colors duration-200 group-hover:bg-plum-700 group-hover:text-white">
                  <PinIcon className="size-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-plum-600">Visit Campus</p>
                  <p className="mt-1 font-display text-lg font-bold text-slate-900 group-hover:text-plum-900">
                    {site.branch}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">Manikbag, Sinhgad Rd, above Indian Overseas Bank</p>
                </div>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Full Campus Info + Embedded Map */}
      <section className="bg-white">
        <Reveal>
          <Location headingAs="h2" />
        </Reveal>
      </section>
    </>
  );
}
