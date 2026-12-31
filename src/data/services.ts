/**
 * Surgical services. Each entry powers a card on the home page and its own
 * SEO landing page at /services/[slug].
 *
 * Medical text is general patient information, not a promise of outcome.
 */

export type Service = {
  slug: string;
  name: string;
  /** Search-friendly <title> (kept under ~60 characters). */
  metaTitle: string;
  /** Search snippet (kept under ~160 characters). */
  metaDescription: string;
  description: string;
  overview: string[];
  procedures: string[];
  conditions: string[];
  whenToSee: string[];
  recovery: string;
  keywords: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "laparoscopic-surgery",
    name: "Laparoscopic Surgery",
    metaTitle: "Laparoscopic Surgeon in Lahore – Gallbladder & Keyhole Surgery",
    metaDescription:
      "Laparoscopic (keyhole) surgery in Lahore by Prof. Dr. Ch Mohammad Kamran: gallbladder removal, diagnostic laparoscopy and more. Book by call or WhatsApp.",
    description:
      "Minimally invasive keyhole surgery with smaller incisions, less pain and faster recovery.",
    overview: [
      "Laparoscopic surgery is performed through a few small incisions using a camera (laparoscope) and fine instruments, instead of one large cut. For suitable patients this usually means less pain after the operation, smaller scars, a shorter hospital stay and a quicker return to normal activities.",
      "Prof. Dr. Ch Mohammad Kamran performs a wide range of laparoscopic procedures, most commonly laparoscopic cholecystectomy (gallbladder removal) for gallstones. Every patient is assessed first to decide whether a laparoscopic or an open approach is safest.",
    ],
    procedures: [
      "Laparoscopic cholecystectomy (gallbladder removal)",
      "Diagnostic & operative laparoscopy",
      "Total laparoscopic hysterectomy",
      "Laparoscopic tubal ligation",
    ],
    conditions: ["Gallstones", "Gallbladder inflammation (cholecystitis)", "Unexplained abdominal pain", "Appendicitis"],
    whenToSee: [
      "Pain in the upper right abdomen, especially after fatty meals",
      "Gallstones found on an ultrasound",
      "Recurrent indigestion, nausea or bloating with abdominal pain",
      "Abdominal pain whose cause has not been found on scans",
    ],
    recovery:
      "After a routine laparoscopic gallbladder operation many patients go home within a day or two and return to light activity within about a week. Your surgeon will advise you based on your own operation and health.",
    keywords: [
      "laparoscopic surgeon in Lahore",
      "gallbladder surgery in Lahore",
      "laparoscopic cholecystectomy Lahore",
      "gallstones treatment Lahore",
      "keyhole surgery Lahore",
    ],
    faqs: [
      {
        q: "Is laparoscopic gallbladder surgery painful?",
        a: "It is done under general anaesthesia, so you feel nothing during the operation. Pain afterwards is usually mild and is controlled with painkillers; it is generally less than after open surgery.",
      },
      {
        q: "Can every patient have laparoscopic surgery?",
        a: "Most can, but not all. Previous operations, severe inflammation or other health issues may make open surgery safer. This is decided at the consultation and sometimes during the operation itself.",
      },
    ],
  },
  {
    slug: "breast-surgery",
    name: "Breast Surgery",
    metaTitle: "Breast Surgeon in Lahore – Breast Cancer & Lump Surgery",
    metaDescription:
      "Breast surgery in Lahore by Prof. Dr. Ch Mohammad Kamran: breast cancer surgery, mastectomy and gynecomastia treatment. Book by call or WhatsApp.",
    description: "Assessment and surgical treatment of breast lumps, breast cancer and gynecomastia.",
    overview: [
      "Any new breast lump or change should be checked by a specialist. Most breast lumps are not cancer, but early assessment means that if treatment is needed it can start as soon as possible.",
      "Prof. Dr. Ch Mohammad Kamran assesses breast problems in women and men and performs breast cancer surgery, including mastectomy and modified radical mastectomy, as well as surgery for gynecomastia (enlarged male breast tissue).",
    ],
    procedures: [
      "Breast cancer surgery",
      "Mastectomy & modified radical mastectomy",
      "Breast cosmetic surgery",
      "Gynecomastia surgery",
    ],
    conditions: ["Breast lumps", "Breast cancer", "Gynecomastia", "Breast abscess"],
    whenToSee: [
      "A new lump or thickening in the breast or armpit",
      "Change in the size or shape of the breast",
      "Nipple discharge, inversion or skin changes",
      "Enlarged breast tissue in men",
    ],
    recovery:
      "Recovery depends on the operation. Many patients go home within a few days of breast surgery. Breast cancer care often also involves oncology teams for further treatment, which will be planned with you.",
    keywords: [
      "breast surgeon in Lahore",
      "breast cancer surgery Lahore",
      "mastectomy Lahore",
      "breast lump treatment Lahore",
      "gynecomastia surgery Lahore",
    ],
    faqs: [
      {
        q: "Is every breast lump cancer?",
        a: "No. Most breast lumps are benign (not cancer). However, every new lump should be examined, usually with an ultrasound or mammogram and sometimes a biopsy, to be sure.",
      },
      {
        q: "Does he treat gynecomastia in men?",
        a: "Yes. Gynecomastia (enlarged male breast tissue) can be assessed and, where appropriate, treated surgically.",
      },
    ],
  },
  {
    slug: "thyroid-surgery",
    name: "Thyroid & Neck Surgery",
    metaTitle: "Thyroid Surgeon in Lahore – Thyroidectomy & Goitre Surgery",
    metaDescription:
      "Thyroid and neck surgery in Lahore by Prof. Dr. Ch Mohammad Kamran: thyroidectomy for goitre and nodules, parotid gland surgery. Book by call or WhatsApp.",
    description: "Surgery of the thyroid gland, the parotid gland and other head & neck conditions.",
    overview: [
      "The thyroid is a gland at the front of the neck. Swellings of the thyroid (goitre) and thyroid nodules are common. Many need only monitoring or medicine, but some need surgery because of their size, pressure symptoms or the result of a biopsy.",
      "Prof. Dr. Ch Mohammad Kamran performs thyroidectomy (removal of all or part of the thyroid gland) and parotid gland surgery, after careful assessment with blood tests, ultrasound and, when needed, a needle biopsy.",
    ],
    procedures: ["Thyroidectomy (total & partial)", "Parotid gland surgery", "Tonsillectomy"],
    conditions: ["Goitre (thyroid swelling)", "Thyroid nodules", "Parotid gland swelling", "Neck lumps"],
    whenToSee: [
      "A visible or growing swelling in the front of the neck",
      "Difficulty swallowing or breathing due to a neck swelling",
      "A thyroid nodule found on ultrasound",
      "A lump in front of the ear or below the jaw",
    ],
    recovery:
      "Most patients stay in hospital for a short time after thyroid surgery. Some may need thyroid hormone tablets afterwards; follow-up blood tests guide this.",
    keywords: [
      "thyroid surgeon in Lahore",
      "thyroidectomy Lahore",
      "goitre surgery Lahore",
      "thyroid nodule surgery Lahore",
      "parotid surgery Lahore",
    ],
    faqs: [
      {
        q: "Will I need medicine after thyroid surgery?",
        a: "If the whole thyroid gland is removed you will need a daily thyroid hormone tablet for life. After partial removal many patients do not, but blood tests are checked to be sure.",
      },
      {
        q: "Does every goitre need an operation?",
        a: "No. Small goitres without symptoms are often just monitored. Surgery is considered when a goitre is large, causes pressure symptoms or a biopsy is suspicious.",
      },
    ],
  },
  {
    slug: "general-surgery",
    name: "General & Colorectal Surgery",
    metaTitle: "General Surgeon in Lahore – Hernia, Piles & Fistula Surgery",
    metaDescription:
      "Hernia repair, piles (haemorrhoids), fistula, pilonidal sinus and colorectal surgery in Lahore by Prof. Dr. Ch Mohammad Kamran. Book by call or WhatsApp.",
    description: "The full range of abdominal, colorectal and soft-tissue surgery.",
    overview: [
      "General surgery covers many of the most common operations: hernia repair, appendix removal, and treatment of anal conditions such as piles (haemorrhoids), fistula and pilonidal sinus, as well as bowel (colorectal) surgery.",
      "With more than 33 years of experience, Prof. Dr. Ch Mohammad Kamran treats both planned (elective) and emergency surgical conditions, choosing the approach that suits each patient.",
    ],
    procedures: [
      "Hernia repair (incl. inguinal hernia)",
      "Appendectomy",
      "Haemorrhoidectomy (piles) & fistula repair",
      "Pilonidal sinus surgery",
      "Partial colectomy & colorectal surgery",
      "Ileostomy / colostomy & stoma reversal",
    ],
    conditions: ["Hernia", "Appendicitis", "Piles (haemorrhoids)", "Anal fistula", "Pilonidal sinus", "Intestinal obstruction"],
    whenToSee: [
      "A bulge in the groin or abdomen that may hurt when lifting or coughing",
      "Bleeding, pain or a lump around the back passage",
      "A painful, discharging lump near the tailbone",
      "Sudden severe abdominal pain (seek emergency care)",
    ],
    recovery:
      "Recovery varies widely, from a few days after a simple hernia or piles operation to several weeks after bowel surgery. You will receive instructions specific to your operation.",
    keywords: [
      "general surgeon in Lahore",
      "hernia surgery in Lahore",
      "piles treatment Lahore",
      "fistula surgery Lahore",
      "pilonidal sinus surgery Lahore",
      "appendix surgery Lahore",
    ],
    faqs: [
      {
        q: "Does a hernia go away on its own?",
        a: "No. A hernia does not heal by itself and can slowly enlarge. Repair is usually recommended, and urgently if the bulge becomes painful, hard or cannot be pushed back.",
      },
      {
        q: "Do piles always need surgery?",
        a: "No. Many cases improve with diet, fibre and medicine. Surgery is considered for large, bleeding or persistent piles that do not respond to other treatment.",
      },
    ],
  },
  {
    slug: "varicose-veins-diabetic-foot",
    name: "Vascular & Diabetic Foot",
    metaTitle: "Varicose Veins & Diabetic Foot Surgery in Lahore",
    metaDescription:
      "Varicose veins surgery, diabetic foot care, carotid endarterectomy and hydrocele/varicocele surgery in Lahore by Prof. Dr. Ch Mohammad Kamran.",
    description: "Treatment of venous disease and complications of diabetes.",
    overview: [
      "Varicose veins are swollen, twisted veins, usually in the legs, that can cause aching, heaviness, swelling and skin changes. Diabetes can damage nerves and blood supply in the feet, leading to ulcers and infections that need prompt care.",
      "Prof. Dr. Ch Mohammad Kamran treats varicose veins, diabetic foot problems, carotid artery disease (carotid endarterectomy) and conditions such as hydrocele and varicocele.",
    ],
    procedures: [
      "Varicose veins surgery",
      "Diabetic foot care & surgery",
      "Carotid endarterectomy",
      "Varicocele & hydrocele surgery",
    ],
    conditions: ["Varicose veins", "Diabetic foot ulcers", "Leg ulcers", "Hydrocele", "Varicocele"],
    whenToSee: [
      "Painful, bulging veins or leg swelling",
      "A wound or ulcer on the foot that is not healing, especially with diabetes",
      "Redness, swelling or discharge in a diabetic foot",
      "Scrotal swelling",
    ],
    recovery:
      "Recovery from varicose vein surgery is usually quick. Diabetic foot care often needs regular dressings, good sugar control and close follow-up.",
    keywords: [
      "varicose veins surgery Lahore",
      "diabetic foot treatment Lahore",
      "diabetic foot surgeon Lahore",
      "hydrocele surgery Lahore",
      "varicocele surgery Lahore",
    ],
    faqs: [
      {
        q: "When should a diabetic foot wound be seen by a surgeon?",
        a: "As soon as possible. Any wound, blister, colour change or swelling in a diabetic foot can worsen quickly, and early treatment greatly reduces the risk of serious infection.",
      },
      {
        q: "Are varicose veins only a cosmetic problem?",
        a: "Not always. They can cause pain, swelling, skin damage and ulcers, and treatment is recommended in these cases.",
      },
    ],
  },
  {
    slug: "bariatric-surgery",
    name: "Bariatric Surgery",
    metaTitle: "Bariatric (Weight Loss) Surgery in Lahore",
    metaDescription:
      "Bariatric and obesity surgery in Lahore by Prof. Dr. Ch Mohammad Kamran, with assessment and long-term follow-up. Book a consultation by call or WhatsApp.",
    description: "Weight-loss (obesity) surgery for suitable patients, alongside long-term follow-up.",
    overview: [
      "Bariatric (weight-loss) surgery can help people with severe obesity, especially when it is linked to conditions such as type 2 diabetes, high blood pressure or sleep apnoea, and when diet and exercise alone have not worked.",
      "Prof. Dr. Ch Mohammad Kamran assesses whether surgery is suitable, explains the options and their risks, and supports patients with follow-up after the operation.",
    ],
    procedures: ["Obesity / bariatric surgery"],
    conditions: ["Severe obesity", "Obesity with type 2 diabetes", "Obesity-related health problems"],
    whenToSee: [
      "Severe obesity despite sustained diet and exercise",
      "Obesity with diabetes, high blood pressure or joint problems",
      "To discuss whether weight-loss surgery is right for you",
    ],
    recovery:
      "Bariatric surgery requires lasting changes to diet and lifestyle, and regular follow-up to monitor weight, nutrition and health.",
    keywords: [
      "bariatric surgery Lahore",
      "weight loss surgery Lahore",
      "obesity surgery Lahore",
      "bariatric surgeon in Lahore",
    ],
    faqs: [
      {
        q: "Who is a candidate for bariatric surgery?",
        a: "Generally adults with severe obesity, or obesity with serious related conditions, after other methods have not worked. A full assessment decides whether it is appropriate.",
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
