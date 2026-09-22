"use client";

import { useState, useRef, useEffect } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  useSkills3DManager,
  Skill2DFallback,
  SkillItem,
} from "@/components/ui/SkillsSharedCanvas";

const SKILLS_LIST: SkillItem[] = [
  // Programming Languages
  {
    title: "JavaScript",
    icon: "logos:javascript",
    category: "Languages",
    level: 95,
    color: "from-amber-400 to-yellow-500",
    colorHex: "#facc15",
    accentColor: "#fbbf24",
  },
  {
    title: "TypeScript",
    icon: "logos:typescript-icon",
    category: "Languages",
    level: 90,
    color: "from-blue-500 to-indigo-600",
    colorHex: "#3b82f6",
    accentColor: "#60a5fa",
  },
  {
    title: "HTML5",
    icon: "logos:html-5",
    category: "Languages",
    level: 98,
    color: "from-orange-500 to-rose-500",
    colorHex: "#f97316",
    accentColor: "#fb923c",
  },
  {
    title: "CSS3",
    icon: "logos:css-3",
    category: "Languages",
    level: 96,
    color: "from-blue-500 to-cyan-500",
    colorHex: "#0ea5e9",
    accentColor: "#38bdf8",
  },

  // Frontend
  {
    title: "React.js",
    icon: "logos:react",
    category: "Frontend",
    level: 95,
    color: "from-cyan-500 to-blue-600",
    colorHex: "#06b6d4",
    accentColor: "#22d3ee",
  },
  {
    title: "Next.js",
    icon: "devicon:nextjs",
    category: "Frontend",
    level: 92,
    color: "from-indigo-600 to-purple-600",
    colorHex: "#6366f1",
    accentColor: "#818cf8",
  },
  {
    title: "Tailwind CSS",
    icon: "logos:tailwindcss-icon",
    category: "Frontend",
    level: 96,
    color: "from-teal-500 to-cyan-600",
    colorHex: "#0891b2",
    accentColor: "#06b6d4",
  },

  // Backend
  {
    title: "Node.js",
    icon: "logos:nodejs-icon",
    category: "Backend",
    level: 88,
    color: "from-emerald-500 to-green-600",
    colorHex: "#10b981",
    accentColor: "#34d399",
  },
  {
    title: "Express.js",
    icon: "simple-icons:express",
    category: "Backend",
    level: 86,
    color: "from-slate-600 to-slate-800",
    colorHex: "#64748b",
    accentColor: "#94a3b8",
  },

  // Databases & Tools
  {
    title: "MongoDB",
    icon: "logos:mongodb-icon",
    category: "Databases & Tools",
    level: 90,
    color: "from-emerald-600 to-teal-600",
    colorHex: "#059669",
    accentColor: "#10b981",
  },
  {
    title: "Git & GitHub",
    icon: "logos:github-icon",
    category: "Databases & Tools",
    level: 90,
    color: "from-purple-600 to-indigo-600",
    colorHex: "#8b5cf6",
    accentColor: "#a78bfa",
  },
];

const CATEGORIES = ["All", "Languages", "Frontend", "Backend", "Databases & Tools"] as const;

export default function Skills() {
  const [activeTab, setActiveTab] = useState<string>("All");
  const [mobileIndex, setMobileIndex] = useState<number>(0);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);

  const filteredSkills =
    activeTab === "All"
      ? SKILLS_LIST
      : SKILLS_LIST.filter((s) => s.category === activeTab);

  // Single Shared Canvas Manager (1 WebGL context for ALL cards = 0 context limit errors)
  const { containerRef, canvasRef, registerCard, webglSupported } =
    useSkills3DManager(SKILLS_LIST);

  // Reset mobile carousel on category tab change
  useEffect(() => {
    setMobileIndex(0);
    if (mobileCarouselRef.current) {
      mobileCarouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, [activeTab]);

  // Track active 1-by-1 card on mobile swipe
  const handleMobileScroll = () => {
    if (!mobileCarouselRef.current) return;
    const container = mobileCarouselRef.current;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.clientWidth * 0.85;
    const newIndex = Math.round(scrollLeft / (itemWidth > 0 ? itemWidth : 280));
    const clamped = Math.max(0, Math.min(newIndex, filteredSkills.length - 1));
    if (clamped !== mobileIndex) {
      setMobileIndex(clamped);
    }
  };

  const scrollToCard = (index: number) => {
    if (!mobileCarouselRef.current) return;
    const container = mobileCarouselRef.current;
    const cards = container.querySelectorAll<HTMLElement>("[data-mobile-card]");
    if (cards[index]) {
      cards[index].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
      setMobileIndex(index);
    }
  };

  const handlePrev = () => {
    if (mobileIndex > 0) {
      scrollToCard(mobileIndex - 1);
    }
  };

  const handleNext = () => {
    if (mobileIndex < filteredSkills.length - 1) {
      scrollToCard(mobileIndex + 1);
    }
  };

  return (
    <Section id="skills" className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-indigo-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-cyan-600">
            SKILLS
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            My{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Skills &amp; Technologies
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            I build modern, responsive, and scalable web applications using industry-leading full-stack technologies.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-xl px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs font-bold transition-all duration-200 cursor-pointer ${activeTab === tab
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-105 dark:bg-gradient-to-r dark:from-indigo-500 dark:to-cyan-500"
                  : "border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Main 3D Container Wrapper with Unified Single Canvas */}
        <div ref={containerRef} className="relative mt-8 sm:mt-12 w-full">
          {/* Unified Single WebGL Canvas (1 context for all cards = 0 context loss, 3D on all cards) */}
          {webglSupported && (
            <canvas
              ref={canvasRef}
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            />
          )}

          {/* ======================================================== */}
          {/* MOBILE VIEW: 1-BY-1 SMOOTH SCROLLING 3D SKILLS CAROUSEL */}
          {/* ======================================================== */}
          <div className="block sm:hidden">
            {/* Top Status & Navigation Controls */}
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>
                  {String(mobileIndex + 1).padStart(2, "0")} / {String(filteredSkills.length).padStart(2, "0")}
                </span>
                <span className="text-slate-400 dark:text-slate-600">•</span>
                <span className="text-indigo-600 dark:text-cyan-400 font-bold">
                  {filteredSkills[mobileIndex]?.category}
                </span>
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={mobileIndex === 0}
                  aria-label="Previous skill"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all shadow-xs cursor-pointer"
                >
                  <FaChevronLeft className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={mobileIndex === filteredSkills.length - 1}
                  aria-label="Next skill"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95 transition-all shadow-xs cursor-pointer"
                >
                  <FaChevronRight className="text-xs" />
                </button>
              </div>
            </div>

            {/* 1-by-1 Horizontal Snap Carousel */}
            <div
              ref={mobileCarouselRef}
              onScroll={handleMobileScroll}
              className="flex w-full snap-x snap-mandatory overflow-x-auto pb-4 pt-1 no-scrollbar gap-4 px-[7vw]"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {filteredSkills.map((skill, index) => {
                const isActive = index === mobileIndex;
                return (
                  <div
                    key={`mobile-${skill.title}`}
                    data-mobile-card={index}
                    className={`w-[86vw] max-w-[320px] shrink-0 snap-center rounded-3xl border p-5 shadow-lg backdrop-blur-xl transition-all duration-300 ${isActive
                        ? "border-indigo-500/60 bg-gradient-to-b from-white/95 to-slate-50/90 dark:from-slate-900/95 dark:to-[#030712]/95 shadow-indigo-500/10 scale-[1.02]"
                        : "border-slate-200/60 dark:border-slate-800/60 bg-white/60 dark:bg-slate-900/40 opacity-70 scale-95"
                      }`}
                  >
                    {/* 3D Ball Mount Target Placeholder */}
                    <div
                      ref={(el) => registerCard(skill.title, el)}
                      className="relative flex h-36 w-full items-center justify-center cursor-grab active:cursor-grabbing select-none"
                    >
                      {!webglSupported && <Skill2DFallback skill={skill} />}
                    </div>

                    {/* Skill Info */}
                    <div className="mt-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Icon icon={skill.icon} className="text-2xl" />
                        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                          {skill.title}
                        </h3>
                      </div>

                      <div className="mt-1 flex items-center justify-center gap-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>{skill.category}</span>
                      </div>

                      {/* Drag / Swipe Badge Hint */}
                      <div className="mt-3 flex items-center justify-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-50/80 dark:bg-indigo-950/40 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-cyan-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
                          Swipe or drag 3D ball
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Pagination Dots */}
            <div className="mt-3 flex items-center justify-center gap-1.5">
              {filteredSkills.map((skill, idx) => (
                <button
                  key={`dot-${skill.title}`}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Go to ${skill.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${idx === mobileIndex
                      ? "w-6 bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 shadow-xs"
                      : "w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600"
                    }`}
                />
              ))}
            </div>
          </div>

          {/* ======================================================== */}
          {/* TABLET & DESKTOP VIEW: CLEAN RESPONSIVE MULTI-COLUMN GRID */}
          {/* ======================================================== */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
            {filteredSkills.map((skill, index) => (
              <motion.div
                key={`desktop-${skill.title}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg dark:border-slate-800/80 dark:hover:border-cyan-400/50"
              >
                {/* 3D Ball Mount Target Placeholder */}
                <div
                  ref={(el) => registerCard(skill.title, el)}
                  className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 items-center justify-center cursor-grab active:cursor-grabbing select-none"
                >
                  {!webglSupported && <Skill2DFallback skill={skill} />}
                </div>

                {/* Skill Info */}
                <div className="mt-3 w-full text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Icon icon={skill.icon} className="text-xl sm:text-2xl" />
                    <h3 className="text-sm sm:text-base font-bold ">{skill.title}</h3>
                  </div>

                  <div className="mt-1 flex items-center justify-center gap-1.5 font-mono text-xs font-semibold">
                    <span>{skill.category}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
