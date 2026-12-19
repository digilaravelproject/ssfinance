import { useState } from "react";
import { cn } from "../../utils/cn";
import SectionHeader from "../ui/SectionHeader";
import { featuredResearch, marketCommentary } from "../../data/research";
import Card, { CardContent } from "../ui/Card";
import Button from "../ui/Button";

const filterTabs = [
  { id: "all", label: "All Insights" },
  { id: "market outlook", label: "Market Outlook" },
  { id: "equity fundamental", label: "Equity Fundamental" },
  { id: "equity technical", label: "Equity Technical" },
  { id: "commodities", label: "Commodities" },
  { id: "currency", label: "Currency" },
  { id: "mutual funds", label: "Mutual Funds" },
];

export default function ResearchSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredResearch =
    activeCategory === "all"
      ? featuredResearch
      : featuredResearch.filter((r) => r.category.toLowerCase() === activeCategory);

  return (
    <section className="section section--stone border-t border-line" id="research">
      <div className="container">
        <SectionHeader
          eyebrow="Research & Insights"
          title="Research-Driven Perspectives"
          highlight="Editorial"
          subtitle="Structured research notes, sector perspectives, and asset-allocation insights curated to help investors make informed, long-term financial decisions."
          align="center"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mt-10 mb-10">
          {filterTabs.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all border",
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-elevation-1"
                    : "bg-white text-ink-2 border-line hover:border-gold-400 hover:bg-gold-50 hover:text-navy-900"
                )}
                aria-pressed={active}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Research Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResearch.map((item) => (
            <Card
              key={item.id}
              className="group p-0 overflow-hidden h-full flex flex-col bg-white border-line hover:border-gold-300 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-44 bg-mist overflow-hidden border-b border-line">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 bg-white/95 backdrop-blur text-navy-900 border border-line text-[11px] font-semibold rounded-full shadow-sm">
                    {item.category}
                  </span>
                  <span className="px-2.5 py-1 bg-navy-900/85 text-white text-[11px] font-medium rounded-full backdrop-blur">
                    {item.readTime}
                  </span>
                </div>
              </div>

              <CardContent className="flex-1 flex flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-ink-muted mb-2.5">
                  <span className="font-mono tabular-nums">{item.date}</span>
                  <span aria-hidden="true">•</span>
                  <span>{item.author}</span>
                </div>
                <h3 className="text-lg font-semibold text-navy-900 mb-2 leading-snug group-hover:text-gold-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-5 flex-1">
                  {item.excerpt}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 hover:text-navy-900 mt-auto transition-colors"
                >
                  <span>Read Report Summary</span>
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Perspectives Briefs (no live ticker/intraday feed) */}
        <div className="mt-16">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-semibold text-navy-900">Featured Research Notes</h3>
              <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                Editorial commentary snapshots for illustrative preview (non-live data).
              </p>
            </div>
            <Button variant="secondary" size="sm" href="#contact" className="hidden sm:inline-flex">
              Request Reports
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {marketCommentary.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white border border-line rounded-2xl flex flex-col gap-3 hover:border-gold-300 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 bg-gold-50 border border-gold-200 text-gold-700 rounded-full text-[11px] font-semibold">
                    {item.type}
                  </span>
                  <span className="text-[11px] font-mono text-ink-muted">Editorial</span>
                </div>
                <p className="text-navy-900 font-semibold text-sm sm:text-base leading-snug">{item.title}</p>
                <p className="text-ink-muted text-xs sm:text-sm leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button variant="primary" size="lg" href="#contact">
            Explore Research Desk
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
