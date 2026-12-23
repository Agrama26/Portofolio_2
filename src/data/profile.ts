import type { Profile } from "@/types";

export const profile: Profile = {
  fullName: "Agung Ramadhan Setiawan",
  shortName: "Agung",
  headline: "D4 Informatics Engineering Graduate // Full-Stack & AI Developer",
  location: "Aceh, Indonesia",
  origin: "Pangkalan Susu, Langkat, North Sumatra",
  coordinates: "5.18°N 97.14°E",
  education: {
    degree: "D4 (Sarjana Terapan) Teknik Informatika",
    institution: "Politeknik Negeri Lhokseumawe",
    period: "2022–2026",
    gpa: "3.80 / 4.00",
  },
  github: {
    label: "Agrama26",
    href: "https://github.com/Agrama26",
  },
};

/** Kata kunci untuk marquee di bawah hero. */
export const heroKeywords: readonly string[] = [
  "Full-Stack Developer",
  "AI & Computer Vision",
  "React + TypeScript",
  "PyTorch",
  "ResNet-50",
  "FastAPI",
  "Node.js",
  "Supabase",
  "Transfer Learning",
];