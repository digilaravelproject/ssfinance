import SectionHeader from "../ui/SectionHeader";
import { company } from "../../data/company";
import Card from "../ui/Card";

export default function LeadershipSection() {
  return (
    <section className="section section--stone border-t border-line" id="leadership">
      <div className="container">
        <SectionHeader
          eyebrow="Leadership & Network"
          title="Experienced Leadership, Nationwide Reach"
          highlight="45+ Years"
          subtitle="Guided by founder-promoters with decades of Indian capital market experience and a senior management team spanning broking, arbitrage, investment banking, and research."
          align="center"
        />

        {/* Promoters & Senior Team */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {company.leadership.map((leader, idx) => (
            <Card
              key={leader.name}
              className="p-6 bg-white border-line hover:border-gold-300 flex flex-col gap-4 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-700 text-gold-300 flex items-center justify-center flex-shrink-0 font-display font-bold text-lg shadow-sm">
                  {idx === 2 ? "SM" : leader.name.replace(/^Mr\.\s*/, "").split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-navy-900 leading-snug">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-semibold text-gold-700 mt-0.5">{leader.designation}</p>
                </div>
              </div>
              <p className="text-xs font-mono text-ink-muted bg-stone px-3 py-1.5 rounded-lg border border-line/70">
                {leader.experience}
              </p>
              <p className="text-sm text-ink-2 leading-relaxed flex-1">{leader.bio}</p>
            </Card>
          ))}
        </div>

        {/* Branch Network */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-semibold text-navy-900">
              Branch Network — 13 Offices Across 6 States
            </h3>
            <p className="text-sm text-ink-muted mt-1">
              Regional presence supporting clients and business associates across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {company.branches.map((branch) => (
              <Card
                key={branch.state}
                className="p-5 text-center bg-white border-line hover:border-gold-300 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-gold-100 border border-gold-200/70 flex items-center justify-center mx-auto mb-3 group-hover:scale-105 transition-transform">
                  <svg className="w-5 h-5 text-gold-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-navy-900 text-sm">{branch.state}</h4>
                <p className="text-xs text-ink-muted mt-1 leading-snug">{branch.cities.join(", ")}</p>
                <p className="text-xs font-semibold text-gold-700 mt-2">
                  {branch.count} {branch.count > 1 ? "Offices" : "Office"}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
