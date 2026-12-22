import Image from "next/image";
import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { EnquirySection } from "@/components/EnquirySection";
import { Faq } from "@/components/Faq";
import {
  CertificateIcon,
  CosmetologyIcon,
  DoctorIcon,
  InjectablesIcon,
  ShieldCheckIcon,
  TrichologyIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { categories, courses, coursesIn, type CategoryId } from "@/lib/courses";
import { courseListJsonLd, faqJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

const whyIcons = [DoctorIcon, TrichologyIcon, InjectablesIcon, CertificateIcon, CosmetologyIcon];

export type TrackComparison = {
  title: string;
  subtitle: string;
  columns: [string, string];
  rows: { label: string; left: string; right: string }[];
};

export type TrackEssentials = {
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
};

export function TrackPage({
  categoryId,
  heroTitle,
  heroIntro,
  whyPoints,
  careerNote,
  extraFaqs,
  collageImages,
  comparison,
  essentials,
}: {
  categoryId: CategoryId;
  heroTitle: string;
  heroIntro: string;
  whyPoints: string[];
  careerNote: string;
  extraFaqs: { q: string; a: string }[];
  collageImages?: [{ src: string; alt: string }, { src: string; alt: string }];
  comparison?: TrackComparison;
  essentials?: TrackEssentials;
}) {
  const category = categories.find((c) => c.id === categoryId)!;
  const trackCourses = coursesIn(categoryId);
  const otherCourses = categories
    .filter((c) => c.id !== categoryId)
    .flatMap((c) => coursesIn(c.id))
    .slice(0, 3);

  const [collageLeft, collageRight] = collageImages ?? [
    { src: "/images/institute-training.jpg", alt: "Live clinical workshop demonstration" },
    { src: "/images/campus-interior.jpg", alt: "AIAMS Pune training suite" },
  ];

  return (
    <>
      <JsonLd data={courseListJsonLd} />
      <JsonLd data={faqJsonLd(extraFaqs)} />

      <PageHero
        title={heroTitle}
        intro={heroIntro}
        trail={[
          { name: "Courses", path: "/courses" },
          { name: category.label, path: category.href },
        ]}
        backgroundImage={category.image}
        backgroundAlt={category.headline}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquiry" className="btn btn-gold font-bold">
            Request Fees &amp; Batch Dates →
          </a>
          <a href="#programs" className="btn btn-ghost">
            Explore Curriculum
          </a>
        </div>
      </PageHero>

      {/* 1. Editorial Track Overview — White + Track-Specific Visual Collage */}
      <section className="bg-white py-16 lg:py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
              {category.label} · {site.branch}
            </p>
            <h2 className="mt-2.5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              {category.headline}
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">{careerNote}</p>

            {/* Eligibility Callout */}
            <Reveal delay={80} className="mt-6 flex items-start gap-3.5 rounded-2xl border border-gold-300/70 bg-gold-200/45 p-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-plum-700 ring-1 ring-gold-400/70">
                <ShieldCheckIcon className="size-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-plum-800">Who Can Apply</p>
                <p className="mt-1 text-sm font-medium leading-relaxed text-plum-900">
                  {category.eligibilitySummary}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-plum-100 py-5">
                <div>
                  <dt className="font-display text-2xl font-extrabold text-plum-800">
                    0{trackCourses.length}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">
                    {trackCourses.length === 1 ? "Flagship Program" : "Programs"}
                  </dd>
                </div>
                <div className="border-l border-plum-100 pl-4">
                  <dt className="font-display text-2xl font-extrabold text-plum-800">100%</dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">Supervised Practicals</dd>
                </div>
                <div className="border-l border-plum-100 pl-4">
                  <dt className="font-display text-2xl font-extrabold text-plum-800">Pune</dt>
                  <dd className="mt-0.5 text-xs font-medium text-slate-600">Sinhgad Rd Campus</dd>
                </div>
              </dl>
            </Reveal>
          </Reveal>

          <Reveal delay={120} className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-xl sm:col-span-2">
              <div className="relative aspect-[16/10]">
                <Image
                  src={category.image}
                  alt={category.headline}
                  fill
                  sizes="(min-width: 1024px) 45vw, 95vw"
                  className="object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-plum-900/80 via-transparent to-transparent"
                />
                <p className="absolute bottom-4 left-5 text-xs font-semibold text-white">
                  {category.label} Clinical Practice · Anand Nagar, Sinhgad Rd
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
              <div className="relative aspect-4/3">
                <Image
                  src={collageLeft.src}
                  alt={collageLeft.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
              <div className="relative aspect-4/3">
                <Image
                  src={collageRight.src}
                  alt={collageRight.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Programs & Curriculum Modules — Soft Lavender Band */}
      <section id="programs" className="border-y border-plum-200/70 bg-plum-50 py-16 lg:py-20">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
              Detailed Syllabus
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              {category.label} Programs &amp; Curriculum
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Preview every module below or open the dedicated course page for complete tables, FAQs and career pathways.
            </p>
          </Reveal>

          <div className="mt-10 space-y-10">
            {trackCourses.map((course, cIdx) => (
              <Reveal key={course.slug} delay={cIdx * 80}>
                <article className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
                  <div className="grid gap-0 lg:grid-cols-[0.42fr_0.58fr]">
                    <div className="relative min-h-[16rem] bg-plum-900">
                      <Image
                        src={course.image ?? category.image}
                        alt={course.name}
                        fill
                        sizes="(min-width: 1024px) 36vw, 95vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-linear-to-t from-plum-900/90 via-plum-900/35 to-transparent"
                      />
                      <div className="absolute inset-x-6 bottom-6 text-white">
                        <p className="text-xs font-bold uppercase tracking-widest text-gold-300">
                          {course.code} · {course.award}
                        </p>
                        <h3 className="mt-1.5 text-2xl font-bold leading-snug">{course.name}</h3>
                        <p className="mt-2 text-xs text-plum-100/90">{course.format}</p>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="leading-relaxed text-slate-600">{course.summary}</p>
                        <div className="mt-5 grid gap-3 sm:grid-cols-2">
                          {course.modules.map((mod, idx) => (
                            <Reveal
                              key={mod.title}
                              delay={Math.min(idx * 40, 240)}
                              className="rounded-xl border border-plum-200/70 bg-plum-50/70 p-4 transition duration-200 hover:bg-plum-100/60"
                            >
                              <p className="text-[11px] font-bold uppercase tracking-wider text-plum-600">
                                Module 0{idx + 1}
                              </p>
                              <h4 className="mt-1 text-sm font-bold text-slate-900">{mod.title}</h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                                {mod.topics.slice(0, 2).join(" · ")}
                              </p>
                            </Reveal>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-plum-100 pt-5">
                        <span className="text-xs font-semibold text-plum-700">
                          {course.modules.length} Core Modules · {course.trainingMode}
                        </span>
                        <Link href={`/courses/${course.slug}`} className="btn btn-primary">
                          Open {course.code} Course Page →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Side-by-Side Comparison + Training Essentials — Crisp White */}
      {(comparison || essentials) && (
        <section className="bg-white py-16 lg:py-20">
          <div className="container-x space-y-12">
            {comparison && (
              <Reveal>
                <div className="max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                    <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
                    Quick Comparison
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{comparison.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">{comparison.subtitle}</p>
                </div>

                {/* Mobile Stacked Comparison Cards */}
                <div className="mt-8 space-y-3 md:hidden">
                  {comparison.rows.map((row, idx) => (
                    <Reveal
                      key={row.label}
                      delay={Math.min(idx * 50, 250)}
                      className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-xs"
                    >
                      <p className="bg-plum-900 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-gold-300">
                        {row.label}
                      </p>
                      <dl className="divide-y divide-plum-100 text-sm">
                        <div className="p-4">
                          <dt className="text-[11px] font-bold uppercase tracking-wide text-plum-700">
                            {comparison.columns[0]}
                          </dt>
                          <dd className="mt-1 leading-relaxed text-slate-700">{row.left}</dd>
                        </div>
                        <div className="bg-plum-50/50 p-4">
                          <dt className="text-[11px] font-bold uppercase tracking-wide text-plum-700">
                            {comparison.columns[1]}
                          </dt>
                          <dd className="mt-1 leading-relaxed text-slate-700">{row.right}</dd>
                        </div>
                      </dl>
                    </Reveal>
                  ))}
                </div>

                {/* Desktop Side-by-Side Table */}
                <Reveal
                  delay={100}
                  className="mt-8 hidden overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card md:block"
                >
                  <table className="w-full text-left text-sm">
                    <thead className="bg-plum-900 bg-pattern-plum text-xs uppercase tracking-wider text-white">
                      <tr>
                        <th className="w-[24%] px-6 py-4 font-semibold">Feature</th>
                        <th className="w-[38%] px-6 py-4 font-semibold text-gold-300">{comparison.columns[0]}</th>
                        <th className="w-[38%] px-6 py-4 font-semibold text-gold-300">{comparison.columns[1]}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-plum-100">
                      {comparison.rows.map((row) => (
                        <tr key={row.label} className="align-top transition-colors hover:bg-plum-50/70">
                          <th scope="row" className="px-6 py-4 font-bold text-plum-900">
                            {row.label}
                          </th>
                          <td className="px-6 py-4 leading-relaxed text-slate-700">{row.left}</td>
                          <td className="px-6 py-4 leading-relaxed text-slate-700">{row.right}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Reveal>
              </Reveal>
            )}

            {essentials && (
              <Reveal delay={80}>
                <div className="overflow-hidden rounded-2xl border border-gold-300/70 bg-gold-200/40 p-6 sm:p-8 lg:p-10">
                  <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    <div>
                      <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-700">
                        <span aria-hidden className="h-0.5 w-6 bg-plum-700" />
                        {essentials.eyebrow}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-plum-900">{essentials.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-plum-900/85">{essentials.description}</p>
                    </div>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {essentials.items.map((item, idx) => (
                        <li key={item}>
                          <Reveal
                            delay={Math.min(idx * 50, 250)}
                            className="flex h-full items-start gap-3 rounded-xl border border-gold-300/70 bg-white/90 p-4 shadow-xs transition duration-200 hover:-translate-y-0.5"
                          >
                            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-plum-900 font-display text-[11px] font-bold text-gold-300">
                              0{idx + 1}
                            </span>
                            <span className="text-sm font-medium leading-snug text-slate-800">{item}</span>
                          </Reveal>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 3. Why This Track — Rich Dark Plum Showcase Band */}
      <section className="bg-plum-900 bg-pattern-plum py-16 text-white lg:py-20">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-gold-300">
              <span aria-hidden className="h-0.5 w-6 bg-gold-400" />
              Key Advantages
            </p>
            <h2 className="mt-2.5 text-2xl font-bold sm:text-3xl">
              Why Choose Our {category.label} Track in Pune
            </h2>
            <p className="mt-2 text-sm text-plum-100/90">
              Focused small-batch mentorship designed around clinical readiness, hygiene compliance and clear scope of practice.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whyPoints.map((pt, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <li key={pt}>
                  <Reveal
                    delay={idx * 60}
                    className="flex h-full items-start gap-4 rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs transition duration-200 hover:-translate-y-1 hover:border-gold-300/50 hover:bg-white/12"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-300/50 bg-gold-300/15 text-gold-300">
                      <Icon className="size-5" />
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-white/95">{pt}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 4. FAQs — Warm Champagne-Gold Band */}
      <section className="border-t border-gold-300/60 bg-gold-200/35 py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-700">
              <span aria-hidden className="h-0.5 w-6 bg-plum-700" />
              Common Questions
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{category.label} FAQs</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Straight answers on eligibility, clinical scope, schedules and campus training at Anand Nagar, Sinhgad Road.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Faq items={extraFaqs} />
          </Reveal>
        </div>
      </section>

      {/* 5. Primary Conversion CTA */}
      <EnquirySection
        title={`Enquire About ${category.label} Courses`}
        defaultCourse={trackCourses[0]?.code}
      />

      {/* 6. Explore Other Tracks — Secondary Cross-Link at Bottom */}
      <section className="border-t border-plum-100 bg-white py-16 lg:py-20">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-gold-500" />
                Still Exploring?
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Explore Other Tracks</h2>
            </div>
            <Link href="/courses" className="text-sm font-semibold text-plum-700 hover:underline">
              View all {courses.length} courses →
            </Link>
          </Reveal>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {otherCourses.map((course, idx) => (
              <Reveal key={course.slug} delay={idx * 70} className="h-full">
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
