import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cosmetology & Microblading Courses for Non-Doctors in Pune",
  description:
    "Career cosmetology programs for non-doctors in Pune (Anand Nagar, Sinhgad Rd): Microblading & Micropigmentation (CMM) and Diploma in Cosmetology & Trichology Technician (DCTT).",
  path: "/for-non-doctors",
});

export default function ForNonDoctorsPage() {
  return (
    <TrackPage
      categoryId="non-doctors"
      heroTitle="Cosmetology & PMU Courses for Non-Doctors"
      heroIntro="Career-building certificate and diploma programs in Microblading & Micropigmentation (CMM) and Cosmetology & Trichology Technician (DCTT) in Pune."
      careerNote="You do not need a medical degree to build a rewarding career in skin aesthetics, scalp care and semi-permanent makeup. Our CMM and DCTT programs train beauticians, salon therapists, makeup artists and fresh learners in practical techniques, hygiene standards and client service."
      whyPoints={[
        "No medical degree required — open to beginners & salon professionals",
        "CMM covers brow mapping, microblading, ombré brows, lip blush & SMP",
        "DCTT combines skin facials, peels, laser safety & trichology support",
        "Guidance on clinic jobs, studio setup and service pricing",
      ]}
      extraFaqs={[
        {
          q: "I am a fresher with no medical or salon background. Can I join CMM or DCTT?",
          a: "Yes. Both courses start with foundational skin and hair science, sanitation and client care before advancing into practical demonstrations.",
        },
        {
          q: "Which course should I pick: CMM or DCTT?",
          a: "Choose CMM if you want to specialise in eyebrow microblading, ombré brows and lip micropigmentation. Choose DCTT if you want a broader career diploma covering skin facials, peels, device assistance and scalp care.",
        },
      ]}
    />
  );
}
