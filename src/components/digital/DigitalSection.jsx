import { useState } from "react";
import { cn } from "../../utils/cn";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import Button from "../ui/Button";

const platformFeatures = {
  investor: [
    { icon: "Zap", title: "Online Account Opening", desc: "Paperless e-KYC onboarding with integrated Demat & Trading" },
    { icon: "Lightbulb", title: "Research & Reports", desc: "Equity, commodity, mutual fund & IPO insights at your fingertips" },
    { icon: "FileText", title: "IPO Online (UPI ASBA)", desc: "Apply seamlessly for mainboard & SME IPOs with allotment tracking" },
    { icon: "PieChart", title: "Mutual Funds Portal", desc: "Goal-based SIP planning across 40+ AMCs via Wealth Portal" },
    { icon: "Database", title: "Back Office Access", desc: "Digital contract notes, ledgers, holdings & annual return statements" },
    { icon: "Shield", title: "CDSL Depository Link", desc: "View BO ID holdings, pledge requests & demat services online" },
  ],
  trader: [
    { icon: "BarChart3", title: "TradingView Charts", desc: "Advanced multi-timeframe charting & technical indicators" },
    { icon: "Zap", title: "Fast Order Execution", desc: "Streamlined multi-segment order entry across NSE, BSE & MCX" },
    { icon: "Target", title: "Derivatives & F&O Desk", desc: "Index & stock futures/options access with margin visibility" },
    { icon: "Repeat", title: "Commodities & Currency", desc: "Seamless access to bullion, energy, agri & currency pairs" },
    { icon: "Clock", title: "After Market Orders", desc: "Place orders conveniently outside market hours for next session" },
    { icon: "Search", title: "ISO-Certified Tech Partner", desc: "Powered by C-MOTS InfoTech (ISO 9001:2015 & ISO/IEC 27001:2022)" },
  ],
};

function FeatureIcon({ name, className }) {
  const icons = {
    Zap: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    Lightbulb: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.734-.988-2.386l-.548-.547z" /></svg>,
    FileText: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>,
    PieChart: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>,
    Database: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" /></svg>,
    Shield: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
    BarChart3: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
    Target: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" strokeWidth="1.7" /></svg>,
    Repeat: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M4 4v5h5M20 20v-5h-5M5.64 18.36A9 9 0 0019.07 15M18.36 5.64A9 9 0 004.93 9" /></svg>,
    Clock: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    Search: <svg className={cn("w-5 h-5", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
  };
  return icons[name] || icons.Zap;
}

export default function DigitalSection() {
  const [activeTab, setActiveTab] = useState("investor");
  const features = platformFeatures[activeTab];

  return (
    <section className="section section--paper border-t border-line" id="digital">
      <div className="container">
        <SectionHeader
          eyebrow="Digital Platforms"
          title="Trade & Invest on Your Terms"
          highlight="Seamless"
          subtitle="Unified digital access across trading, depository, mutual funds, IPOs, and back-office statements — built for long-term investors and active market participants alike."
          align="center"
        />

        {/* Mode Toggle */}
        <div className="flex justify-center gap-3 mt-10 mb-12">
          {["investor", "trader"].map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all border",
                  active
                    ? "bg-navy-900 text-white border-navy-900 shadow-elevation-2"
                    : "bg-stone text-ink-2 border-line hover:border-gold-400 hover:bg-gold-50"
                )}
                aria-pressed={active}
              >
                {tab === "investor" ? "Investor View" : "Trader View"}
              </button>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Architectural Device Mockup (Clean Light UI, zero scrollbar overlap) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-[300px]">
              {/* Subtle soft backdrop halo */}
              <div
                className="absolute -inset-6 rounded-[48px] pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 45%, rgba(212,178,89,0.22) 0%, transparent 70%)",
                }}
              />
              <div className="relative bg-navy-900 rounded-[40px] p-2.5 shadow-[0_30px_60px_-20px_rgba(15,23,42,0.3)] border border-slate-700/60">
                <div className="bg-white rounded-[31px] overflow-hidden">
                  {/* Notch & Status bar */}
                  <div className="pt-3 pb-2 px-5 flex items-center justify-between text-[11px] font-semibold text-navy-900 bg-stone/70 border-b border-line">
                    <span>9:41</span>
                    <span className="w-16 h-1.5 bg-navy-900/15 rounded-full" />
                    <span className="text-gold-700">SSJ</span>
                  </div>

                  {/* Dynamic Screen Content */}
                  <div className="p-4 space-y-3.5">
                    <div className="rounded-2xl p-4 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-gold-300 font-semibold">
                        {activeTab === "investor" ? "Wealth & DP Access" : "Multi-Segment Access"}
                      </p>
                      <p className="text-lg font-bold mt-1">
                        {activeTab === "investor" ? "SSJ Client Suite" : "SSJ E-Trade Portal"}
                      </p>
                      <p className="text-[11px] text-silver-300 mt-1">
                        {activeTab === "investor"
                          ? "Demat • Mutual Funds • IPO • Statements"
                          : "NSE • BSE • MCX • NCDEX • Currency"}
                      </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-2">
                      {(activeTab === "investor"
                        ? ["IPO", "SIP", "DP", "Reports"]
                        : ["Equity", "F&O", "MCX", "FX"]
                      ).map((label) => (
                        <div
                          key={label}
                          className="py-2 rounded-xl bg-stone border border-line text-center text-[11px] font-semibold text-navy-900"
                        >
                          {label}
                        </div>
                      ))}
                    </div>

                    {/* Capability Rows (No invented stock prices / tickers) */}
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted px-0.5">
                        {activeTab === "investor" ? "Core Facilities" : "Trading Modules"}
                      </p>
                      {(activeTab === "investor"
                        ? [
                            { title: "Paperless e-KYC", sub: "Quick account onboarding" },
                            { title: "UPI ASBA IPOs", sub: "Mainboard & SME applications" },
                            { title: "Digital Back Office", sub: "Ledgers & contract notes" },
                            { title: "CDSL DP Services", sub: "Tariff plans S0001–S0005" },
                          ]
                        : [
                            { title: "TradingView Charts", sub: "Integrated charting suite" },
                            { title: "Strategy Workspace", sub: "F&O & hedging tools" },
                            { title: "Commodity Desk", sub: "Bullion, metals, energy & agri" },
                            { title: "After Market Orders", sub: "Queue for next session" },
                          ]
                      ).map((row) => (
                        <div
                          key={row.title}
                          className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-stone/70 border border-line/70"
                        >
                          <div>
                            <p className="text-xs font-semibold text-navy-900 leading-tight">{row.title}</p>
                            <p className="text-[10px] text-ink-muted mt-0.5">{row.sub}</p>
                          </div>
                          <span className="w-6 h-6 rounded-full bg-gold-100 text-gold-700 flex items-center justify-center flex-shrink-0">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M9 5l7 7-7 7" />
                            </svg>
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1">
                      <a
                        href="https://backoffice.ssjfinance.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center py-2.5 rounded-xl bg-gold-500 text-navy-950 text-xs font-bold hover:bg-gold-400 transition-colors"
                      >
                        Launch Client Portal
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean non-overlapping partner pills below device */}
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <span className="px-3 py-1.5 rounded-full bg-stone border border-line text-xs font-medium text-ink-2">
                Tech Partner: <strong className="text-navy-900">C-MOTS InfoTech</strong>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-stone border border-line text-xs font-medium text-ink-2">
                Charts: <strong className="text-navy-900">TradingView</strong>
              </span>
            </div>
          </div>

          {/* Right: Feature Cards Grid */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="p-5 sm:p-6 bg-stone/50 border-line hover:bg-white hover:border-gold-300 transition-all"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-100 border border-gold-200/60 flex items-center justify-center mb-4">
                  <FeatureIcon name={feature.icon} className="text-gold-700" />
                </div>
                <h4 className="text-base font-semibold text-navy-900 mb-1.5">{feature.title}</h4>
                <p className="text-sm text-ink-muted leading-relaxed">{feature.desc}</p>
              </Card>
            ))}

            <div className="sm:col-span-2 mt-2 flex flex-wrap items-center gap-3">
              <Button variant="primary" size="md" href="https://live.meon.co.in/ssjfinance/individual">
                Open Account Online
              </Button>
              <Button variant="secondary" size="md" href="https://backoffice.ssjfinance.com">
                Back Office Login
              </Button>
              <Button variant="ghost" size="md" href="https://bo1.ssjfinance.com/ipo-online/ssj.html">
                IPO Online Portal →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
