"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { FaHome, FaCode, FaFolderOpen, FaEnvelope } from "react-icons/fa";
import ThemeToggle from "@/components/ui/ThemeToggle";

type NavItem = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const items: NavItem[] = [
  { id: "hero", label: "Home", icon: FaHome },
  { id: "skills", label: "Skills", icon: FaCode },
  { id: "projects", label: "Projects", icon: FaFolderOpen },
  { id: "contact", label: "Contact", icon: FaEnvelope },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("hero");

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
      { root: null, threshold: [0.15, 0.3, 0.5] }
    );

    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
    };
  }, []);

  const onNav = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topOffset, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Fixed Left Top Brand / Logo Button (Optimized for Light & Dark Mode) */}
      <div className="fixed left-3 top-3 sm:left-6 sm:top-4 z-50">
        <button
          type="button"
          onClick={() => onNav("hero")}
          className="
            group flex items-center gap-2 sm:gap-2.5
            rounded-full
            border border-slate-200/90 dark:border-slate-800/90
            p-1.5 pr-3 sm:px-3 sm:py-1.5
            shadow-md shadow-slate-200/50 dark:shadow-none
            backdrop-blur-2xl
            transition-all duration-300
            hover:border-indigo-400 hover:shadow-lg hover:scale-[1.02]
            dark:hover:border-cyan-500
            cursor-pointer
          "
          aria-label="Aadil.dev - Back to Top"
        >
          {/* Logo Frame: Uses light-optimized logo in light mode and dark logo in dark mode */}
          <div
            className="
              relative
              h-7 w-7 sm:h-8 sm:w-8
              shrink-0
              overflow-hidden
              rounded-full
              border border-indigo-200/80 dark:border-cyan-500/40
              shadow-xs
              transition-transform duration-300
              group-hover:scale-105
              group-hover:rotate-3
            "
          >
            <Image
              src="/logo.jpg"
              alt="Aadil Dev Logo"
              fill
              sizes="32px"
              className="object-cover dark:hidden"
              priority
            />
            <Image
              src="/dark-logo.jpg"
              alt="Aadil Dev Logo"
              fill
              sizes="32px"
              className="object-cover hidden dark:block"
              priority
            />
          </div>

          <span className="hidden sm:inline text-xs sm:text-sm font-black tracking-tight pr-0.5">
            Aadil{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400">
              .dev
            </span>
          </span>
        </button>
      </div>

      {/* Fixed Centered Rounded Dock with Icons (Optimized for Light & Dark Mode) */}
      <header className="fixed left-1/2 top-3 sm:top-4 -translate-x-1/2 z-50">
        <nav
          className="
            flex items-center gap-1 sm:gap-1.5
            rounded-full
            border border-slate-200/90 dark:border-slate-800/90
      
            p-1.5 sm:p-2
            shadow-lg shadow-slate-300/40 dark:shadow-none
            backdrop-blur-2xl
            transition-all duration-300
            hover:border-indigo-400/50
            dark:hover:border-cyan-500/40
          "
        >
          {items.map((it) => {
            const IconComp = it.icon;
            const isActive = active === it.id;
            return (
              <button
                key={it.id}
                type="button"
                onClick={() => onNav(it.id)}
                title={it.label}
                aria-label={it.label}
                className={`
                  group relative flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 items-center justify-center
                  rounded-full
                  transition-all duration-300 cursor-pointer
                  ${isActive
                    ? "bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white shadow-md shadow-indigo-500/30 scale-105"
                    : "hover:bg-gradient-to-tr from-indigo-600 to-cyan-500 shadow-md shadow-indigo-500/30 scale-105"
                  }
                `}
              >
                <IconComp className="text-sm sm:text-base transition-transform duration-200 group-hover:scale-110" />

                {/* Floating Tooltip */}
                <span className="pointer-events-none absolute -bottom-8 rounded-lg  px-2 py-0.5 text-[10px] font-semibold opacity-0 shadow-md backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100 whitespace-nowrap">
                  {it.label}
                </span>
              </button>
            );
          })}

          <div className="mx-0.5 sm:mx-1 h-5 w-px bg-slate-200 dark:bg-slate-800" />

          {/* Theme Toggle Button */}
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </nav>
      </header>
    </>
  );
}

