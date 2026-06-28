import { HeroBackground } from "./HeroBackground";
import { HeroContent } from "./HeroContent";

export function Hero() {
  return (
    <section
      id="hero"
      className="flex min-h-screen items-center justify-center bg-hero-page pb-10 pt-24 sm:pb-12 sm:pt-28"
      aria-label="CrisisSync hero"
    >
      <div className="site-container">
        <div
          className="relative flex min-h-[min(72vh,640px)] w-full items-center justify-center overflow-hidden rounded-3xl sm:min-h-[min(75vh,680px)] lg:min-h-[min(78vh,720px)]"
          data-hero-card
        >
          <HeroBackground />
          <HeroContent />
        </div>
      </div>
    </section>
  );
}
