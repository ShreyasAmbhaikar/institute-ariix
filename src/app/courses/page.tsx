import Link from "next/link";
import { CourseCard } from "@/components/CourseCard";
import { CurriculumExplorer } from "@/components/CurriculumExplorer";
import { EnquirySection } from "@/components/EnquirySection";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { categories, courses, coursesIn } from "@/lib/courses";
import { courseListJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cosmetology & Trichology Courses in Pune | AIAMS Sinhgad Rd",
  description:
    "Compare cosmetology and trichology courses in Pune: PGDMT & PGDCC for doctors, CCHT and CCI workshops, CMM and DCT for non-doctors at Anand Nagar, Sinhgad Road.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <JsonLd data={courseListJsonLd} />
      <PageHero
        title="Cosmetology & Trichology Courses in Pune"
        intro="Choose the training track tailored to your qualification—for doctors, clinical support workshops, or non-doctor career programs at our Sinhgad Road, Pune campus."
        trail={[{ name: "Courses", path: "/courses" }]}
        backgroundImage="/images/institute-training.jpg"
        backgroundAlt="Clinical cosmetology training at Ariix Institute Pune"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((c) => (
            <Link key={c.id} href={c.href} className="btn btn-ghost text-xs sm:text-sm">
              {c.label} Track →
            </Link>
          ))}
        </div>
      </PageHero>
      {categories.map((category, catIdx) => (
        <section
          key={category.id}
          id={category.id}
          className={`border-b border-plum-100 py-16 last:border-b-0 ${catIdx % 2 === 1 ? "bg-plum-50/70" : "bg-white"}`}
        >
          <Reveal className="container-x">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-plum-600">{category.eligibilitySummary}</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">{category.label}</h2>
                <span aria-hidden className="mt-3 block h-1 w-14 rounded-full bg-gold-500" />
                <p className="mt-3 max-w-2xl text-slate-600">{category.blurb}</p>
              </div>
              <Link href={category.href} className="btn btn-outline shrink-0 bg-white">
                Dedicated {category.label} Page →
              </Link>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {coursesIn(category.id).map((course, idx) => (
                <Reveal key={course.slug} delay={idx * 70} className="h-full">
                  <CourseCard course={course} />
                </Reveal>
              ))}
            </div>
          </Reveal>
        </section>
      ))}
      <Reveal>
        <CurriculumExplorer categories={categories} courses={courses} />
      </Reveal>
      <EnquirySection title="Not sure which course fits your background?" />
    </>
  );
}
