"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ui/ThemeToggle";

type NavItem = { id: string; label: string };

const items: NavItem[] = [
  { id: "hero", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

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
      { root: null, threshold: [0.15, 0.3, 0.5] }
    );

    els.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("scroll", handleScroll);
      io.disconnect();
    };
  }, []);

  const onNav = (id: string) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <header className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-4 sm:py-5"}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className="
            flex items-center justify-between
            rounded-2xl
            border border-slate-200/90
           
            px-4 py-2.5 sm:px-5 sm:py-3
            shadow-sm
            backdrop-blur-xl
            transition-all duration-300
            hover:border-indigo-400/50
            hover:shadow-md
           
            dark:hover:border-cyan-500/40
          "
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNav("hero")}
            className="group flex items-center gap-3 cursor-pointer"
          >
            <div
              className="
                flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center
                rounded-xl
                bg-gradient-to-br
                from-indigo-600
                via-purple-600
                to-cyan-500
                text-sm sm:text-base
                font-black
                text-white
                shadow-md
                shadow-indigo-500/20
                transition-transform duration-300
                group-hover:scale-105
                group-hover:rotate-2
              "
            >
              A
            </div>

            <div className="text-left">
              <span className="text-base sm:text-lg font-black tracking-tight ">
                Aadil{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  .dev
                </span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 md:flex">
            {items.map((it) => (
              <button
                key={it.id}
                type="button"
                onClick={() => onNav(it.id)}
                className={`
                  relative rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer
                  ${active === it.id
                    ? "text-indigo-200 font-bold dark:bg-indigo-500/45 dark:text-cyan-100"
                    : "text-slate-800 hover:text-indigo-600 hover:bg-indigo-100/20 dark:text-slate-400 dark:hover:bg-indigo-500/10 dark:hover:text-cyan-400"
                  }
                `}
              >
                {it.label}
              </button>
            ))}

            {/* Theme Toggle */}
            <div className="ml-2 border-l border-slate-200 pl-3 dark:border-slate-800">
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((s) => !s)}
              className="
                flex h-9 w-9 items-center justify-center
                rounded-xl
                border border-slate-200
                bg-white
                text-slate-700
                transition-all duration-200
                hover:border-indigo-400
                hover:text-indigo-600
                dark:border-slate-800
                dark:bg-slate-900
                dark:text-slate-200
                dark:hover:border-cyan-400
                dark:hover:text-cyan-400
              "
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <span className="text-base font-bold">✕</span>
              ) : (
                <div className="space-y-1">
                  <span className="block h-0.5 w-4 bg-current" />
                  <span className="block h-0.5 w-4 bg-current" />
                  <span className="block h-0.5 w-4 bg-current" />
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div
            className="
              mt-2
              overflow-hidden
              rounded-2xl
              border border-slate-200
              bg-white/95
              p-3
              shadow-xl
              backdrop-blur-2xl
              dark:border-slate-800
              dark:bg-[#090d16]/95
              md:hidden
            "
          >
            <nav className="space-y-1">
              {items.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => onNav(it.id)}
                  className={`
                    flex w-full items-center justify-between
                    rounded-xl
                    px-4 py-2.5
                    text-left
                    text-sm font-semibold
                    transition-all duration-200
                    ${active === it.id
                      ? "bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 dark:bg-indigo-500/20 dark:text-cyan-300 dark:border-indigo-500/30"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50"
                    }
                  `}
                >
                  <span>{it.label}</span>
                  {active === it.id && (
                    <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400 shadow-xs" />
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

