import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function PageHero({
  title,
  intro,
  trail,
  backgroundImage = "/images/institute-training.jpg",
  backgroundAlt,
  tall = false,
  children,
}: {
  title: string;
  intro: string;
  trail: { name: string; path: string }[];
  backgroundImage?: string;
  backgroundAlt?: string;
  tall?: boolean;
  children?: React.ReactNode;
}) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return (
    <section
      className={`relative flex items-center overflow-hidden bg-plum-900 text-white ${
        tall
          ? "min-h-[26rem] py-12 sm:min-h-[28rem] sm:py-14 lg:min-h-[calc(100svh-10.25rem)] lg:max-h-[44rem] lg:py-16"
          : "min-h-[26rem] py-14 sm:min-h-[30rem] sm:py-16 lg:min-h-[calc(100svh-8rem)] lg:max-h-[42rem]"
      }`}
    >
      <Image
        src={backgroundImage}
        alt={backgroundAlt ?? title}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Stronger gradient behind text on the left, softly lighter toward the right */}
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-plum-900/86 via-plum-800/56 to-plum-700/12"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-plum-900/35 to-transparent"
      />
      <JsonLd data={breadcrumbJsonLd(full)} />
      <div className="container-x relative animate-fade-up">
        <nav aria-label="Breadcrumb" className="text-xs text-white/90 drop-shadow-xs">
          <ol className="flex flex-wrap gap-2">
            {full.map((item, i) => (
              <li key={item.path} className="flex gap-2">
                {i < full.length - 1 ? (
                  <>
                    <Link href={item.path} className="hover:text-gold-300">{item.name}</Link>
                    <span aria-hidden>›</span>
                  </>
                ) : (
                  <span aria-current="page" className="text-gold-200">{item.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight drop-shadow-xs sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <span aria-hidden className="mt-4 block h-1 w-16 rounded-full bg-gold-400" />
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/95 drop-shadow-xs sm:text-lg">
          {intro}
        </p>
        {children}
      </div>
    </section>
  );
}
