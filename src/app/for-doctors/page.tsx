import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Medical Trichology & Clinical Cosmetology for Doctors in Pune (PGDMT & PGDCC) | AIAMS",
  description:
    "PGDMT (Medical Trichology) & PGDCC (Clinical Cosmetology) for MBBS, BDS, BAMS, BHMS & BUMS doctors in Pune (Anand Nagar, Sinhgad Rd). Trichoscopy, PRP, GFC, peels, lasers & anti-aging.",
  path: "/for-doctors",
});

export default function ForDoctorsPage() {
  return (
    <TrackPage
      categoryId="doctors"
      heroTitle="PG Programs for Doctors (PGDMT & PGDCC)"
      heroIntro="Designed exclusively for MBBS, BDS, BAMS, BHMS & BUMS practitioners seeking structured mastery in medical trichology and clinical cosmetology in Pune."
      careerNote="Medical trichology and non-surgical clinical cosmetology are two of the fastest-growing patient-demand specialities across urban clinics. Our PGDMT and PGDCC programs pair strong cutaneous and follicular science with hands-on protocols—equipping doctors to diagnose accurately, plan evidence-based care, and deliver skin, hair and laser treatments with confidence."
      whyPoints={[
        "Structured exclusively for MBBS, BDS, BAMS, BHMS and BUMS doctors",
        "PGDMT covers digital trichoscopy, alopecia pharmacology, PRP, GFC & mesotherapy",
        "PGDCC covers chemical peels, acne & scars, pigmentation, lasers & anti-aging orientation",
        "Mentored by aesthetic physicians, dermatologists, a hair transplant expert & plastic surgeon",
        "Clinical documentation, patient consent & ethical clinic launch guidance",
      ]}
      extraFaqs={[
        {
          q: "Which medical degrees are eligible for PGDMT and PGDCC?",
          a: "Registered medical and dental graduates including MBBS, BDS, BAMS, BHMS and BUMS practitioners are eligible to apply. Contact our Pune admissions desk with your council registration details.",
        },
        {
          q: "What is the difference between PGDMT and PGDCC?",
          a: "PGDMT focuses deeply on medical trichology—trichoscopy, alopecia pharmacology, PRP, GFC, scalp mesotherapy and hair clinic setup. PGDCC covers broad clinical cosmetology including skin science, chemical peels, acne & scar revision, pigmentation, lasers, microneedling, basic trichology and anti-aging orientation.",
        },
        {
          q: "Can doctors enroll in both PGDMT and PGDCC?",
          a: "Yes. Many practitioners complete both programs to offer comprehensive skin, hair and non-surgical aesthetic services inside their Pune clinic.",
        },
        {
          q: "Do these programs help me launch my own aesthetic or trichology practice?",
          a: "Yes. Both programs cover equipment planning, patient consent templates, clinical photography, medico-legal hygiene and ethical clinic setup.",
        },
      ]}
    />
  );
}
