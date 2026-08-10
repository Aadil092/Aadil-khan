"use client";

import { useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion"; // install: npm install framer-motion
import Badge from "@/components/ui/Badge";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const skillsData = [
  { label: "Next.js", icon: "devicon:nextjs" },
  { label: "React", icon: "logos:react" },
  { label: "TypeScript", icon: "logos:typescript-icon" },
  { label: "Node.js", icon: "logos:nodejs-icon" },
  { label: "HTML", icon: "skill-icons:html" },
  { label: "PostgreSQL", icon: "logos:postgresql" },
  { label: "TailwindCSS", icon: "logos:tailwindcss-icon" },
  { label: "CSS", icon: "logos:css" },
];

export default function Skills() {
  const [active, setActive] = useState("All");

  const label = useMemo(() => {
    const s = new Set(skillsData.map((x) => x.label));
    return ["All", ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    if (active === "All") return skillsData;
    return skillsData.filter((x) => x.label === active);
  }, [active]);

  return (
    <Section id="skills">
      <Container className="px-0 ">
        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          <span>Skills & Expertise</span>
        </h1>
        <p className="mb-8">
          Frameworks, Languages, Backend, UI, and Engineering tools I use.
        </p>

        {/* Skills grid with animation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((s, i) => (
            <motion.div
              key={s.label + i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <Badge className="flex items-center gap-2 p-3">
                <Icon
                  icon={s.icon}
                  className="text-2xl text-indigo-500 dark:text-indigo-300"
                />
                <span className="ml-2 text-sm font-semibold uppercase text-gray-600 dark:text-gray-400">
                  {s.label}
                </span>
              </Badge>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
