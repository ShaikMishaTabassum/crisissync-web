/**
 * Layered gradient background approximating the Framer fluid mesh.
 * Replace the inner content with a React Three Fiber canvas when animations are added.
 */
export function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-3xl" data-hero-bg>
      <div className="absolute inset-0 bg-[#060a12]" aria-hidden="true" />
      <div
        className="hero-bg-gradient absolute inset-0 opacity-90"
        aria-hidden="true"
      />
      <div
        className="hero-bg-texture absolute inset-0 opacity-40 mix-blend-soft-light"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/8"
        aria-hidden="true"
      />
    </div>
  );
}
