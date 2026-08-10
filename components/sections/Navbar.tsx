"use client";

import { useEffect, useMemo, useState } from "react";

import ThemeToggle from "@/components/ui/ThemeToggle";


type NavItem = { id: string; label: string };

const items: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  // { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },

];

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

export default function Navbar() {
  const reducedMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("skills");

  useEffect(() => {
    const ids = items.map((x) => x.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { root: null, threshold: [0.15, 0.25, 0.4] }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onNav = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const year = useMemo(() => new Date().getFullYear(), []);

  return (
<header className="fixed left-0 right-0 top-0 z-50">
  <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
    <div
      className="
        flex items-center justify-between
        rounded-2xl
        border border-white/15
        `bg-white/[0.06]`
        px-4 py-3

        shadow-[0_8px_32px_rgba(0,0,0,0.25)]

        backdrop-blur-2xl
        backdrop-saturate-150

        transition-all duration-300

        hover:border-cyan-400/30
        `hover:bg-white/[0.10]`
        hover:shadow-[0_8px_40px_rgba(34,211,238,0.12)]
      "
    >
      {/* Logo */}
      <button
        type="button"
        onClick={() => onNav("hero")}
        className="group flex items-center gap-3"
      >
        {/* Logo Icon */}
        <div
          className="
            flex h-9 w-9 items-center justify-center
            rounded-xl
            bg-linear-to-br
            from-emerald-400
            via-cyan-500
            to-blue-600
            text-sm
            font-black
            text-white
            shadow-lg
            shadow-cyan-500/20
            transition-all duration-300
            group-hover:scale-110
            group-hover:rotate-3
          "
        >
          A
        </div>

        {/* Brand */}
        <div className="text-left">
          <div
            className="
              text-lg font-black tracking-tight
             
              sm:text-xl
            "
          >
            Aadil{" "}
            <span
              className="
                bg-linear-to-r
                from-emerald-400
                via-cyan-500
                to-blue-600
                bg-clip-text
                text-transparent
              "
            >
              .dev
            </span>
          </div>

         
        </div>
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden items-center gap-2 md:flex">
        {items.map((it) => (
          <button
            key={it.id}
            type="button"
            onClick={() => onNav(it.id)}
            className={`
              group relative rounded-xl
              px-4 py-2
              text-sm font-semibold
              transition-all duration-300
              ${
                active === it.id
                  ? "text-emerald-500 dark:text-emerald-400"
                  : " hover:text-emerald-500 dark:hover:text-emerald-400"
              }
            `}
          >
            {it.label}

            {/* Active underline */}
            <span
              className={`
                absolute bottom-0 left-1/2 h-0.5
                -translate-x-1/2
                rounded-full
                bg-linear-to-r
                from-emerald-400
                to-cyan-500
                transition-all duration-300
                ${
                  active === it.id
                    ? "w-6 opacity-100"
                    : "w-0 opacity-0 group-hover:w-6 group-hover:opacity-100"
                }
              `}
            />
          </button>
        ))}

        {/* Theme */}
        <div className="ml-3 border-l border-slate-800 pl-4 dark:border-white/10">
          <ThemeToggle />
        </div>
      </nav>

      {/* Mobile Controls */}
      <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />

        <button
          type="button"
          onClick={() => setMobileOpen((s) => !s)}
          className="
            flex h-10 w-10 items-center justify-center
            rounded-xl
            border border-slate-200
           
            transition-all duration-300
            hover:border-emerald-400
            hover:text-emerald-500
            dark:border-white/10
           
            dark:hover:border-emerald-400
            dark:hover:text-emerald-400
          "
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? (
            <span className="text-xl">×</span>
          ) : (
            <div className="space-y-1">
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
              <span className="block h-0.5 w-5 bg-current" />
            </div>
          )}
        </button>
      </div>
    </div>

    {/* Mobile Navigation */}
    {mobileOpen && (
      <div
        className="
          mt-2
          overflow-hidden
          rounded-2xl
          border border-slate-200
          bg-white/95
          p-2
          shadow-xl
          backdrop-blur-xl
          dark:border-white/10
          dark:bg-slate-950/95
          md:hidden
        "
      >
        <nav className="space-y-1">
          {items.map((it) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                onNav(it.id);
                setMobileOpen(false);
              }}
              className={`
                flex w-full items-center justify-between
                rounded-xl
                px-4 py-3
                text-left
                text-sm font-semibold
                transition-all duration-300
                ${
                  active === it.id
                    ? "bg-linear-to-r from-emerald-500/10 to-cyan-500/10 text-emerald-500 dark:text-emerald-400"
                    : " hover:text-emerald-500 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-emerald-400"
                }
              `}
            >
              <span>{it.label}</span>

              {active === it.id && (
                <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
              )}
            </button>
          ))}
        </nav>
      </div>
    )}
  </div>
</header>
  );
}

