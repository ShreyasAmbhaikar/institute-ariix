import Image from "next/image";
import type { Course } from "@/lib/courses";

const tones: Record<string, string> = {
  PGDMT: "from-plum-900 to-plum-600",
  PGDCC: "from-plum-900 to-plum-700",
  CCHT: "from-plum-800 to-plum-500",
  CCI: "from-plum-900 to-plum-600",
  CMM: "from-plum-800 to-plum-600",
  DCT: "from-plum-900 to-plum-500",
};

const categoryLabels: Record<string, string> = {
  doctors: "For Doctors",
  workshops: "Workshop",
  "non-doctors": "For Non-Doctors",
};

/** Shows the course photo cleanly with track label, otherwise a branded panel. */
export function CourseArt({
  course,
  className = "",
  sizes = "(min-width: 1024px) 400px, 100vw",
}: {
  course: Course;
  className?: string;
  sizes?: string;
}) {
  if (course.image) {
    return (
      <div className={`relative overflow-hidden bg-plum-900 ${className}`}>
        <Image
          src={course.image}
          alt={`${course.name} training in Pune`}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-plum-900/75 via-plum-900/10 to-transparent"
        />
        <span className="absolute right-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-plum-900 shadow-xs">
          {categoryLabels[course.category] ?? course.award}
        </span>
        <p className="absolute bottom-3 left-3.5 right-3.5 text-xs font-medium text-plum-50/95">
          {course.format}
        </p>
      </div>
    );
  }
  return (
    <div aria-hidden className={`relative grid place-items-center overflow-hidden bg-linear-to-br ${tones[course.code] ?? tones.PGDMT} ${className}`}>
      <span className="font-display text-3xl font-bold text-white">{course.award}</span>
    </div>
  );
}
