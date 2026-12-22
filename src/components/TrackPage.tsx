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

export function TrackPage({
  categoryId,
  heroTitle,
  heroIntro,
  whyPoints,
  careerNote,
  extraFaqs,
}: {
  categoryId: CategoryId;
  heroTitle: string;
  heroIntro: string;
  whyPoints: string[];
  careerNote: string;
  extraFaqs: { q: string; a: string }[];
}) {
  const category = categories.find((c) => c.id === categoryId)!;
  const trackCourses = coursesIn(categoryId);
  const otherCourses = categories
    .filter((c) => c.id !== categoryId)
    .flatMap((c) => coursesIn(c.id))
    .slice(0, 3);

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

      {/* 1. Editorial Track Overview — White + Visual Collage */}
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
                  src="/images/institute-training.jpg"
                  alt="Live clinical workshop demonstration"
                  fill
                  sizes="(min-width: 1024px) 22vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
              <div className="relative aspect-4/3">
                <Image
                  src="/images/campus-interior.jpg"
                  alt="AIAMS Pune training suite"
                  fill
                  sizes="(min-width: 1024px) 22vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Programs & Curriculum Modules — Soft Lavender Band (shown right after overview) */}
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

      {/* 4. FAQs — Warm Champagne-Gold Band (answers objections right before Enquiry) */}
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
              <Reveal key={course.slug} delay={idx * 70}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
