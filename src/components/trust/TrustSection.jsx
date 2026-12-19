import { useRef, useState, useEffect } from "react";
import SectionHeader from "../ui/SectionHeader";
import { company } from "../../data/company";
import Card from "../ui/Card";

function formatDisplay(val, format) {
  if (format === "compact" && val >= 1000) {
    return `${Math.round(val / 1000)}K`;
  }
  return Math.floor(val).toLocaleString("en-IN");
}

function StatCounter({ label, value, suffix = "", format }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(formatDisplay(value, format));
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const start = performance.now();
          const duration = 1200;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(formatDisplay(value * eased, format));
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(formatDisplay(value, format));
          };
          requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, format]);

  return (
    <div
      ref={ref}
      className="bg-stone/70 border border-line rounded-2xl p-5 text-center min-w-0"
    >
      <div className="tabular-nums text-2xl sm:text-3xl xl:text-4xl font-bold text-navy-900 leading-tight whitespace-nowrap">
        {display}
        <span className="text-gold-600">{suffix}</span>
      </div>
      <div className="text-xs sm:text-[13px] font-medium text-ink-muted mt-1.5 leading-snug">
        {label}
      </div>
    </div>
  );
}

const trustStats = [
  { label: "Years of Excellence", value: 28, suffix: "+" },
  { label: "Branch Offices", value: 13, suffix: "+" },
  { label: "States Covered", value: 6, suffix: "" },
  { label: "Registered Clients", value: 50000, suffix: "+", format: "compact" },
  { label: "Business Associates", value: 200, suffix: "+" },
  { label: "Exchange Memberships", value: 7, suffix: "" },
];

const credibilityItems = [
  {
    title: "SEBI Registered Stock Broker",
    detail: "INZ000178436 (NSE, BSE, CSE)",
  },
  {
    title: "CDSL Depository Participant",
    detail: "IN-DP-109-2015",
  },
  {
    title: "AMFI Registered Mutual Fund Distributor",
    detail: "ARN 40860",
  },
  {
    title: "SEBI Registered Research Analyst",
    detail: "INH000001527 | BSE Enlistment 5104",
  },
  {
    title: "SSJ Commodities — MCX, NCDEX, NMCE",
    detail: "SEBI INZ000013439",
  },
  {
    title: "Corporate Identity Number",
    detail: "U67120MH1996PTC104822",
  },
];

export default function TrustSection() {
  return (
    <section className="section section--paper border-t border-line" id="trust">
      <div className="container">
        <SectionHeader
          eyebrow="Trust & Credibility"
          title="Built on Regulatory Excellence"
          highlight="Verified"
          subtitle="Every registration, license, and compliance credential is publicly disclosed. Your trust is earned through transparency, governance, and strict regulatory adherence."
          align="center"
        />

        {/* Responsive 6-stat strip — zero overlap */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-12">
          {trustStats.map((stat) => (
            <StatCounter
              key={stat.label}
              label={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              format={stat.format}
            />
          ))}
        </div>

        {/* Registration Cards */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {credibilityItems.map((item) => (
            <Card
              key={item.title}
              className="p-6 bg-white border-line group hover:border-gold-300 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-gold-100 border border-gold-200/60 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 text-gold-700" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-navy-900 leading-snug">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-ink-muted font-mono mt-1 break-words">{item.detail}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Light-mode Disclosure Callout */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-mist border border-navy-700/15 text-center">
          <p className="text-xs sm:text-sm text-ink-2 max-w-4xl mx-auto leading-relaxed">
            <strong className="text-navy-900">Proprietary Trading Disclosure:</strong>{" "}
            {company.disclosure}
          </p>
        </div>

        <div className="mt-6 text-center">
          <a
            href="#footer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-gold-700 hover:text-navy-900 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
            View Regulatory Disclosures &amp; Investor Links
          </a>
        </div>
      </div>
    </section>
  );
}
