import { courseMenu } from "@/lib/courses";
import { site, whatsappLink } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { DoctorIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function EnquirySection({
  title = "Book Free Career Counselling & Batch Schedule",
  defaultCourse,
}: {
  title?: string;
  defaultCourse?: string;
}) {
  return (
    <section id="enquiry" className="relative z-20 overflow-x-clip bg-plum-100/55 py-14 sm:py-18 lg:py-22">
      <div className="container-x">
        <Reveal>
          <div className="grid w-full min-w-0 rounded-2xl border border-plum-200/80 bg-white shadow-2xl lg:grid-cols-[0.95fr_1.15fr]">
            {/* Rich plum editorial left column */}
            <Reveal
              delay={60}
              className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-t-2xl bg-linear-to-br from-plum-900 via-plum-800 to-plum-700 p-6 text-white sm:p-10 lg:rounded-l-2xl lg:rounded-tr-none lg:p-12"
            >
            <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-gold-400/15 blur-2xl" />
            <span aria-hidden className="pointer-events-none absolute -bottom-20 -left-12 size-64 rounded-full bg-plum-500/30 blur-2xl" />
            <div className="relative">
              <p className="text-xs font-semibold tracking-wide text-gold-300">
                Pune Admissions Desk
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-snug sm:text-3xl">{title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-plum-100/90 sm:text-base">
                Speak directly with our academic counsellors at {site.branch} for upcoming batch dates,
                fee structure, eligibility checks and syllabus brochures.
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-plum-50">
                <li className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-300">
                    <DoctorIcon className="size-4" />
                  </span>
                  One-on-one track selection for Doctors &amp; Non-Doctors
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10 text-gold-300">
                    <PinIcon className="size-4" />
                  </span>
                  Walk-in campus tour &amp; lab preview on Sinhgad Road, Pune
                </li>
              </ul>
            </div>

            <div className="relative mt-8 flex min-w-0 flex-col gap-3 border-t border-white/15 pt-6 sm:flex-row sm:flex-wrap">
              <a href={site.phoneHref} className="btn btn-gold w-full justify-center !py-2.5 text-xs font-bold sm:w-auto">
                <PhoneIcon className="size-4 shrink-0" /> {site.phone}
              </a>
              <a
                href={whatsappLink(`Hello ${site.name}, I would like counselling details.`)}
                target="_blank"
                rel="noopener"
                className="btn btn-ghost w-full justify-center !py-2.5 text-xs sm:w-auto"
              >
                <WhatsAppIcon className="size-5 shrink-0 text-[#25D366]" /> WhatsApp Desk
              </a>
            </div>
            </Reveal>

            {/* Crisp white admissions form right column */}
            <Reveal delay={140} className="relative flex min-w-0 flex-col justify-center rounded-b-2xl bg-white p-6 sm:p-10 lg:rounded-r-2xl lg:rounded-bl-none lg:p-12">
              <p className="text-xs font-semibold tracking-wide text-plum-600">
                Quick WhatsApp Enquiry
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-slate-900">
                Receive Fees, Duration &amp; Syllabus
              </h3>
              <p className="mt-1.5 text-sm text-slate-500">
                Fill in your details and continue directly with our admissions team on WhatsApp.
              </p>
              <div className="mt-6">
                <EnquiryForm menu={courseMenu} whatsapp={site.whatsapp} defaultCourse={defaultCourse} />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
