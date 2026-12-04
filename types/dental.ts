export interface DoctorProfile {
  name: string;
  role: string;
  credentials: string[];
  handle: string;
  tagline: string;
  bio: string;
  education: string[];
  experience: string[];
  phone: string;
  email: string;
}

export interface OralProduct {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  availableInPakistan: boolean;
  highlights: string[];
  usageSteps: string[];
}

export interface AwarenessArticle {
  slug: string;
  title: string;
  category: "Prevention" | "Product Guide" | "Oral Health";
  summary: string;
}