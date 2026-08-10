"use client";

import { useEffect, useMemo, useState } from "react";

import ThemeToggle from "@/components/ui/ThemeToggle";


type NavItem = { id: string; label: string };

const items: NavItem[] = [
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
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mt-3 flex items-center justify-between border rounded-2xl bg-gray-700 px-4 py-3 backdrop-blur">

            <div className="flex items-center gap-3">


            <div className="h-10 w-10 rounded-2xl" />
            <div>
              <div className="text-2xl font-black tracking-tight text-white">
                Aadil Stack
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 md:flex">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => onNav(it.id)}
                className={
                  "text-sm font-semibold transition " +
                  (active === it.id
                    ? "text-emerald-600"
                    : "text-white/60 hover:text-emerald-600")
                }
              >
                {it.label}
              </button>
            ))}
            <div className="ml-4">
              <ThemeToggle />
            </div>

          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((s) => !s)}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-bold text-white/80 md:hidden"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? "Close" : "="}
          </button>
        </div>

        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-white/10 bg-black/50 p-3 backdrop-blur md:hidden">
            <div className="flex flex-col gap-2">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => onNav(it.id)}
                  className={
                    "rounded-xl px-3 py-2 text-left text-sm font-bold transition " +
                    (active === it.id
                      ? "bg-white/10 text-white"
                      : "text-white/70 hover:bg-white/5 hover:text-white")
                  }
                >
                  {it.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

