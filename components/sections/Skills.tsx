"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

// Dynamically import 3D Icosahedron Ball component with SSR disabled
const SkillIcosahedron = dynamic(() => import("@/components/ui/SkillIcosahedron"), {
  ssr: false,
  loading: () => (
    <div className="flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-600 dark:border-cyan-400 border-t-transparent" />
    </div>
  ),
});

interface Skill {
  title: string;
  icon: string;
  category: "Languages" | "Frontend" | "Backend" | "Databases & Tools";
  level: number;
  color: string;
  colorHex: string;
  accentColor: string;
}

const SKILLS_LIST: Skill[] = [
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

  const filteredSkills =
    activeTab === "All"
      ? SKILLS_LIST
      : SKILLS_LIST.filter((s) => s.category === activeTab);

  return (
    <Section id="skills" className="relative py-16 sm:py-20 lg:py-24">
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
                : "border border-slate-200 dark:border-slate-800 "
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 3D Icosahedron Balls Clean Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              className="group relative flex flex-col items-center rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400 hover:shadow-lg dark:border-slate-800/80 dark:hover:border-cyan-400/50"
            >
              {/* 3D Three.js Icosahedron Ball */}
              <div className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 items-center justify-center">
                <SkillIcosahedron
                  title={skill.title}
                  iconName={skill.icon}
                  colorHex={skill.colorHex}
                  accentColor={skill.accentColor}
                />
              </div>

              {/* Skill Info */}
              <div className="mt-3 w-full text-center">
                <div className="flex items-center justify-center gap-2">
                  <Icon icon={skill.icon} className="text-xl sm:text-2xl" />
                  <h3 className="text-sm sm:text-base font-bold transition-colors">
                    {skill.title}
                  </h3>
                </div>

                <div className="mt-1 flex items-center justify-center gap-1.5 font-mono text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>{skill.category}</span>
                  <span>•</span>
                  {/* <span className="font-bold text-indigo-600 dark:text-cyan-400">{skill.level}%</span> */}
                </div>

                {/* Level Progress Bar */}
                {/* <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.15 + index * 0.03 }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div> */}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
