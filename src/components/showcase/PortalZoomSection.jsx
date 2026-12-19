import { useEffect, useRef } from "react";
import Button from "../ui/Button";

/**
 * PortalZoomSection
 * Inspired by Emerald Aviation's cabin-window zoom reveal — translated into
 * pure private-wealth financial architecture (champagne-gold beveled portal
 * arch opening into SSJ Finance's multi-asset heritage).
 *
 * Uses pure GPU-composited transform3d + opacity (zero WebGL overhead = silky 120fps).
 */
export default function PortalZoomSection() {
  const wrapperRef = useRef(null);
  const frameRef = useRef(null);
  const backdropRef = useRef(null);
  const innerWorldRef = useRef(null);
  const outerLabelRef = useRef(null);
  const revealCopyRef = useRef(null);
  const ring1Ref = useRef(null);
  const ring2Ref = useRef(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / maxScroll;
      const p = Math.max(0, Math.min(1, raw));

      // Smooth cubic easing for zoom rush
      const zoomP = p < 0.15 ? 0 : Math.min(1, (p - 0.15) / 0.58);
      const easedZoom = zoomP * zoomP * (3 - 2 * zoomP);

      // Architectural Portal Window zooms right past the viewer (1 -> 12x)
      if (frameRef.current) {
        const s = 1 + easedZoom * 10.5;
        frameRef.current.style.transform = `translate3d(0, 0, 0) scale(${s})`;
        frameRef.current.style.opacity = String(p > 0.72 ? Math.max(0, 1 - (p - 0.72) / 0.16) : 1);
      }

      // Outer room labels fade out as camera enters the portal
      if (outerLabelRef.current) {
        const out = Math.max(0, 1 - p * 3.4);
        outerLabelRef.current.style.opacity = String(out);
        outerLabelRef.current.style.transform = `translate3d(0, ${-p * 60}px, 0)`;
      }

      // Depth rings parallax inside the portal
      if (ring1Ref.current) {
        ring1Ref.current.style.transform = `translate3d(0, 0, 0) scale(${0.85 + p * 0.9}) rotate(${p * 32}deg)`;
      }
      if (ring2Ref.current) {
        ring2Ref.current.style.transform = `translate3d(0, 0, 0) scale(${1.05 + p * 0.65}) rotate(${-p * 24}deg)`;
      }

      // Inner world background slowly settles into crisp clarity
      if (innerWorldRef.current) {
        const ws = 1.08 - easedZoom * 0.08;
        innerWorldRef.current.style.transform = `translate3d(0, 0, 0) scale(${ws})`;
      }

      // Soft veil clears as you fly through the window
      if (backdropRef.current) {
        backdropRef.current.style.opacity = String(Math.max(0, 1 - easedZoom * 1.15));
      }

      // Heritage vision copy glides in smoothly as the portal opens (no empty gap!)
      if (revealCopyRef.current) {
        const enter = Math.max(0, Math.min(1, (p - 0.32) / 0.24));
        revealCopyRef.current.style.opacity = String(enter);
        revealCopyRef.current.style.transform = `translate3d(0, ${(1 - enter) * 34}px, 0)`;
        revealCopyRef.current.style.pointerEvents = enter > 0.35 ? "auto" : "none";
      }

      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const pillars = [
    { year: "1996", title: "Incorporated", desc: "SSJ Finance & Securities Pvt. Ltd. established in Mumbai." },
    { year: "2000", title: "CDSL DP Member", desc: "Seamless depository services & demat integration." },
    { year: "2003", title: "Commodities Desk", desc: "Expanded to MCX, NCDEX & NMCE via SSJ Commodities." },
    { year: "2026", title: "Digital Multi-Asset", desc: "Modern trading, IPOs, mutual funds & research desk." },
  ];

  return (
    <section
      ref={wrapperRef}
      id="vision"
      className="relative h-[200vh] bg-paper border-t border-line"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Inner World Revealed Through the Portal Window */}
        <div
          ref={innerWorldRef}
          className="absolute inset-0 will-change-transform flex items-center justify-center"
          style={{
            background: `
              radial-gradient(ellipse 75% 60% at 50% 42%, rgba(212, 178, 89, 0.2) 0%, transparent 68%),
              radial-gradient(ellipse 65% 55% at 18% 75%, rgba(15, 33, 59, 0.08) 0%, transparent 65%),
              linear-gradient(180deg, #f8fafc 0%, #eef2f6 50%, #fbf7eb 100%)
            `,
          }}
        >
          {/* Architectural Horizon & Perspective Rings */}
          <div
            ref={ring1Ref}
            className="absolute w-[38rem] h-[38rem] rounded-full border border-gold-400/40 pointer-events-none will-change-transform"
          />
          <div
            ref={ring2Ref}
            className="absolute w-[26rem] h-[26rem] rounded-full border border-navy-900/15 pointer-events-none will-change-transform"
            style={{ borderStyle: "dashed" }}
          />
          <div
            className="absolute inset-0 pointer-events-none opacity-35"
            style={{
              backgroundImage: `
                linear-gradient(rgba(15, 23, 42, 0.05) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15, 23, 42, 0.05) 1px, transparent 1px)
              `,
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        {/* Heritage Content Revealed After Flying Through the Portal */}
        <div
          ref={revealCopyRef}
          style={{ opacity: 0 }}
          className="relative z-20 container max-w-5xl text-center px-6 will-change-transform"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-gold-200 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-700 mb-5 shadow-elevation-1">
            Inside Our Legacy
          </span>
          <h2 className="font-display font-semibold text-navy-900 text-[clamp(2rem,1.35rem+2.5vw,3.6rem)] leading-[1.06] tracking-[-0.035em]">
            Nearly Three Decades of{" "}
            <span className="text-gold-600">Trusted Stewardship</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base md:text-lg text-ink-2 max-w-2xl mx-auto leading-relaxed">
            Every cycle has reinforced our commitment — transparent governance, research-backed perspective, and putting investor interest first.
          </p>

          <div className="mt-9 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 text-left">
            {pillars.map((item) => (
              <div
                key={item.year}
                className="bg-white/92 border border-line rounded-2xl p-4 sm:p-5 shadow-elevation-1"
              >
                <span className="inline-block font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-navy-900 text-gold-300">
                  {item.year}
                </span>
                <h3 className="text-sm sm:text-base font-semibold text-navy-900 mt-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Button variant="pill" size="md" href="#services">
              Explore Multi-Asset Solutions
              <svg className="arrow w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </div>
        </div>

        {/* Soft outer gallery backdrop that clears as you zoom through the window */}
        <div
          ref={backdropRef}
          className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-stone via-white to-stone"
        />

        {/* Sculpted Architectural Portal Window Frame (Zooms Past Camera!) */}
        <div
          ref={frameRef}
          className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center will-change-transform"
        >
          <div
            className="relative w-[min(78vw,340px)] sm:w-[min(46vw,400px)] aspect-[3/4] rounded-[180px]"
            style={{
              boxShadow: "0 0 0 120vmax #f5f7fa, inset 0 0 0 10px rgba(196,157,59,0.28), inset 0 0 0 2px rgba(15,33,59,0.45), 0 30px 90px rgba(15,23,42,0.12)",
            }}
          >
            {/* Outer Precision Gold Bevel */}
            <div className="absolute -inset-3 rounded-[196px] border border-gold-400/50" />
            <div className="absolute inset-3 rounded-[164px] border border-white/80" />
          </div>
        </div>

        {/* Framing Labels Before Zoom */}
        <div
          ref={outerLabelRef}
          className="absolute inset-x-0 top-10 sm:top-14 z-40 pointer-events-none text-center px-6 will-change-transform"
        >
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-700">
            Perspective • Scroll to Enter
          </span>
          <h3 className="mt-2 font-display font-semibold text-navy-900 text-xl sm:text-3xl tracking-[-0.03em]">
            A Clearer View of Long-Term Wealth
          </h3>
        </div>
      </div>
    </section>
  );
}
