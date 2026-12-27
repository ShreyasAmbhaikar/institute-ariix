// Centralised faculty & leadership profiles for Ariix Institute (AIAMS), Pune.

export type FacultyMember = {
  id: string;
  name: string;
  initials: string;
  qualification?: string;
  role: string;
  titleLine: string;
  bio: string;
  photo?: string;
  featured?: boolean;
};

export const founder: FacultyMember = {
  id: "dr-abhimanyu-jagtap",
  name: "Dr. Abhimanyu Jagtap",
  initials: "AJ",
  role: "Founder & Director",
  titleLine: "Aesthetic Physician & Trichologist",
  photo: "/images/dr-abhimanyu-jagtap.webp",
  featured: true,
  bio: "With a vision to elevate practical aesthetic medicine, clinical cosmetology and trichology education in Pune, Dr. Abhimanyu Jagtap founded Ariix Institute of Aesthetic Medicine & Surgery (AIAMS) to bridge the gap between textbook learning and confident, real-world clinical practice. Under his leadership, every program emphasizes hands-on demonstrations, patient safety, hygiene standards and ethical mentorship.",
};

export const teamMembers: FacultyMember[] = [
  {
    id: "dr-nilima-chavan",
    name: "Dr. Nilima Chavan",
    initials: "NC",
    qualification: "MBBS, DDV",
    role: "Faculty Mentor",
    titleLine: "Dermatologist",
    photo: "/images/dr-nilima-chavan.webp",
    bio: "Respected dermatologist and skin specialist in Pune focused on evidence-based dermatology, scalp health and non-surgical aesthetics. Brings diagnostic clarity and thoughtful clinical mentorship to learners across Anand Nagar, Sinhgad Road and Pune.",
  },
  {
    id: "dr-madhuri-jagtap",
    name: "Dr. Madhuri Jagtap",
    initials: "MJ",
    role: "Faculty Mentor",
    titleLine: "Cosmetologist, PMU & Laser Expert",
    bio: "Experienced cosmetologist, PMU and laser expert guiding trainees in semi-permanent makeup, laser safety workflows, skin rejuvenation protocols and safe clinical cosmetology tailored to modern Indian skin types.",
  },
  {
    id: "dr-amit-gupta",
    name: "Dr. Amit Gupta",
    initials: "AG",
    qualification: "MBBS",
    role: "Faculty Mentor",
    titleLine: "Hair Transplant Expert",
    bio: "MBBS hair transplant expert mentoring learners on follicular restoration planning, safe donor-zone evaluation, hairline design concepts, operating theatre discipline and graft preservation workflows.",
  },
  {
    id: "dr-swapna-athavale",
    name: "Dr. Swapna Athavale",
    initials: "SA",
    qualification: "MBBS, DNB, MCh",
    role: "Visiting Specialist",
    titleLine: "Plastic, Reconstructive & Cosmetic Surgeon",
    bio: "Board-trained plastic, reconstructive and cosmetic surgeon (MBBS, DNB, MCh) providing advanced anatomical perspective, surgical safety awareness and aesthetic judgment across clinical training modules.",
  },
];

export const allFaculty: FacultyMember[] = [founder, ...teamMembers];
