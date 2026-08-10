import type { ButtonHTMLAttributes, ReactNode } from "react";

export default function Button({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      className={
        "group inline-flex items-center justify-center gap-2 rounded-xl border border-[color:rgba(255,255,255,0.15)] bg-[color:rgba(255,255,255,0.06)] px-4 py-2 text-sm font-semibold text-[color:var(--foreground)] shadow-sm backdrop-blur transition hover:bg-[color:rgba(255,255,255,0.10)] hover:text-[color:var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[color:rgba(255,255,255,0.25)] " +
        className
      }

      {...props}
    >
      {children}
    </button>
  );
}

