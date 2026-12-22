import Link from "next/link";
import type { Course } from "@/lib/courses";
import { CourseArt } from "./CourseArt";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-plum-200/75 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:border-plum-400">
      <CourseArt course={course} className="aspect-4/3" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold text-plum-600">
          {course.award}
        </p>
        <h3 className="mt-1.5 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-plum-800">
          <Link href={`/courses/${course.slug}`} className="after:absolute after:inset-0">
            {course.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{course.summary}</p>
        <ul className="mt-4 flex-1 space-y-2 border-t border-plum-100 pt-4 text-xs text-slate-700">
          {course.highlights.slice(0, 2).map((h) => (
            <li key={h} className="flex items-start gap-2.5">
              <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-plum-600" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between border-t border-plum-100 bg-plum-50/90 px-6 py-3.5 text-xs">
        <span className="font-semibold text-slate-600">{course.modules.length} Modules</span>
        <span className="font-bold text-plum-700 transition group-hover:translate-x-0.5 group-hover:text-plum-900">
          Explore Syllabus →
        </span>
      </div>
    </article>
  );
}
