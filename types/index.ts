export type CategorySlug =
  | "osint"
  | "malware-analysis"
  | "reconnaissance"
  | "dns"
  | "certificates"
  | "threat-intelligence"
  | "ctf"
  | "learning"
  | "bug-bounty"
  | "cloud-security"
  | "network-security"
  | "red-team"
  | "blue-team"
  | "reverse-engineering"
  | "digital-forensics"
  | "linux"
  | "programming"
  | "password-security"
  | "email-security"
  | "wireless-security";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  icon: string; // lucide icon name
}

export type Pricing = "free" | "freemium" | "paid";
export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface Tool {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  categories: CategorySlug[];
  tags: string[];
  pricing: Pricing;
  difficulty: Difficulty;
  website: string;
  popularity: number; // 0-100, used for sorting/trending
  isNew?: boolean;
  useCases: string[];
  advantages: string[];
  limitations: string[];
  alternatives: string[]; // tool slugs
  addedAt: string; // ISO date
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  tags: string[];
  author: string;
  publishedAt: string;
  readTime: number;
  coverGradient: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}
