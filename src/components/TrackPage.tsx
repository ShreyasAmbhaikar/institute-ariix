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
  TrichologyIcon,
} from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { categories, coursesIn, type CategoryId } from "@/lib/courses";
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
          <a href="#enquiry" className="btn btn-gold font-bold">Request Fees &amp; Batch Dates →</a>
          <a href="#programs" className="btn btn-ghost">Explore Curriculum</a>
        </div>
      </PageHero>

      <section className="container-x grid items-center gap-12 py-16 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-plum-600">
            {category.label} · {site.branch}
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">{category.headline}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">{careerNote}</p>
          <p className="mt-4 rounded-xl border border-plum-200 bg-white px-4 py-3.5 text-sm text-plum-900 shadow-xs">
            <strong>Who can apply:</strong> {category.eligibilitySummary}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {whyPoints.map((pt, idx) => {
              const Icon = whyIcons[idx % whyIcons.length];
              return (
                <li
                  key={pt}
                  className="flex items-start gap-3 rounded-xl border border-plum-200/80 bg-white p-3.5 text-sm text-slate-700 shadow-xs"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-plum-100 text-plum-700">
                    <Icon className="size-4" />
                  </span>
                  <span className="leading-snug">{pt}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="overflow-hidden rounded-xl border border-plum-200/80 bg-white p-2 shadow-card sm:col-span-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
              <Image
                src={category.image}
                alt={category.headline}
                fill
                sizes="(min-width: 1024px) 45vw, 95vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/75 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-4 text-xs font-semibold text-white">
                {category.label} Clinical Practice · Sinhgad Rd, Pune
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-plum-200/80 bg-white p-1.5 shadow-card">
            <div className="relative aspect-4/3 overflow-hidden rounded-lg">
              <Image
                src="/images/institute-training.jpg"
                alt="Live clinical workshop demonstration"
                fill
                sizes="(min-width: 1024px) 22vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="overflow-hidden rounded-xl border border-plum-200/80 bg-white p-1.5 shadow-card">
            <div className="relative aspect-4/3 overflow-hidden rounded-lg">
              <Image
                src="/images/campus-interior.jpg"
                alt="AIAMS Pune training suite"
                fill
                sizes="(min-width: 1024px) 22vw, 48vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="programs" className="border-y border-plum-200/70 bg-plum-100/50 py-16">
        <div className="container-x">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {category.label} Programs &amp; Detailed Curriculum
          </h2>
          <p className="mt-2 text-slate-600">
            Review each course syllabus below or open its dedicated course page for complete module topics.
          </p>

          <div className="mt-10 space-y-8">
            {trackCourses.map((course) => (
              <div key={course.slug} className="overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card">
                <div className="flex flex-col justify-between gap-4 border-b border-plum-100 bg-plum-900 px-6 py-6 text-white md:flex-row md:items-center sm:px-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gold-300">
                      {course.code} · {course.award} · {course.format}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold">{course.name}</h3>
                  </div>
                  <Link href={`/courses/${course.slug}`} className="btn btn-gold shrink-0 font-bold">
                    Open {course.code} Course Page →
                  </Link>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="leading-relaxed text-slate-600">{course.summary}</p>

                  <div className={`mt-6 grid gap-6 md:grid-cols-2 ${course.modules.length === 4 ? "" : "lg:grid-cols-3"}`}>
                    {course.modules.map((mod, idx) => (
                      <div key={mod.title} className="overflow-hidden rounded-xl border border-plum-200/80 bg-plum-50/50">
                        <div className="border-b border-plum-200/70 bg-plum-100/70 px-4 py-2.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-plum-700">
                            Module 0{idx + 1}
                          </p>
                          <h4 className="font-bold text-slate-900">{mod.title}</h4>
                        </div>
                        <ul className="space-y-1.5 p-4 text-xs text-slate-600">
                          {mod.topics.map((topic) => (
                            <li key={topic} className="flex items-start gap-2">
                              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-plum-600" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="text-xl font-bold text-slate-900">Explore Other Tracks</h3>
            <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {categories
                .filter((c) => c.id !== categoryId)
                .flatMap((c) => coursesIn(c.id))
                .slice(0, 3)
                .map((course) => (
                  <CourseCard key={course.slug} course={course} />
                ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-x max-w-4xl py-16">
        <h2 className="mb-8 text-center text-2xl font-bold text-slate-900 sm:text-3xl">
          {category.label} FAQs
        </h2>
        <Faq items={extraFaqs} />
      </section>

      <EnquirySection
        title={`Enquire About ${category.label} Courses`}
        defaultCourse={trackCourses[0]?.code}
      />
    </>
  );
}
