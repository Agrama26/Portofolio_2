import type { Outfit } from "@/types";

/**
 * Ganti title, tag, alt, dan isi `src` setelah foto siap.
 * Letakkan foto di public/outfits/, mis. public/outfits/outfit-01.jpg,
 * lalu tulis src: "/outfits/outfit-01.jpg".
 * Tambah atau hapus entri sesuka Anda; penomoran dan layout menyesuaikan otomatis.
 */
export const outfits: readonly Outfit[] = [
  {
    id: "outfit-01",
    index: "01",
    title: "Outfit 01",
    tag: "LOOK // 01",
    alt: "Agung Ramadhan Setiawan, outfit 01",
  },
  {
    id: "outfit-02",
    index: "02",
    title: "Outfit 02",
    tag: "LOOK // 02",
    alt: "Agung Ramadhan Setiawan, outfit 02",
  },
  {
    id: "outfit-03",
    index: "03",
    title: "Outfit 03",
    tag: "LOOK // 03",
    alt: "Agung Ramadhan Setiawan, outfit 03",
  },
  {
    id: "outfit-04",
    index: "04",
    title: "Outfit 04",
    tag: "LOOK // 04",
    alt: "Agung Ramadhan Setiawan, outfit 04",
  },
];