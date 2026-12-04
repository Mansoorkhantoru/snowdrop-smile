import { AwarenessArticle, DoctorProfile, OralProduct } from "@/types/dental";

export const doctorProfile: DoctorProfile = {
  name: "Dr. Fatima Imran",
  role: "Founder / CEO — Snowdrop Smile",
  credentials: ["BDS", "FCPS OMFS"],
  handle: "@snowdrop_smile",
  tagline: "Creating charismatic smiles by expert care and product",
  bio: "Dedicated to providing high-quality dental care to patients of all ages with modern clinical practices and home oral care guidance.",
  education: [
    "BDS (Bachelor of Dental Surgery) — Margalla Institute of Health Sciences",
    "FCPS-II Training in Oral and Maxillofacial Surgery (OMFS) — College of Physicians and Surgeons Pakistan",
  ],
  experience: [
    "Clinical & oral surgery experience across leading dental and medical hospitals in Rawalpindi and Lahore",
  ],
  phone: "03019768289",
  email: "snowdropsmile23@gmail.com",
};

export const featuredProducts: OralProduct[] = [
  {
    id: "portable-water-flosser",
    slug: "portable-water-flosser",
    name: "Portable Water Flosser",
    tagline: "A cleaner smile starts at home",
    availableInPakistan: true,
    highlights: [
      "Easy daily interdental cleaning at home",
      "Compact, rechargeable/portable design",
      "Great alternative or complement to traditional thread flossing",
    ],
    usageSteps: [
      "Fill the reservoir with lukewarm water.",
      "Select a gentle pressure mode and place the nozzle comfortably.",
      "Lean over the sink and glide along the gumline.",
    ],
  },
];

export const awarenessTopics: AwarenessArticle[] = [
  {
    slug: "thread-or-water-floss",
    title: "Thread or Water Floss?",
    category: "Product Guide",
    summary: "Compare traditional dental floss with a portable water flosser for daily plaque and debris removal.",
  },
  {
    slug: "bruxism",
    title: "Bruxism (Teeth Grinding)",
    category: "Oral Health",
    summary: "Understand teeth clenching/grinding and why it is more than just a minor habit.",
  },
  {
    slug: "smoking-effects-on-oral-cavity",
    title: "Effects of Smoking on Oral Cavity",
    category: "Prevention",
    summary: "See how smoking impacts gums, healing, and overall oral health compared to a healthy mouth.",
  },
  {
    slug: "scaling-and-wisdom-tooth",
    title: "Scaling & Wisdom Tooth Care",
    category: "Prevention",
    summary: "Key information on professional scaling and evaluating wisdom teeth.",
  },
];