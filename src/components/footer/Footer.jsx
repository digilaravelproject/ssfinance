import { useState, useEffect } from "react";
import { cn } from "../../utils/cn";
import { footerData, bottomLinks } from "../../data/footer";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = (e) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile;
}

function FooterColumn({ column, isMobile, expanded, onToggle }) {
  const showContent = !isMobile || expanded;

  const hrefFor = (item) => {
    if (item.type === "phone") return `tel:${item.value.split("/")[0].trim()}`;
    if (item.type === "email") return `mailto:${item.value}`;
    return item.href || "#contact";
  };

  return (
    <div className="border-b border-line lg:border-0 pb-4 lg:pb-0">
      {isMobile ? (
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center justify-between py-2 text-left font-semibold text-navy-900 text-sm"
          aria-expanded={expanded}
        >
          <span>{column.title}</span>
          <svg
            className={cn("w-4 h-4 text-ink-muted transition-transform", expanded && "rotate-180")}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      ) : (
        <h4 className="font-semibold text-navy-900 text-sm mb-4">{column.title}</h4>
      )}

      {showContent && column.items && (
        <div className="space-y-2.5 mt-2 lg:mt-0">
          {column.items.map((item, i) => (
            <div key={i} className="text-xs leading-relaxed">
              {item.label && <p className="font-semibold text-ink-2">{item.label}</p>}
              {item.type === "address" || item.type === "fax" || item.type === "sms" ? (
                <p className="text-ink-muted">{item.value}</p>
              ) : (
                <a href={hrefFor(item)} className="text-ink-muted hover:text-gold-700 transition-colors break-words">
                  {item.value}
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {showContent && column.links && (
        <ul className="space-y-2 mt-2 lg:mt-0">
          {column.links.map((link, i) => (
            <li key={i}>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-xs sm:text-[13px] text-ink-muted hover:text-navy-900 transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Footer() {
  const isMobile = useIsMobile();
  const [expandedColumns, setExpandedColumns] = useState({});

  const toggleColumn = (id) => {
    setExpandedColumns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <footer id="footer" className="bg-mist border-t border-line text-ink pt-16 pb-10">
      <div className="container">
        {/* Brand Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 mb-10 border-b border-line">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-gold-400" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path d="M7 21L13 15L19 21L25 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M20 13H25V18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="font-display font-bold text-lg text-navy-900 leading-tight">
                SSJ Finance &amp; Securities Pvt. Ltd.
              </p>
              <p className="text-xs text-ink-muted">In your interest, always. • Est. 1996</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2.5">
            {footerData.social.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.platform}
                className="w-9 h-9 rounded-lg bg-white border border-line flex items-center justify-center text-ink-muted hover:text-navy-900 hover:border-gold-400 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  {social.icon === "Linkedin" && (
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.125 2.062 2.062 0 010 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  )}
                  {social.icon === "Twitter" && (
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  )}
                  {social.icon === "Youtube" && (
                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  )}
                  {social.icon === "Facebook" && (
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.667 4.533-4.667 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  )}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* 5-Column Directory (Expanded on desktop, Accordions on mobile) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1fr_1.45fr] gap-4 lg:gap-8 mb-12">
          {footerData.columns.map((column) => (
            <FooterColumn
              key={column.id}
              column={column}
              isMobile={isMobile}
              expanded={Boolean(expandedColumns[column.id])}
              onToggle={() => toggleColumn(column.id)}
            />
          ))}
        </div>

        {/* Regulatory & Exchange Links */}
        <div className="bg-white border border-line rounded-2xl p-6 mb-10 grid md:grid-cols-3 gap-6">
          {footerData.regulatory.map((cat) => (
            <div key={cat.category}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-700 mb-3">
                {cat.category}
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                {cat.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external || link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.external || link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-xs text-ink-muted hover:text-navy-900 underline-offset-2 hover:underline transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Compliance & Copyright */}
        <div className="border-t border-line pt-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4 text-xs text-ink-muted leading-relaxed">
            <p className="font-mono">{footerData.compliance}</p>
            <p className="md:text-right">{footerData.disclosure}</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 text-xs text-ink-muted">
            <p>{footerData.copyright}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {bottomLinks.map((link) => (
                <a key={link.label} href={link.href} className="hover:text-navy-900 transition-colors">
                  {link.label}
                </a>
              ))}
              <span className="hidden sm:inline text-silver-400">•</span>
              <span>
                Tech:{" "}
                <a
                  href={footerData.technologyPartner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-700 font-medium hover:underline"
                >
                  {footerData.technologyPartner.name}
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
