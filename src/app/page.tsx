import Image from "next/image";
import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { EnquirySection } from "@/components/EnquirySection";
import { Faq } from "@/components/Faq";
import { HeroSlider, type Slide } from "@/components/HeroSlider";
import {
  BookOpenIcon,
  CertificateIcon,
  DoctorIcon,
  GraduationCapIcon,
  InjectablesIcon,
  MessageSquareIcon,
  PhoneIcon,
  PinIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Location } from "@/components/Location";
import { Reveal } from "@/components/Reveal";
import { SectionBand } from "@/components/SectionBand";
import { categories, courses, coursesIn } from "@/lib/courses";
import { courseListJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `${site.legalName} (${site.shortCode}) – Cosmetology & Trichology Institute in Pune`,
  description: site.description,
  path: "/",
});

const slides: Slide[] = [
  {
    eyebrow: "Anand Nagar, Sinhgad Rd, Pune · Admissions Open",
    title: "Ariix Institute of Aesthetic Medicine & Surgery",
    text: "Clinical, procedure-focused training for medical doctors (PGDMT, PGDCC), hands-on workshops (CCHT, CCI), and non-doctor career programs (CMM, DCT).",
    href: "/courses",
    cta: "Explore All Courses",
    codes: courses.map((c) => c.code),
    image: "/images/hero-academy.jpg",
    imageAlt: "Doctors and cosmetology trainees at AIAMS Anand Nagar, Sinhgad Rd, Pune",
  },
  {
    eyebrow: "For Doctors · MBBS, BDS, BAMS, BHMS, BUMS",
    title: "Advance Your Practice in Trichology & Cosmetology",
    text: "Post Graduate Diplomas in Medical Trichology (PGDMT) and Clinical Cosmetology (PGDCC) covering trichoscopy, PRP, GFC, peels, lasers and anti-aging.",
    href: "/for-doctors",
    cta: "Explore Doctor Track",
    codes: ["PGDMT", "PGDCC"],
    image: "/courses/pgdmt.jpg",
    imageAlt: "Medical trichology scalp diagnosis with digital trichoscope",
  },
  {
    eyebrow: "For Non-Doctors · Career Programs",
    title: "Launch Your Career in Aesthetics & PMU",
    text: "Master golden-ratio microblading & micropigmentation (CMM) or earn the Diploma in Cosmetology & Trichology (DCT).",
    href: "/for-non-doctors",
    cta: "Explore Career Courses",
    codes: ["CMM", "DCT"],
    image: "/courses/cmm.jpg",
    imageAlt: "Precision microblading and brow mapping studio training",
  },
];

const reasons = [
  {
    title: "Focused Curriculum",
    text: "Structured modules across medical trichology, hair transplant assistance, injectables support, PMU and cosmetology.",
    Icon: BookOpenIcon,
  },
  {
    title: "Procedure-Ready Training",
    text: "Theory paired directly with live demonstrations, instrument setup and supervised practical practice.",
    Icon: InjectablesIcon,
  },
  {
    title: "Clear Scope of Practice",
    text: "Every track defines exact clinical boundaries for doctors versus clinic support teams and cosmetologists.",
    Icon: DoctorIcon,
  },
  {
    title: "Sterility & Client Safety",
    text: "Autoclave hygiene, bloodborne precautions, informed consent and aftercare protocols taught throughout.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Clinic & Career Guidance",
    text: "Practical mentorship on clinic readiness, patient communication, portfolio building and job placement prep.",
    Icon: CertificateIcon,
  },
  {
    title: "Prime Sinhgad Rd Location",
    text: "Centrally located at Manikbag, Anand Nagar, Sinhgad Road, convenient for learners from Kothrud, Warje, Dhankawadi, Katraj and Deccan.",
    Icon: PinIcon,
  },
];

const practicalGallery = [
  {
    src: "/courses/pgdmt.jpg",
    tag: "Suite 01",
    title: "Diagnostic Trichoscopy",
    caption: "Scalp & follicle evaluation for medical trichology",
  },
  {
    src: "/courses/chtt.jpg",
    tag: "Suite 02",
    title: "Hairline & Graft Workflows",
    caption: "Sterile OT setup & follicular unit handling",
  },
  {
    src: "/images/prp-lab.jpg",
    tag: "Suite 03",
    title: "PRP & GFC Preparation",
    caption: "Centrifugation & regenerative scalp protocols",
  },
  {
    src: "/courses/dctt.jpg",
    tag: "Suite 04",
    title: "Clinical Skin Aesthetics",
    caption: "Hydradermabrasion, facials & device safety",
  },
];

const steps = [
  {
    title: "Enquire",
    text: "Call or submit your details on WhatsApp for the track that matches your goal.",
    Icon: MessageSquareIcon,
  },
  {
    title: "Counselling",
    text: "Verify your eligibility, review the detailed syllabus, fees and upcoming batch dates.",
    Icon: DoctorIcon,
  },
  {
    title: "Reserve Seat",
    text: "Complete registration and documentation for our small-batch Pune intake.",
    Icon: CertificateIcon,
  },
  {
    title: "Clinical Training",
    text: "Attend classroom lectures, live demos and hands-on practical assessments.",
    Icon: GraduationCapIcon,
  },
];

const faqs = [
  {
    q: "Where is Ariix Institute (AIAMS) located in Pune?",
    a: "Our campus is at 2nd Floor, Subhadra Smruti Building, Manikbag, Sinhgad Rd, opposite Indian Oil Petrol Pump, above Indian Overseas Bank, Anand Nagar, Pune, Maharashtra 411051.",
  },
  {
    q: "Which courses are offered for Doctors vs. Non-Doctors?",
    a: "For Doctors (MBBS, BDS, BAMS, BHMS, BUMS) we offer Post Graduate Diploma in Medical Trichology (PGDMT) and Post Graduate Diploma in Clinical Cosmetology (PGDCC). For Non-Doctors we offer Certificate in Microblading & Micropigmentation (CMM) and Diploma in Cosmetology & Trichology (DCT). We also conduct Certificate Course in Hair Transplant (CCHT) and Certificate Course in Injectables (CCI) workshops.",
  },
  {
    q: "Do I need a medical degree for CMM or DCT?",
    a: "No. Both CMM and DCT are designed specifically for non-doctors, beauty professionals and fresh career starters.",
  },
  {
    q: "How do I check fees, duration and upcoming batch dates?",
    a: `Call our Pune admissions helpline at ${site.phone} or use the WhatsApp enquiry form below to receive the current batch calendar and fee sheet.`,
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={courseListJsonLd} />
      <JsonLd data={faqJsonLd(faqs)} />
      <HeroSlider slides={slides} phoneHref={site.phoneHref} />

      {/* About AIAMS Showcase + Unified Why-Choose Matrix */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
                About {site.shortCode} · Sinhgad Rd, Pune
              </p>
              <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                {site.legalName}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-600">
                We deliver structured, practical education in medical trichology, clinical cosmetology
                and aesthetic clinic support from our Anand Nagar, Sinhgad Road campus in Pune.
              </p>
              <p className="mt-3 leading-relaxed text-slate-600">
                Every program is tailored to the learner&apos;s background so registered doctors, clinic
                teams and career starters train in focused small batches designed for real practice.
              </p>

              <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-plum-100 py-5">
                <div>
                  <dt className="font-display text-2xl font-extrabold text-plum-800">03</dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">Dedicated Tracks</dd>
                </div>
                <div className="border-l border-plum-100 pl-4">
                  <dt className="font-display text-2xl font-extrabold text-plum-800">0{courses.length}</dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">Career Programs</dd>
                </div>
                <div className="border-l border-plum-100 pl-4">
                  <dt className="font-display text-2xl font-extrabold text-plum-800">100%</dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">Practical Focus</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/about" className="btn btn-primary">Discover {site.shortCode} →</Link>
                <Link href="/courses" className="btn btn-outline bg-white">Compare All {courses.length} Courses</Link>
              </div>
            </div>

            {/* Balanced side-by-side editorial photography */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/institute-training.jpg"
                    alt="Supervised hands-on clinical aesthetics training at AIAMS Pune"
                    fill
                    sizes="(min-width: 1024px) 25vw, 48vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-plum-900/80 via-transparent to-transparent"
                  />
                  <p className="absolute inset-x-4 bottom-4 text-xs font-semibold leading-snug text-white">
                    Live Clinical Demonstrations
                  </p>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg sm:mt-8">
                <div className="relative aspect-[4/5]">
                  <Image
                    src="/images/campus-interior.jpg"
                    alt="AIAMS Pune consultation and training suite"
                    fill
                    sizes="(min-width: 1024px) 25vw, 48vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-plum-900/80 via-transparent to-transparent"
                  />
                  <p className="absolute inset-x-4 bottom-4 text-xs font-semibold leading-snug text-white">
                    {site.branch}
                  </p>
                </div>
              </div>
            </div>
          </div>
          </Reveal>

          {/* Unified Architectural Why-AIAMS Matrix — Soft Light Purple Hover */}
          <Reveal delay={100}>
            <div className="mt-16 overflow-hidden rounded-2xl border border-plum-200/80 bg-plum-50/40 shadow-card">
              <div className="grid divide-y divide-plum-100 sm:grid-cols-2 lg:grid-cols-3 lg:divide-y-0">
                {reasons.map(({ title, text, Icon }, i) => (
                  <div
                    key={title}
                    className={`group relative bg-white p-7 transition-colors duration-200 hover:bg-plum-100/90 sm:p-8 ${
                      i < 3 ? "lg:border-b lg:border-plum-100" : ""
                    } ${i % 3 !== 2 ? "lg:border-r lg:border-plum-100" : ""} ${
                      i % 2 === 0 ? "sm:border-r sm:border-plum-100 lg:border-r" : "sm:border-r-0"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-11 place-items-center rounded-xl bg-plum-100 text-plum-700 transition-colors duration-200 group-hover:bg-plum-600 group-hover:text-white">
                        <Icon className="size-5" />
                      </span>
                      <span aria-hidden className="font-display text-2xl font-extrabold text-plum-100 transition-colors duration-200 group-hover:text-plum-300">
                        0{i + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-plum-900">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-slate-700">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Cosmetology Courses — 3-Track Showcase */}
      <SectionBand
        title="Our Cosmetology Courses"
        subtitle="Dedicated training tracks structured by clinical background and career goals."
      />
      <section aria-label="Course categories" className="grid md:grid-cols-3">
        {categories.map((category, i) => (
          <Reveal key={category.id} delay={i * 90} className="flex">
            <Link
              href={category.href}
              className="group relative flex min-h-72 w-full flex-col justify-end overflow-hidden border-b border-white/15 p-8 text-white md:border-b-0 md:border-r md:last:border-r-0"
            >
              <Image
                src={category.image}
                alt={category.label}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden
                className={`absolute inset-0 ${
                  [
                    "bg-linear-to-t from-plum-900 via-plum-800/85 to-plum-700/60",
                    "bg-linear-to-t from-plum-900 via-plum-900/85 to-plum-800/60",
                    "bg-linear-to-t from-plum-900 via-plum-800/85 to-plum-600/60",
                  ][i]
                }`}
              />
              <span aria-hidden className="absolute right-6 top-4 font-display text-7xl font-bold text-white/12 transition group-hover:text-white/20">
                0{i + 1}
              </span>
              <div className="relative">
                <h3 className="text-2xl font-bold text-white">{category.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-50/90">{category.blurb}</p>
                <ul className="mt-4 space-y-1.5 border-t border-white/15 pt-4 text-sm font-semibold text-gold-300">
                  {coursesIn(category.id).map((c) => (
                    <li key={c.slug} className="flex items-start gap-2 leading-snug">
                      <span aria-hidden className="mt-0.5 text-gold-400">•</span>
                      <span>{c.name}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-200 transition-transform duration-200 group-hover:translate-x-1">
                  Explore Track →
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </section>

      {/* Our Flagship Programs */}
      <section className="container-x py-16 lg:py-20">
        <Reveal className="text-center">
          <p className="text-xs font-semibold tracking-wide text-plum-600">
            Certified Programs in Pune
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Our Flagship Programs</h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Explore dedicated course details, syllabus modules, eligibility and career scope for each program.
          </p>
        </Reveal>
        <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-12">
          {courses.map((course, idx) => (
            <Reveal
              key={course.slug}
              delay={idx * 70}
              className="grid w-full sm:w-[calc(50%-1.25rem)] lg:w-[calc((100%-5rem)/3)]"
            >
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Dark Plum Bento Mosaic — Inside Our Clinical Training Suites */}
      <section className="bg-linear-to-b from-plum-900 via-plum-800 to-plum-900 py-18 text-white lg:py-22">
        <Reveal className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gold-300">
                Practical Exposure
              </p>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
                Inside Our Clinical Training Suites
              </h2>
            </div>
            <Link href="/courses" className="text-sm font-semibold text-gold-300 transition hover:text-gold-200">
              Compare detailed syllabi →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
            {practicalGallery.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 75}
                className={
                  idx === 0
                    ? "md:col-span-2 lg:col-span-2 lg:row-span-2"
                    : idx === 3
                      ? "md:col-span-2 lg:col-span-2"
                      : ""
                }
              >
                <figure className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-plum-900 shadow-xl">
                  <div
                    className={`relative w-full overflow-hidden ${
                      idx === 0
                        ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[26rem]"
                        : idx === 3
                          ? "aspect-[16/7]"
                          : "aspect-4/3"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes={idx === 0 ? "(min-width: 1024px) 48vw, 95vw" : "(min-width: 1024px) 24vw, 48vw"}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-plum-900/90 via-plum-900/20 to-transparent"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-gold-300/50 bg-plum-900/70 px-3 py-1 text-[11px] font-semibold tracking-wide text-gold-300 backdrop-blur-xs">
                      {item.tag}
                    </span>
                    <figcaption className="absolute inset-x-5 bottom-5">
                      <p className={`font-display font-bold text-white ${idx === 0 ? "text-xl sm:text-2xl" : "text-base"}`}>
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs text-plum-100/90 sm:text-sm">{item.caption}</p>
                    </figcaption>
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Connected Journey Timeline — How Admission Works */}
      <section className="relative overflow-hidden bg-white py-18 lg:py-22">
        <Reveal className="container-x">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wide text-plum-600">
              Simple 4-Step Intake
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">How Admission Works</h2>
          </div>

          <div className="relative mt-14">
            <div
              aria-hidden
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-9 hidden h-px bg-linear-to-r from-plum-200 via-gold-400 to-plum-200 lg:block"
            />
            <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {steps.map(({ title, text, Icon }, i) => (
                <li key={title}>
                  <Reveal delay={i * 80} className="flex flex-col items-center text-center">
                    <div className="relative grid size-18 place-items-center rounded-full bg-linear-to-br from-plum-900 via-plum-700 to-plum-600 text-gold-300 shadow-card ring-8 ring-plum-50">
                      <Icon className="size-7" />
                      <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-gold-metallic font-display text-[11px] font-extrabold text-plum-900 shadow-xs">
                        {i + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-slate-900">{title}</h3>
                    <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-slate-600">{text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <EnquirySection />

      {/* Static 2-Column FAQ Section */}
      <section className="bg-plum-50 py-18 lg:py-22">
        <Reveal className="container-x grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold tracking-wide text-plum-600">
              Admissions Help
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Quick answers on eligibility, tracks, practical training and campus visits at our Sinhgad Road, Pune institute.
            </p>
            <a href={site.phoneHref} className="btn btn-primary mt-6">
              <PhoneIcon className="size-4 text-gold-300" /> Ask a Counsellor
            </a>
          </div>
          <Faq items={faqs} />
        </Reveal>
      </section>

      <SectionBand title="Visit Our Sinhgad Road, Pune Campus" />
      <Location />
    </>
  );
}
