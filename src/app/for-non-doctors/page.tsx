import { TrackPage } from "@/components/TrackPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Cosmetology, Trichology & Microblading Courses for Non-Doctors in Pune",
  description:
    "Career cosmetology programs for non-doctors in Pune (Anand Nagar, Sinhgad Rd): Microblading & Micropigmentation (CMM) and Diploma in Cosmetology & Trichology (DCT).",
  path: "/for-non-doctors",
});

export default function ForNonDoctorsPage() {
  return (
    <TrackPage
      categoryId="non-doctors"
      heroTitle="Cosmetology, Trichology & PMU for Non-Doctors"
      heroIntro="Career-building certificate and diploma programs in Microblading & Micropigmentation (CMM) and Diploma in Cosmetology & Trichology (DCT) in Pune."
      careerNote="You do not need a medical degree to build a rewarding career in skin aesthetics, scalp care and semi-permanent makeup. Our CMM and DCT programs train beauticians, salon therapists, makeup artists and fresh learners in practical techniques, hygiene standards and client service."
      collageImages={[
        { src: "/courses/dctt.jpg", alt: "Clinical facial and skin aesthetics diploma training in Pune" },
        { src: "/images/campus-interior.jpg", alt: "Modern consultation and training studio on Sinhgad Road, Pune" },
      ]}
      comparison={{
        title: "CMM vs. DCT: Which Non-Doctor Course Fits You?",
        subtitle: "Decide whether you want a specialist semi-permanent makeup focus (CMM) or a broader skin, device & scalp care career diploma (DCT).",
        columns: ["CMM (Microblading & PMU)", "DCT (Cosmetology & Trichology)"],
        rows: [
          {
            label: "Primary Focus",
            left: "Semi-permanent makeup (brows, lip blush, neutralisation & SMP basics).",
            right: "Clinical skin facials, aesthetic device support & non-medical scalp/hair care.",
          },
          {
            label: "Core Techniques",
            left: "Golden-ratio mapping, pigment colour theory, manual microblading, ombré brows & lip blush.",
            right: "Skin typing, hydradermabrasion, dermaplaning, superficial peel support, LHR safety & scalp care.",
          },
          {
            label: "Best Suited For",
            left: "Makeup artists, brow stylists, freelancers & salon owners adding PMU services.",
            right: "Freshers, beauticians & salon therapists targeting clinic or medispa careers.",
          },
          {
            label: "Career Outcome",
            left: "PMU artist, brow/lip studio owner or high-ticket salon specialist.",
            right: "Clinical cosmetology therapist, laser-support assistant or trichology care specialist.",
          },
          {
            label: "Prerequisite",
            left: "No medical degree required — beginner friendly.",
            right: "No medical degree required — beginner friendly.",
          },
          {
            label: "Schedule & Duration",
            left: "Offline studio practice (contact Admissions Desk for batch calendar & fee sheet).",
            right: "Offline classroom + clinic practice (contact Admissions Desk for batch calendar & fee sheet).",
          },
        ],
      }}
      essentials={{
        eyebrow: "Beginner-Friendly Training",
        title: "What Non-Doctor Learners Practice on Campus",
        description: "Both programs progress step by step from skin basics and sanitation into guided studio practice before any client-facing workflow.",
        items: [
          "Foundational skin & hair science taught simply with no medical jargon",
          "Bloodborne hygiene, patch testing, barrier wrapping & sterilisation habits",
          "Practice-latex depth drills & golden-ratio caliper brow mapping (CMM)",
          "Skin typing, hydradermabrasion, device safety & scalp therapy workflows (DCT)",
          "Before-and-after lighting, client consultation cards & consent checklists",
          "Guidance on service pricing, salon upgrades & clinic role preparation",
        ],
      }}
      whyPoints={[
        "No medical degree required — open to beginners & salon professionals",
        "CMM covers brow mapping, microblading, ombré brows, lip blush & SMP",
        "DCT combines clinical facials, peels, laser safety & scalp care support",
        "Guidance on clinic roles, studio setup and service pricing",
      ]}
      extraFaqs={[
        {
          q: "I am a fresher with no medical or salon background. Can I join CMM or DCT?",
          a: "Yes. Both courses start with foundational skin and hair science, sanitation and client care before advancing into practical demonstrations.",
        },
        {
          q: "Which course should I pick: CMM or DCT?",
          a: "Choose CMM if you want to specialise in eyebrow microblading, ombré brows and lip micropigmentation. Choose DCT if you want a broader career diploma covering clinical facials, peels, device support and scalp care.",
        },
        {
          q: "Are tools and starter kit guidance provided during admissions?",
          a: "Our Pune admissions counsellor shares exact practice materials, batch timing and fee details before enrollment—call +91 74474 24938 or message us on WhatsApp.",
        },
      ]}
    />
  );
}
