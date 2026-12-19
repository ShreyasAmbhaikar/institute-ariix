import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trichology Courses for Doctors in Pune (PGDMT) | AIAMS",
  description:
    "Post Graduate Diploma in Medical Trichology (PGDMT) for MBBS, BDS, BAMS & BHMS doctors in Pune (Anand Nagar, Sinhgad Rd). Diagnostic trichoscopy, PRP, GFC & scalp mesotherapy.",
  path: "/for-doctors",
});

export default function ForDoctorsPage() {
  return (
    <TrackPage
      categoryId="doctors"
      heroTitle="Medical Trichology for Doctors (PGDMT)"
      heroIntro="Designed exclusively for registered medical and dental practitioners seeking structured hair & scalp diagnostics and non-surgical restoration mastery in Pune."
      careerNote="Medical trichology is one of the fastest-growing patient-demand specialities across urban clinics. PGDMT bridges follicular science with hands-on clinical protocols—equipping doctors to diagnose alopecia accurately, prescribe evidence-based medical therapy, and deliver PRP, GFC and scalp mesotherapy with confidence."
      whyPoints={[
        "Structured exclusively for MBBS, BDS, BAMS and BHMS doctors",
        "Hands-on digital trichoscopy & alopecia grading workshops",
        "Practical protocols for PRP, GFC, mesotherapy & microneedling",
        "Clinical documentation, patient consent & clinic launch guidance",
      ]}
      extraFaqs={[
        {
          q: "Which medical degrees are eligible for PGDMT?",
          a: "Registered medical and dental graduates including MBBS, BDS, BAMS and BHMS practitioners are eligible to apply. Contact our Pune admissions desk with your registration details.",
        },
        {
          q: "Will I learn both diagnosis and non-surgical hair procedures?",
          a: "Yes. You cover hair cycle pathology, trichoscopy, pharmacology, PRP/GFC preparation, mesotherapy protocols and hair transplant referral evaluation.",
        },
        {
          q: "Does PGDMT help me start my own trichology practice?",
          a: "Yes. Module 5 covers equipment setup, patient consent templates, clinical photography and building an ethical trichology consultation service.",
        },
      ]}
    />
  );
}
