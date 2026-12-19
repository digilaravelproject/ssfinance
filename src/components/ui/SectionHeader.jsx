import { cn } from "../../utils/cn";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  highlight,
  align = "left",
  className,
  children,
}) {
  const alignments = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <header
      className={cn(
        "section-header flex flex-col",
        alignments[align],
        className
      )}
    >
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="inline-block w-6 h-px bg-gold-500" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="section-title mt-1">
          {highlight && <span className="highlight">{highlight} </span>}
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="section-subtitle">{subtitle}</p>
      )}
      {children}
    </header>
  );
}
