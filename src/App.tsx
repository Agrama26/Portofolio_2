import SmoothScroll from "@/components/layout/SmoothScroll";
import HudOverlay from "@/components/layout/HudOverlay";
import Preloader from "@/components/layout/Preloader";
import CustomCursor from "@/components/layout/CustomCursor";
import KineticHero from "@/components/sections/KineticHero";
import About from "@/components/sections/About";
import OutfitSelect from "@/components/sections/OutfitSelect";
import TechStack from "@/components/sections/TechStack";
import PinnedProjects from "@/components/sections/PinnedProjects";
import Chronicle from "@/components/sections/Chronicle";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function App() {
  return (
    <SmoothScroll>
      <div className="grain relative bg-obsidian text-paper">
        <a
          href="#main"
          className="hud-label sr-only bg-lime px-4 py-3 text-obsidian focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200]"
        >
          Skip to content
        </a>

        <Preloader />
        <HudOverlay />
        <CustomCursor />

        <main id="main" tabIndex={-1} className="focus:outline-none">
          <KineticHero />
          <About />
          <OutfitSelect />
          <TechStack />
          <PinnedProjects />
          <Chronicle />
          <Gallery />
          <Contact />
        </main>
      </div>
    </SmoothScroll>
  );
}