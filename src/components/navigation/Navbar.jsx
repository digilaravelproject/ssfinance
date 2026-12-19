import { useState, useEffect, useRef } from "react";
import { cn } from "../../utils/cn";
import Button from "../ui/Button";
import { services, serviceCategories } from "../../data/services";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services", hasMega: true },
  { label: "Research", href: "#research" },
  { label: "Platforms", href: "#digital" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMobileCat, setActiveMobileCat] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ease-out",
        scrolled || mobileMenuOpen
          ? "bg-white/95 backdrop-blur-md border-b border-line shadow-elevation-1 h-16"
          : "bg-white/70 backdrop-blur-sm border-b border-transparent h-20"
      )}
    >
      <div className="container h-full flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 flex-shrink-0 group"
          aria-label="SSJ Finance Home"
        >
          <span className="w-9 h-9 rounded-xl bg-navy-900 flex items-center justify-center shadow-sm group-hover:bg-navy-800 transition-colors">
            <svg className="w-5 h-5 text-gold-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M7 21L13 15L19 21L25 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M20 13H25V18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-navy-900 whitespace-nowrap">
              SSJ Finance
            </span>
            <span className="text-[10px] font-medium tracking-[0.12em] uppercase text-gold-700 whitespace-nowrap hidden sm:block">
              Since 1996
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((item) =>
            item.hasMega ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((prev) => !prev)}
                  className={cn(
                    "px-3.5 py-2 text-sm font-medium rounded-lg whitespace-nowrap inline-flex items-center gap-1 transition-colors",
                    megaOpen
                      ? "text-gold-700 bg-gold-50"
                      : "text-ink-2 hover:text-navy-900 hover:bg-mist"
                  )}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                >
                  {item.label}
                  <svg
                    className={cn("w-3.5 h-3.5 transition-transform duration-200", megaOpen && "rotate-180")}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {megaOpen && (
                  <div className="fixed left-1/2 -translate-x-1/2 top-[4.25rem] w-[min(92vw,58rem)] pt-2 z-50">
                    <div
                      className="bg-white border border-line rounded-2xl shadow-elevation-3 p-6 grid grid-cols-3 gap-6"
                      role="menu"
                    >
                      {serviceCategories.map((cat) => {
                        const catServices = cat.services
                          .map((id) => services.find((s) => s.id === id))
                          .filter(Boolean);
                        return (
                          <div key={cat.id}>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-700 mb-2.5">
                              {cat.label}
                            </p>
                            <div className="space-y-1">
                              {catServices.map((service) => (
                                <a
                                  key={service.id}
                                  href="#services"
                                  onClick={() => setMegaOpen(false)}
                                  className="block p-2 rounded-lg hover:bg-gold-50 transition-colors group"
                                  role="menuitem"
                                >
                                  <div className="text-sm font-semibold text-navy-900 group-hover:text-gold-700 transition-colors">
                                    {service.title}
                                  </div>
                                  <div className="text-xs text-ink-muted line-clamp-1 mt-0.5">
                                    {service.shortDesc}
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                      <div className="bg-stone rounded-xl p-4 flex flex-col justify-between border border-line">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-gold-700">
                            Need Guidance?
                          </p>
                          <p className="text-sm font-semibold text-navy-900 mt-1">
                            Talk to our advisory desk
                          </p>
                          <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                            Multi-asset guidance backed by 28+ years of market experience.
                          </p>
                        </div>
                        <a
                          href="#contact"
                          onClick={() => setMegaOpen(false)}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700"
                        >
                          Connect With Us
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="px-3.5 py-2 text-sm font-medium text-ink-2 hover:text-navy-900 hover:bg-mist rounded-lg whitespace-nowrap transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            href="https://backoffice.ssjfinance.com"
            className="hidden sm:inline-flex text-navy-900 hover:bg-mist"
          >
            Login
          </Button>
          <Button
            variant="primary"
            size="sm"
            href="https://live.meon.co.in/ssjfinance/individual"
            className="hidden sm:inline-flex"
          >
            Open Account
          </Button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-navy-900 hover:bg-mist transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          data-lenis-prevent
          className="lg:hidden bg-white border-t border-line shadow-elevation-3 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="container py-5 space-y-5">
            <div className="flex flex-col gap-2.5 pb-4 border-b border-line sm:hidden">
              <Button
                variant="primary"
                fullWidth
                href="https://live.meon.co.in/ssjfinance/individual"
                onClick={() => setMobileMenuOpen(false)}
              >
                Open Trading Account
              </Button>
              <Button
                variant="secondary"
                fullWidth
                href="https://backoffice.ssjfinance.com"
                onClick={() => setMobileMenuOpen(false)}
              >
                Back Office Login
              </Button>
            </div>

            <nav className="space-y-1" aria-label="Mobile navigation">
              {navLinks.map((item) =>
                item.hasMega ? (
                  <div key={item.label} className="border-b border-line/70 pb-1">
                    <button
                      type="button"
                      className="w-full px-3 py-2.5 text-left text-base font-medium text-navy-900 hover:bg-mist rounded-lg flex items-center justify-between"
                      onClick={() => setActiveMobileCat(activeMobileCat ? null : "open")}
                    >
                      {item.label}
                      <svg
                        className={cn("w-4 h-4 text-ink-muted transition-transform", activeMobileCat && "rotate-180")}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {activeMobileCat && (
                      <div className="pl-4 pr-2 py-2 space-y-2">
                        {serviceCategories.map((cat) => (
                          <div key={cat.id}>
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-700 mb-1">
                              {cat.label}
                            </p>
                            {cat.services.map((id) => {
                              const s = services.find((item) => item.id === id);
                              return s ? (
                                <a
                                  key={s.id}
                                  href="#services"
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block py-1 text-sm text-ink-muted hover:text-navy-900"
                                >
                                  {s.title}
                                </a>
                              ) : null;
                            })}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2.5 text-base font-medium text-navy-900 hover:bg-mist rounded-lg"
                  >
                    {item.label}
                  </a>
                )
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
