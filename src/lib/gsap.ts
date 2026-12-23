import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  // Abaikan resize akibat address bar mobile agar pin tidak "melompat"
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };