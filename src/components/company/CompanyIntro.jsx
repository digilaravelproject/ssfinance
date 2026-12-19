import { useRef, useState, useEffect } from "react";
import SectionHeader from "../ui/SectionHeader";
import { company, stats } from "../../data/company";
import Button from "../ui/Button";
import Card from "../ui/Card";

function formatStat(val, format) {
  if (format === "compact" && val >= 1000) {
    return `${Math.round(val / 1000)}K`;
  }
  return Math.floor(val).toLocaleString("en-IN");
}

function StatCounter({ label, value, suffix = "", format }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(formatStat(value, format));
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
            setDisplay(formatStat(value * eased, format));
            if (p < 1) requestAnimationFrame(tick);
            else setDisplay(formatStat(value, format));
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
    <div ref={ref} className="text-center p-3 rounded-xl bg-stone/70 border border-line/70">
      <div className="tabular-nums text-2xl sm:text-3xl font-bold text-navy-900 leading-tight">
        {display}
        <span className="text-gold-600">{suffix}</span>
      </div>
      <div className="text-xs text-ink-muted font-medium mt-1">{label}</div>
    </div>
  );
}

export default function CompanyIntro() {
  return (
    <section className="section section--paper border-t border-line" id="about">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Editorial Intro */}
          <div className="lg:col-span-7">
            <SectionHeader
              eyebrow="About SSJ Finance"
              title="Your Trusted Partner in Financial Growth"
              highlight="28+ Years"
              subtitle={
                <>
                  Since <strong className="text-navy-900">1996</strong>, SSJ Finance &amp; Securities Pvt. Ltd. has been empowering investors with comprehensive multi-asset solutions — equity, derivatives, commodities, currency, mutual funds, IPOs, and depository services. Our philosophy:{" "}
                  <em className="text-gold-700 font-medium">&ldquo;In your interest, always.&rdquo;</em>
                </>
              }
            />

            {/* 3 Cornerstones */}
            <div className="mt-10 grid sm:grid-cols-3 gap-4">
              {company.philosophy.cornerstones.map((cornerstone, i) => (
                <Card key={cornerstone} className="p-5 bg-stone/60 border-line hover:border-gold-300">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 flex items-center justify-center mb-3">
                    <span className="text-xs font-mono font-bold text-gold-700">0{i + 1}</span>
                  </div>
                  <h3 className="text-base font-semibold text-navy-900">{cornerstone}</h3>
                  <p className="text-xs text-ink-muted mt-1">Core pillar of our long-term partnership ethos.</p>
                </Card>
              ))}
            </div>

            {/* Core Values */}
            <div className="mt-8 pt-6 border-t border-line">
              <h3 className="text-base font-semibold text-navy-900 mb-3">Core Values</h3>
              <div className="flex flex-wrap gap-2">
                {company.philosophy.values.map((value) => (
                  <span
                    key={value}
                    className="px-3.5 py-1.5 bg-stone border border-line rounded-full text-xs sm:text-sm font-medium text-ink-2 hover:border-gold-400 hover:bg-gold-50 hover:text-gold-700 transition-colors"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>

            {/* Heritage Timeline Strip */}
            <div className="mt-8 pt-6 border-t border-line">
              <h3 className="text-base font-semibold text-navy-900 mb-4">Key Milestones</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {company.history.slice(0, 4).map((m) => (
                  <div key={m.year} className="flex items-start gap-3 p-3 rounded-xl bg-stone/50 border border-line/70">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-navy-900 text-gold-300 flex-shrink-0">
                      {m.year}
                    </span>
                    <p className="text-xs sm:text-sm text-ink-2 leading-snug">{m.event}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button variant="primary" size="md" href="#services">
                Explore Services
              </Button>
              <Button variant="secondary" size="md" href="#leadership">
                Meet Our Leadership
              </Button>
            </div>
          </div>

          {/* Right: Sticky Summary Cards */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24 space-y-5">
              {/* Scale Card */}
              <Card className="p-6 bg-white border-line shadow-elevation-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-semibold text-navy-900">Our Scale</h3>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-700 bg-gold-50 border border-gold-200 px-2.5 py-0.5 rounded-full">
                    Snapshot
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
                  {stats.map((stat) => (
                    <StatCounter
                      key={stat.label}
                      label={stat.label}
                      value={stat.value}
                      suffix={stat.suffix}
                      format={stat.format}
                    />
                  ))}
                </div>
              </Card>

              {/* Key Registrations */}
              <Card className="p-6 bg-white border-line shadow-elevation-1">
                <h3 className="text-base font-semibold text-navy-900 mb-4">Key Registrations</h3>
                <div className="space-y-2.5">
                  {company.registrations.slice(0, 4).map((reg) => (
                    <div
                      key={reg.regNo}
                      className="flex items-center gap-3 p-3 bg-stone rounded-xl border border-line/60"
                    >
                      <div className="w-9 h-9 rounded-lg bg-gold-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-gold-700" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-navy-900 truncate">
                          {reg.authority} — {reg.type}
                        </p>
                        <p className="text-xs text-ink-muted font-mono">{reg.regNo}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Founded Badge */}
              <Card className="p-5 text-center bg-gradient-to-br from-gold-50 via-white to-stone border-gold-200">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-700">
                  Established
                </p>
                <p className="text-3xl font-bold text-navy-900 tabular-nums mt-1">{company.established}</p>
                <p className="text-xs text-ink-muted mt-1">{company.yearsExperience}+ Years of Market Presence</p>
                <p className="text-[11px] text-ink-muted font-mono mt-2">CIN: {company.cin}</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
