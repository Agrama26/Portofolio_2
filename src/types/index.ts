export interface GalleryOrg {
  id: string;
  /** Nama singkat untuk chip filter, mis. "KOMIT PNL". */
  short: string;
  /** Nama lengkap organisasi. */
  name: string;
  role: string;
  period: string;
}

export interface GalleryPhoto {
  id: string;
  /** Harus cocok dengan salah satu id di galleryOrgs. */
  orgId: string;
  caption: string;
  /** Teks alternatif foto untuk pembaca layar. */
  alt: string;
  year?: string;
  /** Path foto di folder public, mis. "/gallery/komit-01.jpg". Kosongkan jika belum ada. */
  src?: string;
}

export interface ChronicleEntry {
  id: string;
  period: string;
  kind: ChronicleKind;
  title: string;
  /** Kode bahasa BCP-47 bila judul tidak berbahasa Inggris. */
  lang?: string;
  organization: string;
  description: string;
  note?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Profile {
  fullName: string;
  shortName: string;
  headline: string;
  location: string;
  origin: string;
  coordinates: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    gpa: string;
  };
  github: SocialLink;
}

export interface TechGroup {
  id: string;
  index: string;
  title: string;
  items: readonly string[];
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  highlights: readonly string[];
  specs: readonly ProjectSpec[];
  stack: readonly string[];
  repoUrl?: string;
}

export type ChronicleKind = "publication" | "experience" | "leadership";

export interface ChronicleEntry {
  id: string;
  period: string;
  kind: ChronicleKind;
  title: string;
  organization: string;
  description: string;
  note?: string;
}

export interface Outfit {
  id: string;
  index: string;
  title: string;
  /** Label HUD singkat di bawah judul. */
  tag: string;
  /** Teks alternatif foto untuk pembaca layar. */
  alt: string;
  /** Path foto di folder public, mis. "/outfits/outfit-01.jpg". Kosongkan jika belum ada. */
  src?: string;
}