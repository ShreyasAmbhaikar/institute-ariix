import Image from "next/image";
import Link from "next/link";
import { EnquirySection } from "@/components/EnquirySection";
import {
  BookOpenIcon,
  CertificateIcon,
  DoctorIcon,
  InjectablesIcon,
  ShieldCheckIcon,
} from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { courses } from "@/lib/courses";
import { founder, teamMembers } from "@/lib/faculty";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: `About ${site.shortCode} – Founder, Mission & Medical Team`,
  description: `Meet Dr. Abhimanyu Jagtap (Aesthetic Physician & Trichologist, Founder & Director) and our medical faculty including Dr. Nilima Chavan, Dr. Madhuri Jagtap, Dr. Amit Gupta and Dr. Swapna Athavale at ${site.legalName} (${site.shortCode}), Anand Nagar, Sinhgad Road, Pune.`,
  path: "/about",
});

const missionPillars = [
  {
    title: "Practical Clinical Training",
    text: "Learn through live demonstrations and supervised hands-on practice across modern cosmetology, trichology and aesthetic workflows.",
    Icon: InjectablesIcon,
  },
  {
    title: "Comprehensive Programs",
    text: "Focused courses tailored separately for medical doctors (PGDMT, PGDCC), clinical workshops (CCHT, CCI) and non-doctors (CMM, DCT).",
    Icon: BookOpenIcon,
  },
  {
    title: "Direct Faculty Mentorship",
    text: "Small-batch cohorts mentored by aesthetic physicians, dermatologists, a hair transplant expert and a plastic & cosmetic surgeon.",
    Icon: DoctorIcon,
  },
  {
    title: "Safety, Hygiene & Ethics",
    text: "Autoclave sterilisation, informed consent, client assessment and transparent scope-of-practice guidelines are core to every module.",
    Icon: ShieldCheckIcon,
  },
  {
    title: "Updated Curriculum",
    text: "Structured, research-informed modules covering current non-surgical skin, hair, scalp and semi-permanent makeup techniques.",
    Icon: CertificateIcon,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        tall
        title={`About ${site.legalName}`}
        intro="Discover our overview, founder, mission and multi-speciality medical faculty at our Anand Nagar, Sinhgad Road, Pune campus."
        trail={[{ name: "About Us", path: "/about" }]}
        backgroundImage="/images/hero-academy.jpg"
        backgroundAlt={`Faculty team at ${site.legalName} in Pune`}
      />

      {/* 1. Overview / Welcome to AIAMS */}
      <section className="bg-white py-16 lg:py-20">
        <Reveal className="container-x grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
              <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
              Overview · Welcome to {site.shortCode}
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
              Empowering Practitioners &amp; Cosmetologists Through Practical Education
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              At {site.legalName} ({site.shortCode}), we are dedicated to empowering medical professionals, clinic
              support teams and aspiring cosmetologists with strong clinical fundamentals, practical expertise and a
              commitment to safe client care.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Through structured teaching, supervised hands-on training and close faculty mentorship at our Anand Nagar,
              Sinhgad Road campus in Pune, our programs build lasting confidence, competence and clear career readiness.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-plum-100 py-5">
              <div>
                <dt className="font-display text-2xl font-extrabold text-plum-800">03</dt>
                <dd className="mt-0.5 text-xs font-medium text-slate-600">Training Tracks</dd>
              </div>
              <div className="border-l border-plum-100 pl-4">
                <dt className="font-display text-2xl font-extrabold text-plum-800">0{courses.length}</dt>
                <dd className="mt-0.5 text-xs font-medium text-slate-600">Career Programs</dd>
              </div>
              <div className="border-l border-plum-100 pl-4">
                <dt className="font-display text-2xl font-extrabold text-plum-800">Sinhgad Rd</dt>
                <dd className="mt-0.5 text-xs font-medium text-slate-600">Anand Nagar, Pune</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/courses" className="btn btn-primary">Explore All Courses →</Link>
              <Link href="/contact" className="btn btn-outline bg-white">Visit Our Campus</Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/campus-interior.jpg"
                  alt="AIAMS Pune reception and consultation suite"
                  fill
                  sizes="(min-width: 1024px) 25vw, 48vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/75 via-transparent to-transparent" />
                <p className="absolute inset-x-4 bottom-4 text-xs font-semibold text-white">
                  Pune Campus Reception
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-lg sm:mt-8">
              <div className="relative aspect-[4/5]">
                <Image
                  src="/images/prp-lab.jpg"
                  alt="PRP and GFC clinical preparation laboratory"
                  fill
                  sizes="(min-width: 1024px) 25vw, 48vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/75 via-transparent to-transparent" />
                <p className="absolute inset-x-4 bottom-4 text-xs font-semibold text-white">
                  Trichology &amp; Lab Suite
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2. Our Founder & Director */}
      <section id="founder" className="border-y border-plum-200/70 bg-plum-50 py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="grid items-center gap-8 overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card lg:grid-cols-[0.8fr_1.2fr]">
            <div className="relative aspect-[4/5] bg-plum-100 lg:aspect-auto lg:h-full lg:min-h-[28rem]">
              <Image
                src={founder.photo!}
                alt={`${founder.name}, ${founder.role} – ${founder.titleLine} at ${site.shortCode}`}
                fill
                sizes="(min-width: 1024px) 38vw, 95vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-8 sm:p-10 lg:p-12">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-plum-600">
                <span aria-hidden className="h-0.5 w-6 bg-plum-600" />
                Our Founder &amp; Director
              </p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                {founder.name}
              </h2>
              <p className="mt-2 inline-flex items-center rounded-full bg-plum-100 px-3.5 py-1 text-xs font-semibold text-plum-800">
                {founder.titleLine} · {founder.role}, {site.shortCode}
              </p>
              <p className="mt-5 leading-relaxed text-slate-600">{founder.bio}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Our Mission */}
      <section id="mission" className="bg-white py-16 lg:py-20">
        <Reveal className="container-x grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-plum-600">Our Mission</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Committed to Practical Skill, Safety &amp; Mentorship
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Our mission is to provide focused, accessible and ethics-driven cosmetology, trichology and aesthetic
              support education tailored to learners at every stage of their professional journey.
            </p>

            <div className="mt-8 divide-y divide-plum-100 border-y border-plum-100">
              {missionPillars.map(({ title, text, Icon }, idx) => (
                <Reveal key={title} delay={idx * 55} className="flex items-start gap-4 py-4">
                  <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-full bg-plum-100 text-plum-700 ring-1 ring-plum-200/80">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-plum-900 shadow-xl">
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]">
              <Image
                src="/images/institute-training.jpg"
                alt="Hands-on clinical aesthetics training session at AIAMS"
                fill
                sizes="(min-width: 1024px) 40vw, 95vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-linear-to-t from-plum-900/85 via-plum-900/15 to-transparent" />
              <div className="absolute inset-x-6 bottom-6 text-white">
                <p className="text-xs font-semibold text-gold-300">Hands-On Learning</p>
                <p className="mt-1 font-display text-lg font-bold">
                  Small-batch demonstrations designed for day-one clinical confidence.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Our Team — 4 Specialists in a Clean 2×2 Grid */}
      <section id="team" className="border-t border-plum-200/70 bg-plum-50 py-16 lg:py-20">
        <Reveal className="container-x">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wide text-plum-600">Faculty &amp; Mentors</p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">Our Team</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Learn under practicing clinicians spanning dermatology, aesthetic medicine, hair transplantation and
              plastic, reconstructive &amp; cosmetic surgery.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {teamMembers.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 70}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-plum-200/80 bg-white shadow-card transition duration-200 hover:-translate-y-0.5 sm:flex-row">
                  {member.photo ? (
                    <div className="relative aspect-[4/5] shrink-0 bg-plum-100 sm:aspect-auto sm:w-44">
                      <Image
                        src={member.photo}
                        alt={`${member.name}${member.qualification ? ` (${member.qualification})` : ""} – ${member.titleLine}`}
                        fill
                        sizes="(min-width: 640px) 176px, 95vw"
                        className="object-cover object-top"
                      />
                      {member.qualification && (
                        <span className="absolute bottom-3 left-3 rounded-full bg-plum-900/85 px-2.5 py-0.5 text-[11px] font-semibold text-gold-200 backdrop-blur-xs">
                          {member.qualification}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div className="flex shrink-0 flex-col items-center justify-center bg-plum-900 bg-pattern-plum px-6 py-8 text-center text-white sm:w-44">
                      <span className="grid size-20 place-items-center rounded-full border-2 border-gold-300/70 bg-white/10 font-display text-2xl font-extrabold text-gold-300">
                        {member.initials}
                      </span>
                      {member.qualification && (
                        <span className="mt-3 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-plum-100">
                          {member.qualification}
                        </span>
                      )}
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-center p-6 sm:p-7">
                    <p className="text-xs font-semibold text-plum-600">{member.role}</p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">{member.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-plum-800">{member.titleLine}</p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </section>

      <EnquirySection />
    </>
  );
}
