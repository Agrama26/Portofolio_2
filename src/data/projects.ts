import type { Project } from "@/types";

export const projects: readonly Project[] = [
  {
    id: "nyakwit-ai",
    index: "01",
    title: "NyakWit AI",
    category: "Deep Learning & Full-Stack Web App",
    summary:
      "Oil palm leaf disease classification system built on a fine-tuned ResNet-50 Transfer Learning architecture, trained on images collected directly in the field at Pangkalan Susu plantations.",
    highlights: [
      "Fine-tuned ResNet-50 with Transfer Learning for leaf condition classification.",
      "Trained on 2,500 field-collected plantation images from Pangkalan Susu.",
      "End-to-end product: PyTorch model served by a FastAPI backend, consumed by a React + TypeScript frontend.",
    ],
    specs: [
      { label: "MODEL", value: "ResNet-50 (fine-tuned)" },
      { label: "METHOD", value: "Transfer Learning" },
      { label: "DATASET", value: "2,500 field-collected images" },
      { label: "SOURCE", value: "Pangkalan Susu plantations" },
      { label: "SERVING", value: "FastAPI + Supabase" },
    ],
    stack: [
      "PyTorch",
      "FastAPI",
      "React 18",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
    ],
    repoUrl: "https://github.com/Agrama26/NyakWit_Back",
  },
  {
    id: "enterprise-wms",
    index: "02",
    title: "Enterprise Warehouse Management System",
    category: "Multi-Branch Network Inventory",
    summary:
      "Full-stack inventory and asset tracking platform engineered for PT. Medianusa PermanaNet Medan to monitor network hardware across five operational branches.",
    highlights: [
      "Tracks routers, switches, servers, and hubs across 5 operational branches.",
      "Built as the internal system during the Assistant Technician internship.",
      "Full-stack delivery: React.js interface, Node.js API, MySQL data layer.",
    ],
    specs: [
      { label: "CLIENT", value: "PT. Medianusa PermanaNet Medan" },
      { label: "BRANCHES", value: "5 operational branches" },
      { label: "ASSETS", value: "Routers, switches, servers, hubs" },
      { label: "ROLE", value: "Assistant Technician Intern" },
    ],
    stack: ["React.js", "Node.js", "MySQL", "Tailwind CSS"],
  },
  {
    id: "hospital-ward-shift",
    index: "03",
    title: "Hospital Ward & Shift Operations",
    category: "Healthcare Workflow System",
    summary:
      "Responsive hospital ward management web application that streamlines inpatient admission and discharge, structured nurse shift handovers, and accountability through an immutable audit trail.",
    highlights: [
      "Inpatient admission and discharge workflows in a single responsive interface.",
      "Structured morning, afternoon, and night nurse shift handovers.",
      "Role-based access control (Head Nurse vs. Staff Nurse) with an immutable audit trail.",
    ],
    specs: [
      { label: "WORKFLOW", value: "Admission & discharge" },
      { label: "SHIFTS", value: "Morning / Afternoon / Night" },
      { label: "ACCESS", value: "Head Nurse / Staff Nurse (RBAC)" },
      { label: "AUDIT", value: "Immutable audit trail" },
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
];