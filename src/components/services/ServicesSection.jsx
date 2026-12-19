import { useState } from "react";
import { cn } from "../../utils/cn";
import SectionHeader from "../ui/SectionHeader";
import { services, serviceCategories } from "../../data/services";
import Card from "../ui/Card";
import Button from "../ui/Button";

const serviceIcons = {
  equity: "TrendingUp",
  derivatives: "BarChart3",
  commodities: "Coins",
  currency: "DollarSign",
  "mutual-funds": "PieChart",
  ipo: "FileText",
  depository: "Database",
  arbitrage: "ArrowRightLeft",
  nri: "Globe",
  research: "BookOpen",
  "portfolio-management": "Briefcase",
  insurance: "Shield",
  loans: "CreditCard",
};

function ServiceIcon({ name, className }) {
  const icons = {
    TrendingUp: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    BarChart3: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    Coins: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    DollarSign: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    PieChart: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
      </svg>
    ),
    FileText: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    Database: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
    ArrowRightLeft: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    Globe: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    BookOpen: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    Briefcase: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    Shield: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    CreditCard: (
      <svg className={cn("w-6 h-6", className)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  };

  return icons[name] || icons.TrendingUp;
}

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0].id);

  const currentCategory = serviceCategories.find((c) => c.id === activeCategory) || serviceCategories[0];
  const activeServices = services.filter((s) => currentCategory.services.includes(s.id));

  return (
    <section className="section section--stone border-t border-line" id="services">
      <div className="container">
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive Financial Solutions"
          highlight="Multi-Asset"
          subtitle="From active broking and derivatives to long-term investing, depository services, and specialized advisory — designed for individuals, HNIs, and institutions."
          align="center"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-10 mb-10">
          {serviceCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap inline-flex items-center gap-2 transition-all duration-200 border",
                  isActive
                    ? "bg-navy-900 text-white border-navy-900 shadow-elevation-2"
                    : "bg-white text-ink-2 border-line hover:border-gold-400 hover:bg-gold-50 hover:text-navy-900"
                )}
                aria-pressed={isActive}
              >
                <span>{cat.label}</span>
                <span
                  className={cn(
                    "px-2 py-0.5 text-[11px] font-mono tabular-nums rounded-full",
                    isActive ? "bg-gold-500 text-navy-950" : "bg-mist text-ink-muted"
                  )}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Service Panels Grid */}
        <div
          className={cn(
            "grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300",
            activeServices.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2 max-w-5xl mx-auto"
          )}
        >
          {activeServices.map((service) => (
            <Card
              key={service.id}
              className="group p-6 sm:p-7 h-full flex flex-col bg-white border-line hover:border-gold-300 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold-100 border border-gold-200/70 flex items-center justify-center group-hover:bg-navy-900 transition-colors duration-300">
                  <ServiceIcon
                    name={serviceIcons[service.id] || "TrendingUp"}
                    className="text-gold-700 group-hover:text-gold-300 transition-colors duration-300"
                  />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted bg-stone px-2.5 py-1 rounded-full border border-line">
                  {service.category}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-semibold text-navy-900 mb-2 group-hover:text-gold-700 transition-colors">
                  {service.title}
                </h3>
                <p className="text-ink-muted text-sm sm:text-[15px] leading-relaxed mb-5">
                  {service.shortDesc}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 4).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-2">
                      <svg className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-line">
                <Button
                  variant="pill"
                  fullWidth
                  size="sm"
                  href={service.ctaLink?.startsWith("http") ? service.ctaLink : "#contact"}
                >
                  {service.cta}
                  <svg className="arrow w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Button variant="secondary" size="lg" href="#contact">
            Request Advisory Consultation
            <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}
