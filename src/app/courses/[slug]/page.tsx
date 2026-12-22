import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseJumpNav, type JumpSection } from "@/components/CourseJumpNav";
import { EnquirySection } from "@/components/EnquirySection";
import { Faq } from "@/components/Faq";
import {
  BookOpenIcon,
  CertificateIcon,
  DoctorIcon,
  GraduationCapIcon,
  InjectablesIcon,
  PinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  TrichologyIcon,
  WhatsAppIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { categories, courses, getCourse } from "@/lib/courses";
import { founder, teamMembers } from "@/lib/faculty";
import { courseJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { fullAddress, mapLink, site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return pageMetadata({
    title: course.seoTitle,
    description: course.seoDescription,
    path: `/courses/${course.slug}`,
    keywords: course.seoKeywords,
  });
}

const jumpSections: JumpSection[] = [
  { id: "overview", label: "Overview" },
  { id: "who-its-for", label: "Who it's for" },
  { id: "curriculum", label: "Curriculum" },
  { id: "how-it-works", label: "How it works" },
  { id: "compare", label: "Compare" },
  { id: "why-aiams", label: "Why AIAMS" },
  { id: "faculty", label: "Faculty" },
  { id: "careers", label: "Careers" },
  { id: "fees", label: "Fees & Batches" },
  { id: "faqs", label: "FAQs" },
];

const highlightIcons = [TrichologyIcon, InjectablesIcon, ShieldCheckIcon, CertificateIcon];

const whyAiams = [
  {
    title: "Small-Batch Attention",
    text: "Focused learner cohorts so every trainee gets clear clinical demonstrations and individual doubt resolution.",
    Icon: GraduationCapIcon,
  },
  {
    title: "Practicing Clinician Faculty",
    text: "Learn directly from Dr. Abhimanyu Jagtap (Aesthetic Physician & Trichologist), Dr. Nilima Chavan, Dr. Madhuri Jagtap, Dr. Amit Gupta and Dr. Swapna Athavale.",
    Icon: DoctorIcon,
  },
  {
    title: "Anand Nagar, Sinhgad Rd Campus",
    text: "Conveniently located in Pune near Manikbag, easily reachable from Kothrud, Warje, Dhankawadi, Katraj and Deccan.",
    Icon: PinIcon,
  },
  {
    title: "Structured Practical Curriculum",
    text: "Balanced theory paired with diagnostic tools, sterile tray setup, safety drills and hands-on protocols.",
    Icon: BookOpenIcon,
  },
  {
    title: "Ethics & Scope Clarity",
    text: "Honest education clearly defining what doctors, clinic support teams and cosmetologists are authorised to practice.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Career & Clinic Guidance",
    text: "Practical guidance on clinic documentation, patient counselling, hygiene compliance and role readiness.",
    Icon: CertificateIcon,
  },
];

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const category = categories.find((c) => c.id === course.category)!;
  const facts = [
    ["Course Code", course.code],
    ["Credential", course.award],
    ["Track", category.label],
    ["Training Mode", course.trainingMode],
    ["Duration", course.duration ?? "Contact Admissions"],
    ["Eligibility", course.eligibility],
    ["Campus", site.branch],
  ];

  return (
    <>
      <JsonLd data={courseJsonLd(course)} />
      <JsonLd data={faqJsonLd(course.faqs)} />

      <PageHero
        tall
        title={`${course.name} (${course.code}) in Pune`}
        intro={course.summary}
        trail={[
          { name: "Courses", path: "/courses" },
          { name: category.label, path: category.href },
          { name: course.code, path: `/courses/${course.slug}` },
        ]}
        backgroundImage={course.image ?? "/images/institute-training.jpg"}
        backgroundAlt={`${course.name} training in Anand Nagar, Sinhgad Road, Pune`}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#fees" className="btn btn-gold font-bold">Get Fees &amp; Batch Dates →</a>
          <a href="#curriculum" className="btn btn-ghost">View Syllabus Table</a>
        </div>
      </PageHero>

      {/* Sticky Section Jump Navigation flush with bottom of initial viewport */}
      <CourseJumpNav items={jumpSections} />

      {/* 1. Overview — Crisp White + Warm Gold Highlights */}
      <section id="overview" className="bg-white py-16 lg:py-20">
        <Reveal className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
                Course Overview
              </p>
              <h2 className="mt-2.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                What is the {course.code} Course in Pune?
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-slate-600">
                {course.overview.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-plum-800">Key Practical Highlights</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {course.highlights.map((item, idx) => {
                  const Icon = highlightIcons[idx % highlightIcons.length];
                  return (
                    <Reveal key={item} delay={idx * 60}>
                      <div className="group flex h-full items-start gap-3.5 rounded-xl border border-gold-300/70 bg-gold-200/40 p-4 transition duration-200 hover:-translate-y-0.5 hover:bg-gold-200/65">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-plum-700 shadow-xs ring-1 ring-gold-400/70 transition-colors duration-200 group-hover:bg-plum-700 group-hover:text-white group-hover:ring-plum-700">
                          <Icon className="size-[18px]" />
                        </span>
                        <p className="text-sm font-semibold leading-snug text-plum-900">{item}</p>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <figure className="group overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
                <div className="relative aspect-4/3">
                  <Image
                    src={course.image ?? "/images/institute-training.jpg"}
                    alt={`${course.name} practical session in Pune`}
                    fill
                    sizes="(min-width: 1024px) 28vw, 48vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/85 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-4 bottom-3 text-xs font-semibold text-white">
                    {course.code} Clinical Focus &amp; Setup
                  </figcaption>
                </div>
              </figure>
              <figure className="group overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
                <div className="relative aspect-4/3">
                  <Image
                    src="/images/institute-training.jpg"
                    alt="Supervised training batch at AIAMS Sinhgad Road Pune"
                    fill
                    sizes="(min-width: 1024px) 28vw, 48vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/85 via-transparent to-transparent" />
                  <figcaption className="absolute inset-x-4 bottom-3 text-xs font-semibold text-white">
                    Supervised Sinhgad Rd Lab Demonstrations
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>

          <aside className="h-fit overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-xl lg:sticky lg:top-36">
            <div className="bg-plum-900 bg-pattern-plum px-6 py-6 text-white">
              <p className="text-xs font-semibold text-gold-300">Program Snapshot</p>
              <h3 className="mt-1 text-xl font-bold">{course.code} Quick Facts</h3>
            </div>
            <div className="p-6">
              <dl className="divide-y divide-plum-100 text-sm">
                {facts.map(([term, value]) => (
                  <div key={term} className="grid grid-cols-[6.75rem_1fr] gap-3 py-3">
                    <dt className="font-semibold text-slate-900">{term}</dt>
                    <dd className="text-slate-600">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 space-y-2.5">
                <a href="#enquiry" className="btn btn-primary w-full">Enquire for {course.code} →</a>
                <a
                  href={whatsappLink(`Hello AIAMS, please share fees, syllabus PDF and upcoming batch dates for ${course.code} (${course.name}) in Pune.`)}
                  target="_blank"
                  rel="noopener"
                  className="btn btn-outline w-full"
                >
                  <WhatsAppIcon className="size-5 shrink-0 text-[#128C7E]" /> WhatsApp Brochure
                </a>
              </div>
            </div>
          </aside>
        </Reveal>
      </section>

      {/* 2. Who It's For — Rich Plum Band + Soft Gold Scope Advisory */}
      <section id="who-its-for" className="bg-plum-800 bg-pattern-plum py-16 text-white lg:py-20">
        <Reveal className="container-x">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-gold-300">
              <span aria-hidden className="h-0.5 w-6 bg-gold-400" />
              Eligibility &amp; Target Audience
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Who is the {course.code} Course For?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-plum-100/90 sm:text-base">
              {course.eligibility}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {course.whoItsFor.map((item, idx) => (
              <Reveal
                key={item.title}
                delay={idx * 70}
                className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs transition duration-200 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-white/12"
              >
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gold-400/20 font-display text-xs font-bold text-gold-300">
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-100/85">{item.detail}</p>
              </Reveal>
            ))}
          </div>

          {course.scope && (
            <aside className="mt-8 flex flex-col gap-3 rounded-2xl border border-gold-300/70 bg-gold-200 p-6 text-plum-900 shadow-md sm:flex-row sm:items-start sm:gap-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-plum-900 text-gold-300">
                <ShieldCheckIcon className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-bold text-plum-900">Scope of Practice Advisory</h3>
                <p className="mt-1 text-sm leading-relaxed text-plum-900/90">{course.scope}</p>
              </div>
            </aside>
          )}
        </Reveal>
      </section>

      {/* 3. Curriculum (Structured Table) */}
      <section id="curriculum" className="bg-white py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
                Detailed Syllabus
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {course.code} Curriculum &amp; Practical Breakdown
              </h2>
            </div>
            <a href="#enquiry" className="text-sm font-semibold text-plum-700 hover:underline">
              Request full syllabus PDF on WhatsApp →
            </a>
          </div>

          <div className="mt-8 space-y-4 md:hidden">
            {course.modules.map((mod, idx) => (
              <div key={mod.title} className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
                <div className="border-b border-plum-100 bg-plum-900 bg-pattern-plum px-5 py-3.5 text-white">
                  <span className="inline-block rounded-full bg-gold-300/20 px-2.5 py-0.5 text-[11px] font-bold text-gold-300">
                    Module 0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold">{mod.title}</h3>
                </div>
                <div className="space-y-4 p-5 text-sm">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-plum-600">Core Theory Topics</p>
                    <ul className="mt-2 space-y-1.5 text-slate-600">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-plum-600" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-gold-300/70 bg-gold-200/50 px-3.5 py-3 text-xs font-semibold leading-relaxed text-plum-900">
                    <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-plum-700">
                      Hands-On / Practical Focus
                    </span>
                    {mod.practical}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 hidden overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead className="bg-plum-900 bg-pattern-plum text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Module</th>
                    <th className="px-6 py-4 font-semibold">Core Theory Topics</th>
                    <th className="px-6 py-4 font-semibold">Hands-On / Practical Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-plum-100">
                  {course.modules.map((mod, idx) => (
                    <tr key={mod.title} className="align-top transition-colors hover:bg-plum-50/70">
                      <td className="px-6 py-5">
                        <span className="inline-block rounded-full bg-plum-100 px-2.5 py-0.5 text-[11px] font-bold text-plum-800">
                          Module 0{idx + 1}
                        </span>
                        <span className="mt-2 block font-display text-base font-bold text-slate-900">{mod.title}</span>
                      </td>
                      <td className="px-6 py-5">
                        <ul className="space-y-1.5 text-slate-600">
                          {mod.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-plum-600" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="px-6 py-5">
                        <span className="inline-block rounded-xl border border-gold-300/70 bg-gold-200/50 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-plum-900">
                          {mod.practical}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. How It Works — Warm Champagne-Gold Band */}
      <section id="how-it-works" className="border-y border-gold-300/70 bg-gold-200/45 py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wide text-plum-700">Training Methodology</p>
            <h2 className="mt-2 text-2xl font-bold text-plum-900 sm:text-3xl">How {course.code} Works at {site.shortCode}</h2>
          </div>

          <div className="relative mt-12">
            <div
              aria-hidden
              className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-7 hidden h-px bg-linear-to-r from-gold-400 via-plum-600 to-gold-400 lg:block"
            />
            <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {course.howItWorks.map((stage, idx) => (
                <li key={stage.step}>
                  <Reveal
                    delay={idx * 75}
                    className="flex h-full flex-col items-center rounded-2xl border border-gold-300/60 bg-white p-6 text-center shadow-card transition duration-200 hover:-translate-y-1"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-plum-900 font-display text-lg font-extrabold text-gold-300 shadow-md ring-4 ring-gold-200">
                      {stage.step}
                    </span>
                    <h3 className="mt-5 text-base font-bold text-slate-900">{stage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{stage.detail}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* 5. Compare All AIAMS Programs */}
      <section id="compare" className="bg-plum-50 py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
              Program Comparison
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Compare {course.code} with Other {site.shortCode} Pune Courses
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              See which course best fits your qualification, clinical scope and career goal.
            </p>
          </div>

          <div className="mt-8 space-y-3 md:hidden">
            {courses.map((item, idx) => {
              const isCurrent = item.slug === course.slug;
              const cat = categories.find((c) => c.id === item.category)!;
              return (
                <Reveal
                  key={item.slug}
                  delay={Math.min(idx * 50, 250)}
                  className={`rounded-2xl border p-4 shadow-xs ${
                    isCurrent
                      ? "border-plum-400 bg-plum-100/85"
                      : "border-plum-200/80 bg-white"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-display text-base font-bold text-plum-900">{item.code}</span>
                      {isCurrent && (
                        <span className="ml-2 rounded-full bg-plum-700 px-2 py-0.5 text-[10px] font-semibold text-white">
                          Viewing
                        </span>
                      )}
                      <p className="mt-0.5 text-xs font-medium text-slate-600">{item.name}</p>
                    </div>
                    {isCurrent ? (
                      <a href="#fees" className="shrink-0 text-xs font-bold text-plum-800 underline">
                        Check Fees
                      </a>
                    ) : (
                      <Link href={`/courses/${item.slug}`} className="shrink-0 text-xs font-bold text-plum-700 hover:underline">
                        View →
                      </Link>
                    )}
                  </div>
                  <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-plum-200/60 pt-3 text-xs">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Track</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{cat.label}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Credential</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{item.award}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Modules</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{item.modules.length} Modules</dd>
                    </div>
                  </dl>
                </Reveal>
              );
            })}
          </div>

          <Reveal
            delay={90}
            className="mt-8 hidden overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card md:block"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[46rem] text-left text-sm">
                <thead className="bg-plum-900 bg-pattern-plum text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Program</th>
                    <th className="px-5 py-4 font-semibold">Who It&apos;s For</th>
                    <th className="px-5 py-4 font-semibold">Credential</th>
                    <th className="px-5 py-4 font-semibold">Modules</th>
                    <th className="px-5 py-4 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-plum-100">
                  {courses.map((item) => {
                    const isCurrent = item.slug === course.slug;
                    const cat = categories.find((c) => c.id === item.category)!;
                    return (
                      <tr
                        key={item.slug}
                        className={isCurrent ? "bg-plum-100/85" : "transition-colors hover:bg-plum-50/60"}
                      >
                        <td className="px-5 py-4">
                          <span className="font-display font-bold text-plum-900">{item.code}</span>
                          {isCurrent && (
                            <span className="ml-2 rounded-full bg-plum-700 px-2 py-0.5 text-[10px] font-semibold text-white">
                              Viewing
                            </span>
                          )}
                          <span className="mt-0.5 block text-xs text-slate-600">{item.name}</span>
                        </td>
                        <td className="px-5 py-4 text-slate-700">{cat.label}</td>
                        <td className="px-5 py-4 text-slate-700">{item.award}</td>
                        <td className="px-5 py-4 text-slate-700">{item.modules.length} Modules</td>
                        <td className="px-5 py-4">
                          {isCurrent ? (
                            <a href="#fees" className="text-xs font-bold text-plum-800 underline">
                              Check Fees
                            </a>
                          ) : (
                            <Link href={`/courses/${item.slug}`} className="text-xs font-bold text-plum-700 hover:underline">
                              View Course →
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Reveal>
      </section>

      {/* 6. Why AIAMS — Clean 2-Column Editorial List (distinct from card grids) */}
      <section id="why-aiams" className="bg-white py-16 lg:py-20">
        <Reveal className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
              Why Choose {site.shortCode}
            </p>
            <h2 className="mt-2 text-2xl font-bold leading-snug text-slate-900 sm:text-3xl">
              Why Study {course.code} at Ariix Institute, Pune?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Built around supervised practicals, transparent ethics and personal guidance at our Anand Nagar, Sinhgad
              Road campus.
            </p>
            <div className="mt-6 rounded-2xl bg-gold-200/55 p-5 text-sm text-plum-900">
              <p className="font-bold">Want to inspect our training rooms first?</p>
              <p className="mt-1 text-plum-900/85">Schedule a walk-in visit and speak directly with faculty.</p>
              <a href={site.phoneHref} className="mt-3 inline-flex items-center gap-1.5 font-bold text-plum-800 underline">
                <PhoneIcon className="size-4" /> {site.phone}
              </a>
            </div>
          </div>

          <ul className="grid gap-x-8 gap-y-2 divide-y divide-plum-100 border-y border-plum-100 sm:grid-cols-2 sm:divide-y-0">
            {whyAiams.map(({ title, text, Icon }, idx) => (
              <li key={title} className="border-b border-plum-100 py-6">
                <Reveal delay={idx * 50} className="group flex items-start gap-4 transition duration-200 hover:translate-x-1">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 ring-1 ring-plum-200/90 transition-colors duration-200 group-hover:bg-plum-700 group-hover:text-white group-hover:ring-plum-700">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* 7. Faculty */}
      <section id="faculty" className="border-t border-plum-200/70 bg-plum-50 py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
                Faculty &amp; Mentorship
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Learn From Practicing Clinicians</h2>
            </div>
            <Link href="/about" className="text-sm font-semibold text-plum-700 hover:underline">
              About our institute →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card sm:flex-row lg:col-span-2">
              <div className="relative aspect-[4/5] shrink-0 bg-plum-100 sm:aspect-auto sm:w-56">
                <Image
                  src={founder.photo!}
                  alt={`${founder.name} – ${founder.role}, ${founder.titleLine}`}
                  fill
                  sizes="(min-width: 640px) 224px, 95vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-6 sm:p-8">
                <p className="text-xs font-semibold text-plum-600">{founder.role}</p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">{founder.name}</h3>
                <p className="mt-0.5 text-sm font-semibold text-plum-800">{founder.titleLine}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{founder.bio}</p>
              </div>
            </article>

            {teamMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 65}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card sm:flex-row">
                  {member.photo ? (
                    <div className="relative aspect-[4/5] shrink-0 bg-plum-100 sm:aspect-auto sm:w-40">
                      <Image
                        src={member.photo}
                        alt={`${member.name}${member.qualification ? ` (${member.qualification})` : ""} – ${member.titleLine}`}
                        fill
                        sizes="(min-width: 640px) 160px, 95vw"
                        className="object-cover object-top"
                      />
                      {member.qualification && (
                        <span className="absolute bottom-2.5 left-2.5 rounded-full bg-plum-900/85 px-2.5 py-0.5 text-[10px] font-semibold text-gold-200 backdrop-blur-xs">
                          {member.qualification}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex shrink-0 flex-col items-center justify-center bg-plum-900 bg-pattern-plum px-6 py-7 text-center text-white sm:w-40">
                      <span className="grid size-16 place-items-center rounded-full border-2 border-gold-300/70 bg-white/10 font-display text-xl font-extrabold text-gold-300">
                        {member.initials}
                      </span>
                      {member.qualification && (
                        <span className="mt-2.5 text-[11px] font-semibold text-plum-100">{member.qualification}</span>
                      )}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                    <p className="text-xs font-semibold text-plum-600">{member.role}</p>
                    <h3 className="mt-1 text-lg font-bold text-slate-900">{member.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-plum-800">{member.titleLine}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 8. Career Opportunities */}
      <section id="careers" className="bg-plum-900 bg-pattern-plum py-16 text-white lg:py-20">
        <Reveal className="container-x">
          <p className="text-xs font-semibold tracking-wide text-gold-300">Career Opportunities</p>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            Career Pathways After {course.code} in Pune &amp; Beyond
          </h2>
          <div className={`mt-8 grid gap-6 ${course.outcomes.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
            {course.outcomes.map((outcome, i) => (
              <Reveal
                key={outcome.title}
                delay={i * 70}
                className="relative h-full overflow-hidden rounded-2xl border border-gold-300/25 bg-white/8 p-6 backdrop-blur-xs transition duration-200 hover:-translate-y-1 hover:border-gold-300/55 hover:bg-white/12"
              >
                <span className="inline-block rounded-full bg-gold-400/20 px-2.5 py-0.5 font-display text-[11px] font-bold text-gold-300">
                  Pathway 0{i + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-white">{outcome.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-plum-100/90">{outcome.detail}</p>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 9. Batches, Fees & Admissions Checklist — Soft Champagne-Gold Band */}
      <section id="fees" className="bg-gold-200/35 py-16 lg:py-20">
        <Reveal className="container-x grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
            <div className="bg-plum-900 bg-pattern-plum px-8 py-6 text-white">
              <p className="text-xs font-semibold text-gold-300">Fees &amp; Upcoming Batches</p>
              <h2 className="mt-1 text-2xl font-bold">Batch Schedule &amp; Fee Structure</h2>
            </div>
            <div className="p-8">
              <p className="text-sm leading-relaxed text-slate-600">
                Because {site.shortCode} runs focused small-batch practical intakes at our Anand Nagar, Sinhgad Road
                campus, contact our admissions desk for the latest batch dates, syllabus brochure and exact course fee.
              </p>
              <dl className="mt-6 divide-y divide-plum-100 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-slate-900">Training Mode</dt>
                  <dd className="text-right text-slate-600">{course.trainingMode}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-slate-900">Campus Location</dt>
                  <dd className="text-right text-slate-600">Anand Nagar, Sinhgad Rd, Pune 411051</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="font-semibold text-slate-900">Course Fee &amp; Dates</dt>
                  <dd className="text-right font-semibold text-plum-700">Available on Call / WhatsApp</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn btn-primary">
                  <PhoneIcon className="size-4 text-gold-300" /> Call {site.phone}
                </a>
                <a href={mapLink} target="_blank" rel="noopener" className="btn btn-outline bg-white">
                  <PinIcon className="size-4" /> Campus Directions
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-gold-300/70 bg-white shadow-card">
            <div className="border-b border-gold-300/60 bg-gold-200/70 px-8 py-6">
              <p className="text-xs font-semibold text-plum-800">Admissions Checklist</p>
              <h2 className="mt-1 text-2xl font-bold text-plum-900">Documents Required to Enroll</h2>
            </div>
            <div className="p-8">
              <p className="text-sm leading-relaxed text-slate-600">
                Keep the following documents ready when confirming your seat at our Sinhgad Road, Pune campus:
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                {course.admissionChecklist.map((item, idx) => (
                  <li key={item} className="flex items-start gap-3 rounded-xl bg-plum-50 px-4 py-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-plum-800 font-display text-[11px] font-bold text-gold-300">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl border border-gold-300/60 bg-gold-200/40 p-4 text-xs leading-relaxed text-plum-900">
                <strong>Campus Address:</strong> {fullAddress}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 10. FAQs */}
      <section id="faqs" className="bg-white py-16 lg:py-20">
        <Reveal className="container-x grid gap-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
              Admissions Help
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{course.code} Course FAQs</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Common questions asked by prospective learners in Pune about eligibility, practicals, certification and fees.
            </p>
          </div>
          <Faq items={course.faqs} />
        </Reveal>
      </section>

      <EnquirySection title={`Get ${course.code} Fees & Batch Dates`} defaultCourse={course.code} />
    </>
  );
}
