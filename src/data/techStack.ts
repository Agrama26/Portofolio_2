import type { TechGroup } from "@/types";

export const techGroups: readonly TechGroup[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend",
    items: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "TanStack Router",
      "HTML5 / CSS3",
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Backend & Database",
    items: [
      "Node.js",
      "Python",
      "FastAPI",
      "Flask",
      "PHP",
      "MySQL",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    id: "ai",
    index: "03",
    title: "AI & Computer Vision",
    items: [
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "ResNet-50",
      "Transfer Learning",
    ],
  },
  {
    id: "tools",
    index: "04",
    title: "Tools & Deployment",
    items: ["Git", "GitHub", "Google Colab", "Vercel", "Railway", "Laragon"],
  },
];