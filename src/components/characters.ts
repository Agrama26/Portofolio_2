export interface Character {
  id: string;
  name: string;
  outfit: string;
  photo: string;
  summary: string;
  skills: string[];
}

export const characters: Character[] = [
  {
    id: "dev",
    name: "Developer",
    outfit: "Dark hoodie",
    photo: "/characters/dev.webp",
    summary: "Builds web apps end to end, from inventory tracking across 5 branches to hospital ward workflows.",
    skills: ["React", "TypeScript", "Node.js", "FastAPI", "PostgreSQL", "Supabase"],
  },
  {
    id: "ai",
    name: "AI Researcher",
    outfit: "Smart casual",
    photo: "/characters/ai.webp",
    summary: "Classifies oil palm leaf diseases with a fine-tuned ResNet-50, trained on 2,500 field images from Pangkalan Susu.",
    skills: ["PyTorch", "TensorFlow", "scikit-learn", "ResNet-50", "Transfer Learning"],
  },
  {
    id: "tech",
    name: "IT Technician",
    outfit: "Work shirt",
    photo: "/characters/tech.webp",
    summary: "Interned at PT. Medianusa PermanaNet Medan (Aug 2025 to Jan 2026), deploying and troubleshooting network hardware.",
    skills: ["Servers", "Routers", "Switches", "Hubs"],
  },
  {
    id: "lead",
    name: "Leader",
    outfit: "Campus jacket",
    photo: "/characters/lead.webp",
    summary: "Led the Education Division at KOMIT PNL and the Student Welfare Department at HIMATIK PNL.",
    skills: ["KOMIT PNL", "HIMATIK PNL", "GenBI PNL", "BNSP Content Creator"],
  },
];