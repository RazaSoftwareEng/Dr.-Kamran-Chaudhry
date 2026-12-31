/**
 * Single source of truth for all site content.
 *
 * Facts below were gathered from public listings (Marham.pk profile, LinkedIn
 * headline, and a clinic poster for MSK Dialysis & Medical Complex).
 * Fees and timings change often — confirm them with the doctor before launch.
 */

export const site = {
  // TODO: replace with the real domain once it is purchased.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.drkamranch.com",
  locale: "en_PK",
};

export const profile = {
  name: "Prof. Dr. Ch Mohammad Kamran",
  shortName: "Dr. Kamran Chaudhry",
  alsoKnownAs: ["Dr. Kamran Chaudhry", "Prof. Dr. Kamran Ch", "Dr. Mohammad Kamran Ch"],
  title: "Professor of Surgery · General & Laparoscopic Surgeon",
  city: "Lahore",
  country: "Pakistan",
  photo: "/images/dr-kamran.webp",
  /** JPG copy for social link previews (WhatsApp/Facebook) and structured data. */
  shareImage: "/images/dr-kamran.jpg",
  qualifications: ["MBBS", "FCPS (General Surgery)", "FACS", "Certificate in Medical Teaching"],
  pmdcVerified: true,
  experienceYears: 33,
  tagline:
    "Professor of Surgery at Allama Iqbal Medical College / Jinnah Hospital, Lahore, and former Principal of Narowal Medical College.",
  summary: [
    "Prof. Dr. Ch Mohammad Kamran is a senior General and Laparoscopic Surgeon based in Lahore with more than 33 years of experience. He is Professor of Surgery at Allama Iqbal Medical College / Jinnah Hospital, Lahore, where he rose from Registrar to Professor and Head of the Surgery Department. He has also served as Principal of Narowal Medical College, leading the institution's academic and administrative work.",
    "A Fellow of the College of Physicians & Surgeons of Pakistan (FCPS) and of the American College of Surgeons (FACS), he combines clinical practice with medical education, holding a Certificate in Medical Teaching from the University of Health Sciences, Lahore.",
    "His clinical focus covers laparoscopic (minimally invasive) surgery, breast surgery, thyroid surgery and the full range of general surgical procedures.",
  ],
  stats: [
    { value: "33+", label: "Years of experience" },
    { value: "4.9/5", label: "Patient rating on Marham" },
    { value: "95%", label: "Patient satisfaction score" },
    { value: "Ex-Principal", label: "Narowal Medical College" },
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/dr-mohammad-kamran-ch-professor-1385b350/",
    marham: "https://www.marham.pk/doctors/lahore/general-surgeon/prof-dr-ch-mohammad-kamran",
  },
};

/** Appointments are booked by phone call or WhatsApp. */
const phone = "923004423333";
const waMessage = "Assalam o Alaikum, I would like to book an appointment with Prof. Dr. Ch Mohammad Kamran.";
export const contact = {
  phoneDisplay: "+92 300 4423333",
  phoneE164: `+${phone}`,
  tel: `tel:+${phone}`,
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`,
};

export const education = [
  {
    degree: "MBBS",
    institution: "Medical College, Rawalpindi",
    place: "Rawalpindi",
    note: "Bachelor of Medicine & Bachelor of Surgery",
  },
  {
    degree: "FCPS (General Surgery)",
    institution: "College of Physicians & Surgeons Pakistan",
    place: "Karachi",
    note: "Fellowship in General Surgery",
  },
  {
    degree: "FACS",
    institution: "American College of Surgeons",
    place: "United States",
    note: "Fellow of the American College of Surgeons",
  },
  {
    degree: "Certificate in Medical Teaching",
    institution: "University of Health Sciences",
    place: "Lahore",
    note: "Formal training in medical education",
  },
];

/** Career progression — senior roles first. */
export const career = [
  {
    role: "Professor of Surgery",
    org: "Allama Iqbal Medical College / Jinnah Hospital, Lahore",
    detail: "Head of the Surgery Department. Teaches undergraduate and postgraduate surgical trainees and performs complex surgery.",
  },
  {
    role: "Principal (former)",
    org: "Narowal Medical College, Narowal",
    detail: "Led the medical college's academic programme, faculty and administration.",
  },
  {
    role: "Associate Professor of Surgery",
    org: "Jinnah Hospital, Lahore",
    detail: "Took on senior teaching duties and complex surgical cases.",
  },
  {
    role: "Assistant Professor of Surgery",
    org: "Jinnah Hospital, Lahore",
    detail: "Began academic teaching alongside elective and emergency surgery.",
  },
  {
    role: "Senior Registrar, Surgery",
    org: "Jinnah Hospital, Lahore",
    detail: "Senior surgical role covering elective lists and emergency care.",
  },
  {
    role: "Registrar, Surgery",
    org: "Jinnah Hospital, Lahore",
    detail: "Surgical training and service following the fellowship.",
  },
];

export const specialties = [
  {
    name: "Laparoscopic Surgery",
    description:
      "Minimally invasive keyhole surgery with smaller incisions, less pain and faster recovery.",
    procedures: [
      "Laparoscopic cholecystectomy (gallbladder)",
      "Diagnostic & operative laparoscopy",
      "Total laparoscopic hysterectomy",
      "Laparoscopic tubal ligation",
    ],
  },
  {
    name: "Breast Surgery",
    description:
      "Assessment and surgical treatment of breast lumps, breast cancer and gynecomastia.",
    procedures: [
      "Breast cancer surgery",
      "Mastectomy & modified radical mastectomy",
      "Breast cosmetic surgery",
      "Gynecomastia surgery",
    ],
  },
  {
    name: "Thyroid & Neck Surgery",
    description: "Surgery of the thyroid gland, the parotid gland and other head & neck conditions.",
    procedures: ["Thyroidectomy", "Parotid gland surgery", "Tonsillectomy"],
  },
  {
    name: "General & Colorectal Surgery",
    description: "The full range of abdominal, colorectal and soft-tissue surgery.",
    procedures: [
      "Hernia repair (incl. inguinal hernia)",
      "Appendectomy",
      "Haemorrhoidectomy (piles) & fistula repair",
      "Pilonidal sinus surgery",
      "Partial colectomy & colorectal surgery",
      "Ileostomy / colostomy & stoma reversal",
    ],
  },
  {
    name: "Vascular & Diabetic Foot",
    description: "Treatment of venous disease and complications of diabetes.",
    procedures: [
      "Varicose veins surgery",
      "Carotid endarterectomy",
      "Diabetic foot care & surgery",
      "Varicocele & hydrocele surgery",
    ],
  },
  {
    name: "Bariatric Surgery",
    description: "Weight-loss (obesity) surgery for suitable patients, alongside long-term follow-up.",
    procedures: ["Obesity / bariatric surgery"],
  },
];

export const conditions = [
  "Gallstones",
  "Hernia",
  "Appendicitis",
  "Piles (Haemorrhoids)",
  "Anal fistula",
  "Pilonidal sinus",
  "Breast cancer",
  "Gynecomastia",
  "Thyroid swelling / goitre",
  "Varicose veins",
  "Diabetic foot",
  "Intestinal obstruction",
  "Hydrocele & varicocele",
  "Obesity",
  "Ulcers & swellings",
];

export const locations = [
  {
    name: "Faisal Hospital",
    area: "Faisal Town, Lahore",
    type: "In-clinic consultation",
    timings: "Mon – Fri · 9:00 PM – 11:00 PM",
    fee: "Rs. 2,000",
  },
  {
    name: "Online Video Consultation",
    area: "Consult from home, anywhere",
    type: "Video consultation",
    timings: "Every day · 9:00 PM – 11:00 PM",
    fee: "Rs. 2,500",
  },
  {
    name: "MSK Dialysis & Medical Complex",
    area: "Lahore",
    type: "In-clinic consultation",
    timings: "Call or WhatsApp for timings",
    fee: null,
  },
];

export const faqs = [
  {
    q: "What does a general and laparoscopic surgeon treat?",
    a: "Conditions such as gallstones, hernia, appendicitis, piles, fistula, breast lumps, thyroid swellings and varicose veins. Laparoscopic (keyhole) techniques are used where suitable to reduce pain and recovery time.",
  },
  {
    q: "Where does Prof. Dr. Ch Mohammad Kamran see patients?",
    a: "He sees patients at Faisal Hospital, Faisal Town, Lahore (Monday to Friday evenings), and at MSK Dialysis & Medical Complex. Online video consultations are also available every day.",
  },
  {
    q: "How can I book an appointment?",
    a: "Appointments are booked by phone call or WhatsApp on +92 300 4423333, for both clinic visits and video consultations. Please bring any previous reports, scans and prescriptions to the visit.",
  },
  {
    q: "What are his qualifications and current position?",
    a: "He is Professor of Surgery at Allama Iqbal Medical College / Jinnah Hospital, Lahore, and former Principal of Narowal Medical College. He holds an MBBS (Medical College, Rawalpindi), FCPS in General Surgery (College of Physicians & Surgeons Pakistan), FACS (American College of Surgeons) and a Certificate in Medical Teaching (University of Health Sciences, Lahore). He is PMDC verified.",
  },
];
