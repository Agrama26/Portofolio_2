import type { GalleryOrg, GalleryPhoto } from "@/types";

export const galleryOrgs: readonly GalleryOrg[] = [
  {
    id: "komit",
    short: "KOMIT PNL",
    name: "Komunitas IT Politeknik Negeri Lhokseumawe",
    role: "Head of Education Division",
    period: "JUL 2024 — SEP 2025",
  },
  {
    id: "himatik",
    short: "HIMATIK PNL",
    name: "Himpunan Mahasiswa Jurusan TIK",
    role: "Head of Student Welfare Department",
    period: "JUL 2022 — JUL 2025",
  },
  {
    id: "genbi",
    short: "GenBI PNL",
    name: "GenBI Politeknik Negeri Lhokseumawe",
    role: "Social Media Admin",
    period: "APR 2024 — APR 2025",
  },
];

/**
 * Cara menambah foto:
 * 1. Simpan file di public/gallery/, mis. public/gallery/komit-01.jpg
 * 2. Isi src: "/gallery/komit-01.jpg", lalu ganti caption, alt, dan year.
 * 3. Tambah atau hapus entri sesuka Anda; grid dan filter menyesuaikan otomatis.
 * orgId harus sama dengan salah satu id di galleryOrgs.
 */
export const galleryPhotos: readonly GalleryPhoto[] = [
  {
    id: "komit-01",
    orgId: "komit",
    caption: "Dokumentasi kegiatan KOMIT PNL",
    alt: "Kegiatan KOMIT PNL",
  },
  {
    id: "komit-02",
    orgId: "komit",
    caption: "Dokumentasi kegiatan KOMIT PNL",
    alt: "Kegiatan KOMIT PNL",
  },
  {
    id: "himatik-01",
    orgId: "himatik",
    caption: "Dokumentasi kegiatan HIMATIK PNL",
    alt: "Kegiatan HIMATIK PNL",
  },
  {
    id: "himatik-02",
    orgId: "himatik",
    caption: "Dokumentasi kegiatan HIMATIK PNL",
    alt: "Kegiatan HIMATIK PNL",
  },
  {
    id: "genbi-01",
    orgId: "genbi",
    caption: "Dokumentasi kegiatan GenBI PNL",
    alt: "Kegiatan GenBI PNL",
  },
  {
    id: "genbi-02",
    orgId: "genbi",
    caption: "Dokumentasi kegiatan GenBI PNL",
    alt: "Kegiatan GenBI PNL",
  },
];