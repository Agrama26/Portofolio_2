type ClassValue = string | number | false | null | undefined;

/** Gabungkan class name secara kondisional (pengganti ringan clsx). */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}

/** Batasi angka ke rentang [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Interpolasi linear antara a dan b. */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Pad indeks menjadi dua digit: 3 -> "03". */
export function pad2(value: number): string {
  return String(value).padStart(2, "0");
}