import type { ReactNode } from "react";

export default function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border border-rgba(255,255,255,0.15)] bg-rgba(255,255,255,0.06)] px-3 py-1 text-xs font-semibold text-(foreground)/80 backdrop-blur " +
        (className ?? "")
      }

    >
      {children}
    </span>
  );
}

