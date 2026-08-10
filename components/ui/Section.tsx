import type { ReactNode } from "react";

export default function Section({
  children,
  id,
  title,
  subtitle,
  className = "",
  ariaLabel,
}: {
  children: ReactNode;
  id?: string;
  title?: string;
  subtitle?: string;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`scroll-mt-24 py-16 sm:py-20 ${className}`}
    >

      {(title || subtitle) && (
        <div className="mb-8">
          {subtitle && (
            <p className="text-sm font-semibold tracking-wide text-(foreground)/60">
              {subtitle}
            </p>
          )}
          {title && (
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-(foreground) sm:text-3xl">
              {title}
            </h2>
          )}
        </div>
      )}

      {children}
    </section>
  );
}

