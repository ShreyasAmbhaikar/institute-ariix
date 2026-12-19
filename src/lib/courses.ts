// Course & track content tailored for Ariix Institute of Aesthetic Medicine & Surgery (AIAMS),
// Anand Nagar, Sinhgad Road, Pune 411051.

export type CategoryId = "doctors" | "workshops" | "non-doctors";

export type CategoryMeta = {
  id: CategoryId;
  label: string;
  href: string;
  headline: string;
  blurb: string;
  eligibilitySummary: string;
  image: string;
};

export type CourseModule = {
  title: string;
  practical: string;
  topics: string[];
};

export type Course = {
  slug: string;
  code: string;
  name: string;
  category: CategoryId;
  award: string;
  format: string;
  trainingMode: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  summary: string;
  overview: string[];
  highlights: string[];
  whoItsFor: { title: string; detail: string }[];
  audience: string;
  eligibility: string;
  duration?: string;
  image?: string;
  modules: CourseModule[];
  howItWorks: { step: string; title: string; detail: string }[];
  outcomes: { title: string; detail: string }[];
  admissionChecklist: string[];
  scope?: string;
  faqs: { q: string; a: string }[];
};

export const categories: CategoryMeta[] = [
  {
    id: "doctors",
    label: "For Doctors",
    href: "/for-doctors",
    headline: "Postgraduate Medical Trichology for Doctors",
    blurb: "Clinical trichology education, digital trichoscopy and non-surgical hair restoration protocols for registered practitioners in Pune.",
    eligibilitySummary: "MBBS, BDS, BAMS, BHMS & registered medical graduates",
    image: "/courses/pgdmt.jpg",
  },
  {
    id: "workshops",
    label: "Workshops",
    href: "/workshops",
    headline: "Focused Clinical Technician Workshops",
    blurb: "Intensive hands-on technician training to support hair transplant and aesthetic injectable doctor-led clinics.",
    eligibilitySummary: "Clinic staff, nursing/paramedical learners & aspiring technicians",
    image: "/courses/chtt.jpg",
  },
  {
    id: "non-doctors",
    label: "For Non-Doctors",
    href: "/for-non-doctors",
    headline: "Career Programs in Cosmetology & PMU",
    blurb: "Job-ready certificate and diploma courses in cosmetology, trichology support and semi-permanent makeup in Pune.",
    eligibilitySummary: "Beauticians, salon professionals, graduates & career starters",
    image: "/courses/cmm.jpg",
  },
];

export const courses: Course[] = [
  {
    slug: "pg-diploma-medical-trichology-pgdmt",
    code: "PGDMT",
    name: "Post Graduate Diploma in Medical Trichology",
    category: "doctors",
    award: "PG Diploma",
    format: "Theory + Digital Trichoscopy & Supervised Clinical Practicals",
    trainingMode: "Offline Classroom + Hands-On Clinic Sessions (Sinhgad Rd, Pune)",
    seoTitle: "PGDMT Course in Pune | PG Diploma in Medical Trichology for Doctors",
    seoDescription:
      "Join the PGDMT Course in Pune (Anand Nagar, Sinhgad Rd) for MBBS, BDS, BAMS & BHMS doctors. Learn hair & scalp diagnosis, digital trichoscopy, PRP, GFC, mesotherapy & hair clinic setup.",
    seoKeywords: [
      "PGDMT course in Pune",
      "PG diploma in medical trichology Pune",
      "medical trichology course for doctors Pune",
      "trichology diploma Sinhgad Road Pune",
      "PRP GFC training for doctors Pune",
      "hair loss diagnosis course Pune",
    ],
    summary:
      "Master medical trichology from diagnostic trichoscopy and alopecia pharmacology to PRP, GFC, mesotherapy and clinical hair practice setup in Pune.",
    overview: [
      "The Post Graduate Diploma in Medical Trichology (PGDMT) at Ariix Institute of Aesthetic Medicine & Surgery (AIAMS), Anand Nagar, Sinhgad Road, Pune is a dedicated clinical training program for registered medical and dental practitioners seeking to specialize in hair and scalp disorders.",
      "Hair thinning, androgenetic alopecia, telogen effluvium, dandruff and chronic scalp conditions represent one of the highest patient-intent niches in Pune's aesthetic healthcare market. PGDMT bridges follicular science, digital trichoscopy diagnostics and evidence-based medical prescribing with supervised hands-on exposure to non-surgical restoration protocols including PRP, GFC, scalp mesotherapy and microneedling.",
      "Alongside clinical protocols, practitioners learn the operational foundations of launching or expanding a medical trichology consultation service—informed consent, standardized clinical photography, patient follow-up planning and ethical practice positioning.",
    ],
    highlights: [
      "Digital trichoscopy, hair pull test & scalp biopsy orientation",
      "Hands-on PRP, GFC & scalp mesotherapy clinical protocols",
      "Medical management of AGA, telogen effluvium & alopecia areata",
      "Hair transplant pre-op evaluation & clinic setup framework",
    ],
    whoItsFor: [
      {
        title: "MBBS & General Physicians",
        detail: "Expand primary clinics in Pune with structured hair-loss diagnostics and high-retention non-surgical scalp services.",
      },
      {
        title: "BDS & Dental Practitioners",
        detail: "Diversify clinical practice safely into aesthetic trichology consultation and approved supportive scalp therapies.",
      },
      {
        title: "BAMS & BHMS Doctors",
        detail: "Combine integrative clinical insights with modern digital trichoscopy, evidence-based trichology evaluation and patient care.",
      },
      {
        title: "Aspiring Hair Clinic Founders",
        detail: "Doctors preparing to launch a standalone trichology consultation room or collaborate with dermatology & hair centres.",
      },
    ],
    audience: "Registered doctors (MBBS, BDS, BAMS, BHMS) adding medical trichology and non-surgical hair restoration to their practice.",
    eligibility:
      "Registered medical and dental practitioners (MBBS, BDS, BAMS, BHMS). Share your council registration number during admissions counselling.",
    image: "/courses/pgdmt.jpg",
    modules: [
      {
        title: "Hair Biology & Scalp Anatomy",
        practical: "Microscopic shaft review & clinical scalp examination checklist",
        topics: [
          "Embryology & histology of the pilosebaceous unit",
          "Anagen, catagen, telogen & exogen hair growth cycle dynamics",
          "Scalp vascularity, innervation, layers & sebum physiology",
          "Nutritional, hormonal, thyroid & systemic influences on hair fall",
        ],
      },
      {
        title: "Alopecia Classification & Diagnostic Trichoscopy",
        practical: "Live digital trichoscopy scanning, Norwood/Ludwig grading & pull-test lab",
        topics: [
          "Male & female pattern androgenetic alopecia (Norwood / Ludwig scales)",
          "Telogen effluvium, anagen effluvium & alopecia areata",
          "Scarring (cicatricial) alopecias, scalp psoriasis & tinea capitis",
          "Digital trichoscopy signs, dermoscopy & diagnostic blood workup panels",
        ],
      },
      {
        title: "Medical Pharmacology & Formulations",
        practical: "Case-based prescription planning & topical combination mapping",
        topics: [
          "Topical & oral minoxidil, finasteride & dutasteride overview",
          "Anti-androgens, peptide serums, biotin & cosmeceutical shampoos",
          "Protocols for seborrheic dermatitis, folliculitis & chronic dandruff",
          "Structuring phased 3-to-6-month patient treatment plans",
        ],
      },
      {
        title: "Non-Surgical Hair Restoration Procedures",
        practical: "Supervised PRP/GFC centrifugation, mesotherapy & microneedling demos",
        topics: [
          "Platelet-Rich Plasma (PRP) preparation, activation & injection protocols",
          "Growth Factor Concentrate (GFC) & regenerative scalp mesotherapy",
          "Microneedling / dermaroller & Low-Level Laser Therapy (LLLT)",
          "Asepsis, topical anaesthesia, side-effect management & aftercare",
        ],
      },
      {
        title: "Hair Transplant Orientation & Clinic Setup",
        practical: "Donor density assessment, clinical photography & consent templates",
        topics: [
          "Overview of FUE, FUT & DHI surgical hair restoration indications",
          "Patient selection, realistic expectation setting & post-op care",
          "Standardized multi-angle clinical photography & case documentation",
          "Equipping, pricing and launching an ethical medical trichology clinic",
        ],
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Structured Core Theory",
        detail: "Build strong diagnostic foundations in follicle biology, alopecia grading and medical pharmacology.",
      },
      {
        step: "02",
        title: "Diagnostic Trichoscopy Lab",
        detail: "Practice real scalp scanning, differential assessment and lab-report correlation with faculty guidance.",
      },
      {
        step: "03",
        title: "Supervised Clinical Demos",
        detail: "Observe and train on PRP, GFC, mesotherapy and microneedling workflows with strict asepsis.",
      },
      {
        step: "04",
        title: "Clinic Readiness & Assessment",
        detail: "Complete case assessments, receive documentation templates and earn your AIAMS PGDMT diploma.",
      },
    ],
    outcomes: [
      {
        title: "Standalone Trichology Clinic",
        detail: "Launch a dedicated hair and scalp consultation clinic offering diagnostics and multi-session non-surgical therapy.",
      },
      {
        title: "Expand an Existing Practice",
        detail: "Integrate PRP, GFC, mesotherapy and structured hair-loss care into your general, dental or aesthetic clinic in Pune.",
      },
      {
        title: "Aesthetic Centre Consultant",
        detail: "Consult as a medical trichology practitioner at established dermatology clinics, hair centres and medispas.",
      },
      {
        title: "Stepping Stone to Hair Surgery",
        detail: "Build strong diagnostic and donor-evaluation fundamentals prior to pursuing advanced surgical hair restoration training.",
      },
    ],
    admissionChecklist: [
      "Copy of medical/dental degree certificate (MBBS / BDS / BAMS / BHMS)",
      "Valid state or national council registration details",
      "Government photo ID (Aadhaar / PAN / Passport)",
      "Recent passport-size photographs",
    ],
    scope:
      "Which diagnostic tests, medications and procedures you may legally perform depends on your medical registration and the rules of your respective council. This course builds clinical knowledge and practical skill and does not alter your statutory scope of practice.",
    faqs: [
      {
        q: "Who is eligible to enroll in the PGDMT course in Pune?",
        a: "PGDMT is designed for registered medical and dental practitioners including MBBS, BDS, BAMS and BHMS graduates. Contact our Sinhgad Road, Pune admissions team to confirm your eligibility.",
      },
      {
        q: "What non-surgical hair procedures are covered in PGDMT?",
        a: "The curriculum covers digital trichoscopy, medical pharmacology, PRP (Platelet-Rich Plasma), GFC (Growth Factor Concentrate), scalp mesotherapy, microneedling and Low-Level Laser Therapy (LLLT) protocols.",
      },
      {
        q: "Does PGDMT include hands-on practical exposure?",
        a: "Yes. Theory sessions are paired directly with live digital trichoscopy diagnostics and supervised practical demonstrations at our Anand Nagar, Sinhgad Road campus in Pune.",
      },
      {
        q: "Is PGDMT a surgical hair transplant course?",
        a: "No. PGDMT focuses on medical trichology and non-surgical restoration. It includes an orientation to FUE/FUT patient selection, donor assessment, referral criteria and post-operative care.",
      },
      {
        q: "Where is the AIAMS Pune campus located?",
        a: "Our campus is at 2nd Floor, Subhadra Smruti Building, Manikbag, Sinhgad Rd, opposite Indian Oil Petrol Pump, above Indian Overseas Bank, Anand Nagar, Pune 411051.",
      },
    ],
  },
  {
    slug: "hair-transplant-technician-course-chtt",
    code: "CHTT",
    name: "Certificate Course in Hair Transplant Technician",
    category: "workshops",
    award: "Certificate Workshop",
    format: "Intensive Hands-On OT & Follicular Graft Handling Workshop",
    trainingMode: "In-Clinic Practical Workshop (Anand Nagar, Sinhgad Rd, Pune)",
    seoTitle: "Hair Transplant Technician Course in Pune (CHTT) | AIAMS Workshop",
    seoDescription:
      "Enroll in the Hair Transplant Technician Course (CHTT) in Pune on Sinhgad Road. Hands-on OT preparation, FUE/FUT assistance, microscopic graft sorting, hydration & patient care.",
    seoKeywords: [
      "hair transplant technician course Pune",
      "CHTT course Pune",
      "FUE hair transplant assistant training Pune",
      "graft sorting workshop Pune",
      "hair restoration technician training Maharashtra",
    ],
    summary:
      "Train in sterile operating theatre preparation, follicular graft counting, sorting, hydration and surgical team coordination for hair transplant clinics in Pune.",
    overview: [
      "Every safe, high-yield hair transplant procedure depends on a disciplined surgical support team. The Certificate Course in Hair Transplant Technician (CHTT) at AIAMS, Sinhgad Road, Pune prepares nursing staff, paramedical learners and aspiring technicians to assist transplant surgeons smoothly across FUE, FUT and DHI workflows.",
      "Because follicular units remain highly sensitive outside the scalp, poorly trained handling lowers graft survival. CHTT concentrates heavily on practical operating-theatre precision: aseptic room setup, instrument sterilisation, atraumatic graft transfer, magnified sorting (1-hair, 2-hair, multi-hair units), chilled holding solutions and attentive pre- and post-operative patient care.",
    ],
    highlights: [
      "OT setup, surgical draping, autoclave & biomedical safety",
      "Follicular unit sorting (1s, 2s, 3s) & atraumatic transfer",
      "Graft hydration media & cold-chain temperature control",
      "FUE punch, forceps, implanter tray & dressing assistance",
    ],
    whoItsFor: [
      {
        title: "Nursing Staff (GNM / BSc)",
        detail: "Transition into high-demand specialist hair restoration operating theatres across Pune and Maharashtra.",
      },
      {
        title: "Paramedical & OT Technicians",
        detail: "Add follicular graft handling, FUE/FUT tray readiness and surgical hair clinic assistance to your credentials.",
      },
      {
        title: "Existing Hair Clinic Staff",
        detail: "Standardise graft preservation, sterilisation logs and pre/post-op patient care workflows inside your clinic.",
      },
      {
        title: "Aspiring Transplant Assistants",
        detail: "Eligible learners looking to build a practical, skill-based technical career supporting qualified transplant surgeons.",
      },
    ],
    audience: "Aspiring hair transplant technicians, nursing staff (GNM/BSc) and clinic assistants supporting surgeon-led teams.",
    eligibility: "Open to nursing/paramedical staff and eligible science or clinic learners. Confirm your background with our Pune admissions team.",
    image: "/courses/chtt.jpg",
    modules: [
      {
        title: "Hair Anatomy & Transplant Foundations",
        practical: "Follicular unit identification & safe donor-zone visual mapping",
        topics: [
          "Structure of single, double & multi-hair follicular units",
          "Natural hair growth cycle & androgenetic alopecia scales",
          "Safe donor zone vs. recipient hairline aesthetic zones",
          "Overview of FUE, FUT (strip) & DHI surgical workflows",
        ],
      },
      {
        title: "OT Preparation & Infection Control",
        practical: "Mock OT tray layout, surgical scrubbing & instrument sterilisation drill",
        topics: [
          "Operating theatre disinfection, air hygiene & clean-zone flow",
          "Instrument identification: punches, forceps, blades & implanter pens",
          "Autoclaving, chemical sterilisation & biomedical waste segregation",
          "Aseptic gowning, gloving & emergency readiness checklist",
        ],
      },
      {
        title: "Graft Harvesting Support & Preservation",
        practical: "Magnified graft counting, sorting & hydration dish handling simulation",
        topics: [
          "Donor trimming, marking assistance & local anaesthesia prep",
          "Atraumatic graft transfer to prevent follicular transection",
          "Counting and sorting into 1-hair, 2-hair & multi-hair groups",
          "Holding solutions (chilled saline, Ringer's lactate) & temperature control",
        ],
      },
      {
        title: "Implantation Support & Patient Care",
        practical: "Implanter loading workflow, dressing setup & post-op wash demo",
        topics: [
          "Assisting the surgeon during recipient site creation & placement",
          "Maintaining real-time graft count sheets & time-out-of-body logs",
          "Post-op bandaging, first gentle wash & written aftercare instructions",
          "Escalating bleeding, swelling or red-flag symptoms immediately",
        ],
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Surgical Foundations",
        detail: "Learn follicular anatomy, hairline planning concepts and each team member's role inside the OT.",
      },
      {
        step: "02",
        title: "Asepsis & Instrument Lab",
        detail: "Train on autoclave cycles, surgical scrubbing, biomedical safety and sterile tray setup.",
      },
      {
        step: "03",
        title: "Graft Handling Practice",
        detail: "Build speed and delicacy in counting, sorting, hydrating and tracking follicular units.",
      },
      {
        step: "04",
        title: "Assessment & Certification",
        detail: "Demonstrate complete OT readiness and patient-care etiquette to earn your AIAMS CHTT certificate.",
      },
    ],
    outcomes: [
      {
        title: "Hair Transplant OT Technician",
        detail: "Work alongside qualified surgeons inside specialist FUE/FUT/DHI hair restoration centres in Pune.",
      },
      {
        title: "Graft Sorting & Preservation Assistant",
        detail: "Manage precision graft counting, chilled storage and implantation tray readiness.",
      },
      {
        title: "Pre & Post-Op Care Coordinator",
        detail: "Guide patients smoothly through donor preparation, vitals monitoring and gentle post-op wash protocols.",
      },
    ],
    admissionChecklist: [
      "Copy of latest educational / nursing / paramedical qualification",
      "Government photo ID (Aadhaar / PAN)",
      "Two recent passport-size photographs",
    ],
    scope:
      "Hair transplant surgery (including incisions, extraction decisions and medical prescribing) is performed strictly by qualified, registered doctors. CHTT trains support technicians in sterilisation, preparation, graft care and assistance—it does not authorise anyone to perform surgery independently.",
    faqs: [
      {
        q: "Can I perform hair transplants independently after completing CHTT?",
        a: "No. Hair transplantation is a surgical procedure restricted to qualified registered doctors. CHTT trains you to work as a skilled technician supporting the treating surgeon inside the OT.",
      },
      {
        q: "Who should join the CHTT workshop in Pune?",
        a: "Nurses (GNM/BSc), paramedical staff, existing hair clinic assistants and eligible learners who want specialized technical skills in hair restoration centres.",
      },
      {
        q: "Is CHTT practical and hands-on?",
        a: "Yes. CHTT focuses strongly on sterile tray arrangement, instrument familiarity, graft sorting and hydration drills, plus pre/post-op patient care workflows.",
      },
      {
        q: "What is the duration and fee for the CHTT workshop?",
        a: "Batch schedules and fees vary by workshop intake. Call +91 74474 24938 or send a WhatsApp enquiry to get the latest schedule for our Sinhgad Road, Pune campus.",
      },
    ],
  },
  {
    slug: "injectables-technician-course-ccit",
    code: "CCIT",
    name: "Certificate Course in Injectables Technician",
    category: "workshops",
    award: "Certificate Workshop",
    format: "Practical Tray Setup, Cold-Chain Safety & Clinical Assistance Workshop",
    trainingMode: "In-Clinic Practical Workshop (Anand Nagar, Sinhgad Rd, Pune)",
    seoTitle: "Injectables Technician Course in Pune (CCIT) | Aesthetic Clinic Support",
    seoDescription:
      "Certificate Course in Injectables Technician (CCIT) in Pune at AIAMS, Sinhgad Rd. Learn sterile tray setup, Botox/filler product handling, cold-chain storage, safety & client aftercare.",
    seoKeywords: [
      "injectables technician course Pune",
      "CCIT workshop Pune",
      "aesthetic clinic assistant training Pune",
      "Botox filler tray setup course Pune",
      "medical spa technician course Pune",
    ],
    summary:
      "Learn sterile tray setup, cold-chain product handling, safety checklists and client coordination to assist doctors in high-precision aesthetic injectable clinics.",
    overview: [
      "Aesthetic dermatology clinics and medispas offering neuromodulators (Botulinum toxin), hyaluronic acid dermal fillers and skin boosters rely on meticulous clinical assistants to maintain sterile trays, cold-chain integrity, batch documentation and smooth patient journeys.",
      "The Certificate Course in Injectables Technician (CCIT) at AIAMS, Sinhgad Road, Pune prepares nurses, clinic staff and aesthetic support learners to assist qualified doctors confidently—covering facial anatomy awareness, danger-zone respect, product categories, reconstitution support, emergency kit readiness and standardized before-and-after photography.",
    ],
    highlights: [
      "Sterile injectable tray, needle gauge & micro-cannula setup",
      "Cold-chain refrigeration logs, expiry & batch-sticker tracking",
      "Facial anatomy overview & vascular danger-zone awareness",
      "Emergency kit readiness, photography & post-care guidance",
    ],
    whoItsFor: [
      {
        title: "Clinic Nurses & Assistants",
        detail: "Support dermatologists, plastic surgeons and aesthetic physicians with high-precision injectable session prep.",
      },
      {
        title: "Aesthetic Medispa Staff",
        detail: "Upgrade procedure-room hygiene, numbing prep, inventory logging and client aftercare coordination.",
      },
      {
        title: "Cosmetology Technicians",
        detail: "Expand your employability inside doctor-led aesthetic and anti-ageing clinics across Pune.",
      },
      {
        title: "Paramedical Applicants",
        detail: "Gain structured clinical safety awareness around neuromodulator and dermal filler treatment rooms.",
      },
    ],
    audience: "Clinic assistants, nurses and aesthetic support staff assisting qualified doctors with injectable procedures.",
    eligibility: "Open to nursing/paramedical staff, clinic assistants and eligible applicants. Verify eligibility during counselling.",
    image: "/courses/ccit.jpg",
    modules: [
      {
        title: "Facial Anatomy & Aesthetic Foundations",
        practical: "Surface landmark review & clinical role-boundary mapping",
        topics: [
          "Topographical overview of facial muscles, fat compartments & ageing",
          "Key vascular & nerve danger zones requiring strict physician control",
          "Introduction to neuromodulators (Botox), HA fillers & skin boosters",
          "Legal & ethical boundaries of an injectables clinic assistant",
        ],
      },
      {
        title: "Product Handling, Storage & Tray Setup",
        practical: "Cold-chain log sheet drill, numbing prep & sterile tray layout",
        topics: [
          "Cold-chain refrigeration monitoring, stock rotation & expiry audits",
          "Identifying syringe types, needle gauges & micro-cannulas",
          "Topical numbing application, antiseptic cleansing & sterile draping",
          "Reconstitution overview & sterile disposable tray arrangement",
        ],
      },
      {
        title: "Clinical Safety & Complication Readiness",
        practical: "Sharps safety workflow & emergency aesthetic kit checklist audit",
        topics: [
          "Aseptic handling, sharps disposal & needlestick injury prevention",
          "Pre-treatment screening flags (pregnancy, allergies, blood thinners)",
          "Maintaining the clinic emergency kit (hyaluronidase readiness)",
          "Early recognition & immediate physician escalation of adverse events",
        ],
      },
      {
        title: "Client Journey, Photography & Aftercare",
        practical: "Standardised 5-angle clinical photo setup & consent-file drill",
        topics: [
          "Consistent lighting & multi-angle before-and-after photography",
          "Informed consent filing & product batch/lot sticker records",
          "Clear post-injectable dos, don'ts & follow-up appointment tracking",
          "Reassuring anxious first-time aesthetic clinic clients",
        ],
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Clinical & Anatomy Orientation",
        detail: "Understand injectable categories, facial landmarks and strict assistant scope boundaries.",
      },
      {
        step: "02",
        title: "Cold-Chain & Tray Labs",
        detail: "Practice skin prepping, sterile tray preparation, product storage audits and batch logging.",
      },
      {
        step: "03",
        title: "Safety & Documentation Drills",
        detail: "Train on sharps compliance, emergency readiness checklists and standardized clinical photography.",
      },
      {
        step: "04",
        title: "Workshop Completion",
        detail: "Clear practical evaluation to earn your AIAMS CCIT technician certificate.",
      },
    ],
    outcomes: [
      {
        title: "Injectables Clinic Assistant",
        detail: "Assist dermatologists and aesthetic physicians during anti-ageing, filler and skin-booster sessions.",
      },
      {
        title: "Procedure Room & Cold-Chain Coordinator",
        detail: "Oversee sterile trays, consumable inventory, batch tracking and safety compliance.",
      },
      {
        title: "Client Care & Follow-Up Specialist",
        detail: "Manage pre-session preparation, clinical photography, consent paperwork and post-care guidance.",
      },
    ],
    admissionChecklist: [
      "Copy of educational / nursing / clinic experience documents",
      "Government photo ID (Aadhaar / PAN)",
      "Two recent passport-size photographs",
    ],
    scope:
      "In India, administering botulinum toxin, dermal fillers and other injectable medications is legally restricted exclusively to qualified, registered medical practitioners. CCIT trains technicians in support, preparation, safety and client care—it does not authorise anyone to inject clients.",
    faqs: [
      {
        q: "Will I be allowed to inject Botox or fillers after CCIT?",
        a: "No. CCIT is strictly a clinical support technician workshop. Only qualified registered doctors inject clients; you are trained to prepare sterile trays, manage cold-chain logs, uphold safety protocols and assist the physician.",
      },
      {
        q: "Where can an injectables technician work in Pune?",
        a: "Trained technicians work alongside dermatologists, plastic surgeons and aesthetic doctors in skin clinics, anti-ageing centres and medispas across Pune and other metro cities.",
      },
      {
        q: "Do I need prior experience in an aesthetic clinic?",
        a: "Prior clinic or nursing exposure helps, though eligible beginners can also apply. Contact our Sinhgad Road desk to confirm suitability.",
      },
      {
        q: "Can I combine CHTT and CCIT workshops?",
        a: "Yes. Completing both workshops prepares you to support multi-speciality hair transplant and aesthetic dermatology clinics.",
      },
    ],
  },
  {
    slug: "microblading-micropigmentation-course-cmm",
    code: "CMM",
    name: "Certificate Course in Microblading & Micropigmentation",
    category: "non-doctors",
    award: "Certificate",
    format: "Hands-On Studio Practice on Latex Skins & Supervised Models",
    trainingMode: "Offline Studio Training (Anand Nagar, Sinhgad Rd, Pune)",
    seoTitle: "Microblading & Micropigmentation Course in Pune (CMM) | PMU Training",
    seoDescription:
      "Learn Microblading & Micropigmentation (CMM) in Pune at AIAMS, Sinhgad Rd. Hands-on golden-ratio brow mapping, colour theory, ombre brows, lip blush & SMP basics for non-doctors.",
    seoKeywords: [
      "microblading course in Pune",
      "micropigmentation course Pune",
      "PMU training Sinhgad Road Pune",
      "permanent makeup course Pune",
      "lip blush and ombre brows course Pune",
      "microblading certification for beginners Pune",
    ],
    summary:
      "Build mastery in golden-ratio brow mapping, pigment colour theory, manual microblading hair strokes, ombré brows and lip micropigmentation in Pune.",
    overview: [
      "Semi-permanent makeup (PMU / SPMU) is among the highest-demand, highest-margin specialist services in Pune's beauty and aesthetics sector. The Certificate Course in Microblading & Micropigmentation (CMM) at AIAMS, Anand Nagar, Sinhgad Road gives beginners, makeup artists and salon professionals structured, hygiene-first mastery from facial geometry to healed pigment retention.",
      "Rather than rushing into live work, training progresses deliberately: skin depth control on practice latex, precision golden-ratio caliper mapping, Fitzpatrick undertone correction, crisp manual microblading strokes, machine ombré/powder brows, lip neutralisation and blush, plus an introduction to hairline and scalp micropigmentation (SMP).",
    ],
    highlights: [
      "Golden-ratio brow mapping with calipers & symmetry threads",
      "Fitzpatrick undertone matching & pigment colour correction",
      "Manual microblading, ombré powder brows & lip blush",
      "Bloodborne hygiene, patch testing & healed touch-up care",
    ],
    whoItsFor: [
      {
        title: "Makeup Artists & Brow Stylists",
        detail: "Expand beyond temporary bridal/event makeup into recurring, high-value semi-permanent brow and lip services.",
      },
      {
        title: "Salon & Beauty Studio Owners",
        detail: "Add in-house microblading, ombré brows and lip neutralisation to differentiate your Pune salon menu.",
      },
      {
        title: "Freshers & Career Starters",
        detail: "No medical degree needed—start from skin basics and hygiene before moving onto supervised technique.",
      },
      {
        title: "Freelance PMU Artists",
        detail: "Build a clean portfolio, consultation flow and studio compliance checklist ready for independent clients.",
      },
    ],
    audience: "Makeup artists, beauticians, salon owners and beginners (non-doctors) specialising in permanent makeup.",
    eligibility: "Open to non-doctors (no medical degree required). Contact admissions for upcoming batch dates and starter guidance.",
    image: "/courses/cmm.jpg",
    modules: [
      {
        title: "Skin Science, Sanitation & Patch Testing",
        practical: "Workstation barrier-wrapping & client contraindication screening drill",
        topics: [
          "Skin layers & correct epidermal-dermal pigment placement depth",
          "Bloodborne pathogen hygiene, single-use cartridges & sterilization",
          "Contraindications (pregnancy, keloids, isotretinoin, uncontrolled diabetes)",
          "Mandatory patch testing, numbing protocols & consent forms",
        ],
      },
      {
        title: "Golden-Ratio Brow Mapping & Colour Theory",
        practical: "Caliper & thread symmetry mapping on paper and live faces",
        topics: [
          "Facial bone structure & balanced eyebrow proportion mapping",
          "Selecting microblading blades (U-blade, nano, curved) & needles",
          "Pigmentology: organic vs. inorganic pigments & Fitzpatrick undertones",
          "Colour correction & neutralising faded grey, blue or red brow pigment",
        ],
      },
      {
        title: "Microblading, Ombré Brows & Lip Blush",
        practical: "Stroke-pattern drills on practice latex followed by supervised demos",
        topics: [
          "Manual microblading hair-stroke architecture & flow patterns",
          "Machine ombré / powder brows & combination brow techniques",
          "Lip blush, symmetry outlining & dark-lip neutralisation workflows",
          "Introduction to hairline & Scalp Micropigmentation (SMP) basics",
        ],
      },
      {
        title: "Aftercare, Touch-Ups & Studio Launch",
        practical: "Healing-timeline counselling & portfolio photo lighting exercise",
        topics: [
          "Managing the healing cycle, scabbing myths & 6-week perfection touch-up",
          "Client aftercare kits & realistic retention expectations",
          "Consistent photography lighting to grow your Pune PMU portfolio",
          "Service pricing, hygiene setup & launching your brow/PMU studio",
        ],
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Skin & Safety Grounding",
        detail: "Master depth control, sanitation, contraindications and client consent before picking up a blade.",
      },
      {
        step: "02",
        title: "Mapping & Colour Lab",
        detail: "Develop confident symmetry with golden-ratio calipers and undertone pigment selection.",
      },
      {
        step: "03",
        title: "Latex & Guided Practice",
        detail: "Refine hair-stroke spacing, machine shading pressure and lip blush consistency under supervision.",
      },
      {
        step: "04",
        title: "Portfolio & Certification",
        detail: "Complete practical evaluation and aftercare mastery to earn your AIAMS CMM certificate.",
      },
    ],
    outcomes: [
      {
        title: "Semi-Permanent Makeup (PMU) Artist",
        detail: "Offer microblading, ombré powder brows and lip blush in aesthetic clinics or luxury beauty studios.",
      },
      {
        title: "Salon Menu Upgrade",
        detail: "Introduce high-ticket brow and lip pigmentation services inside your existing salon business.",
      },
      {
        title: "Independent Brow & Lip Studio",
        detail: "Launch your own hygiene-compliant PMU studio serving clients across Pune.",
      },
    ],
    admissionChecklist: [
      "Copy of latest educational qualification",
      "Government photo ID (Aadhaar / PAN)",
      "Two recent passport-size photographs",
    ],
    faqs: [
      {
        q: "Can a complete beginner join the microblading course in Pune?",
        a: "Yes. CMM starts from foundational skin science, sanitation and symmetry mapping before progressing to practice latex and supervised demonstrations.",
      },
      {
        q: "Which semi-permanent makeup services are taught in CMM?",
        a: "CMM covers manual microblading hair strokes, ombré/powder brows, combination brows, lip blush, dark-lip neutralisation and an introduction to scalp micropigmentation (SMP).",
      },
      {
        q: "Do I need a medical degree for CMM?",
        a: "No. CMM is designed specifically for non-doctors, beauticians, makeup artists and fresh learners.",
      },
      {
        q: "Is dark-lip neutralisation and colour correction covered?",
        a: "Yes. Module 2 and Module 3 cover Fitzpatrick undertones, neutralising pigmented lips and correcting faded old brow tattoos.",
      },
      {
        q: "How do I know the upcoming batch date and fees on Sinhgad Road?",
        a: "Call +91 74474 24938 or submit a WhatsApp enquiry to receive the latest CMM batch schedule and fee structure.",
      },
    ],
  },
  {
    slug: "cosmetology-trichology-technician-diploma-dctt",
    code: "DCTT",
    name: "Diploma in Cosmetology & Trichology Technician",
    category: "non-doctors",
    award: "Diploma",
    format: "Comprehensive Skin, Device Safety & Hair Clinic Practical Training",
    trainingMode: "Offline Classroom + Clinic Practical Training (Sinhgad Rd, Pune)",
    seoTitle: "Diploma in Cosmetology & Trichology Technician in Pune (DCTT)",
    seoDescription:
      "Enroll in the Diploma in Cosmetology & Trichology Technician (DCTT) in Pune (Anand Nagar, Sinhgad Rd). Skin & scalp analysis, HydraFacial, chemical peels, laser safety & hair care for non-doctors.",
    seoKeywords: [
      "diploma in cosmetology and trichology Pune",
      "DCTT course Pune",
      "cosmetology course for non doctors Pune",
      "skin and hair technician diploma Pune",
      "cosmetology institute Sinhgad Road Pune",
      "HydraFacial and chemical peel course Pune",
    ],
    summary:
      "A comprehensive career diploma uniting skin cosmetology, modern aesthetic device support and trichology care for clinics and upscale salons in Pune.",
    overview: [
      "The Diploma in Cosmetology & Trichology Technician (DCTT) at AIAMS, Anand Nagar, Sinhgad Road, Pune is a complete non-doctor career foundation for learners who want to work competently across both skin and hair services inside modern cosmetology clinics, dermatology centres and luxury wellness studios.",
      "With clinical facials, hydradermabrasion, superficial peels, laser hair reduction support and structured scalp care therapies in continuous demand across Pune, DCTT pairs skin and hair anatomy with hands-on consultation, room turnaround, machine hygiene and client-care workflows—clearly aligned to technician scope of practice.",
    ],
    highlights: [
      "Skin typing, Fitzpatrick assessment & visual scalp analysis",
      "Clinical facials, hydradermabrasion, dermaplaning & superficial peels",
      "Laser hair reduction safety, cooling & RF/device assisting",
      "Anti-dandruff, high-frequency & hair-fall support protocols",
    ],
    whoItsFor: [
      {
        title: "Students & Career Changers",
        detail: "Start a structured, practical career in Pune's fast-growing skin clinics and medical wellness sector with no medical degree needed.",
      },
      {
        title: "Beauticians & Salon Therapists",
        detail: "Move beyond basic parlour facials into clinical-grade skin analysis, hydradermabrasion and scalp care.",
      },
      {
        title: "Aspiring Clinic Technicians",
        detail: "Prepare for full-time skin therapist, laser-support assistant and trichology technician roles.",
      },
      {
        title: "Salon & Studio Entrepreneurs",
        detail: "Build systematic consultation, hygiene and home-care retail knowledge to upgrade client retention.",
      },
    ],
    audience: "Students, beauticians, salon therapists and career changers (non-doctors) entering clinical cosmetology and trichology support.",
    eligibility: "Open to non-doctors. Contact our Sinhgad Road, Pune admissions desk for minimum education and upcoming batch details.",
    image: "/courses/dctt.jpg",
    modules: [
      {
        title: "Skin Science & Clinical Cosmetology",
        practical: "Skin typing, Wood's lamp / visual assessment & clinical facial protocols",
        topics: [
          "Skin structure, barrier physiology & Fitzpatrick skin typing",
          "Assessing acne-prone, pigmented, sensitive, oily & ageing skin",
          "Medical-grade cleansing, clinical facials & safe extractions",
          "Overview of superficial chemical peels, dermaplaning & microdermabrasion",
        ],
      },
      {
        title: "Aesthetic Devices & Laser Safety Support",
        practical: "Hydradermabrasion demo, LHR prep & safety eyewear protocol drill",
        topics: [
          "Hydradermabrasion, ultrasonic & LED phototherapy workflows",
          "Laser safety fundamentals, eyewear, skin cooling & pre/post LHR prep",
          "Assisting doctors with RF skin tightening & body-contouring devices",
          "Handpiece sanitisation, maintenance logs & device contraindications",
        ],
      },
      {
        title: "Trichology & Hair Care Support",
        practical: "Visual scalp evaluation, exfoliation & high-frequency scalp demo",
        topics: [
          "Hair shaft anatomy, growth cycle & healthy scalp microbiome",
          "Recognising dandruff, oiliness, breakage & diffuse thinning signs",
          "Clinic-grade scalp exfoliation, high-frequency & therapeutic hair spa",
          "Guiding clients on gentle home care, washing & basic hair nutrition",
        ],
      },
      {
        title: "Clinic & Salon Operations",
        practical: "Mock consultation card, consent logging & room turnaround workflow",
        topics: [
          "Structured client intake, skin/hair history cards & informed consent",
          "Tool & linen sterilisation, infection control & hygiene audits",
          "Professional ethics, communication & managing client expectations",
          "Ethical home-care retail recommendations & follow-up scheduling",
        ],
      },
    ],
    howItWorks: [
      {
        step: "01",
        title: "Skin & Hair Foundations",
        detail: "Learn how to classify skin types, understand scalp health and conduct structured consultations.",
      },
      {
        step: "02",
        title: "Clinical Cosmetology Lab",
        detail: "Train on medical-grade facials, hydradermabrasion, dermaplaning and superficial peel support.",
      },
      {
        step: "03",
        title: "Device & Trichology Practicals",
        detail: "Practice laser safety assistance, probe hygiene and supportive scalp/hair therapies.",
      },
      {
        step: "04",
        title: "Assessment & Diploma",
        detail: "Complete practical and hygiene evaluations to earn your AIAMS DCTT technician diploma.",
      },
    ],
    outcomes: [
      {
        title: "Clinical Cosmetology Technician",
        detail: "Work in dermatology clinics, skin studios and medical aesthetic centres across Pune.",
      },
      {
        title: "Trichology Care Therapist",
        detail: "Deliver scalp assessments, anti-dandruff treatments and supportive hair-care sessions under supervision.",
      },
      {
        title: "Laser & Device Support Assistant",
        detail: "Assist qualified doctors with pre/post laser hair reduction and energy-based skin treatments.",
      },
      {
        title: "Senior Skin & Hair Specialist",
        detail: "Step into lead therapist roles at luxury salons, medispas and wellness centres.",
      },
    ],
    admissionChecklist: [
      "Copy of latest educational qualification certificate",
      "Government photo ID (Aadhaar / PAN)",
      "Two recent passport-size photographs",
    ],
    scope:
      "Medical diagnoses, prescriptions, invasive treatments and clinical laser/energy settings are handled solely by qualified, registered doctors. Technicians work strictly within supportive aesthetic and care boundaries.",
    faqs: [
      {
        q: "Do I need a medical degree to enroll in DCTT in Pune?",
        a: "No. DCTT is designed specifically for non-doctors, beauticians, salon staff and fresh career starters who want structured training in cosmetology and trichology support.",
      },
      {
        q: "What is the difference between DCTT and PGDMT?",
        a: "DCTT is a non-doctor technician diploma focused on clinical facials, hydradermabrasion, device support and hair-care therapies. PGDMT is a postgraduate medical trichology diploma exclusively for registered doctors (MBBS, BDS, BAMS, BHMS).",
      },
      {
        q: "Does DCTT cover both skin and hair training?",
        a: "Yes. Modules 1 and 2 cover skin cosmetology and aesthetic device support, while Module 3 focuses on scalp evaluation and supportive trichology therapies.",
      },
      {
        q: "Where can I attend DCTT classes in Pune?",
        a: "Classes and practical demonstrations are held at our campus: 2nd Floor, Subhadra Smruti Building, Manikbag, Sinhgad Rd, Anand Nagar, Pune 411051.",
      },
      {
        q: "How can I check DCTT fees and batch timings?",
        a: "Call +91 74474 24938 or send a WhatsApp enquiry to get the latest fee sheet and upcoming batch calendar.",
      },
    ],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const getCategory = (id: CategoryId) => categories.find((c) => c.id === id);

export const coursesIn = (category: CategoryId) =>
  courses.filter((c) => c.category === category);

/** Small, serialisable shape handed to client components. */
export const courseMenu = categories.map((category) => ({
  label: category.label,
  href: category.href,
  items: coursesIn(category.id).map(({ slug, code, name }) => ({ slug, code, name })),
}));

export type CourseMenu = typeof courseMenu;
