"use client";

import { Icon } from "@iconify/react";
import { useAnimationControls, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const skills = [
  {
    title: "Next.js",
    icon: "devicon:nextjs",
    color: "from-slate-700 to-slate-900",
  },
  {
    title: "React",
    icon: "logos:react",
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "TypeScript",
    icon: "logos:typescript-icon",
    color: "from-blue-600 to-blue-400",
  },
  {
    title: "Node.js",
    icon: "logos:nodejs-icon",
    color: "from-green-500 to-green-700",
  },
  {
    title: "Express.js",
    icon: "simple-icons:express",
    color: "from-gray-700 to-gray-900",
  },
  {
    title: "MongoDB",
    icon: "logos:mongodb-icon",
    color: "from-green-600 to-emerald-500",
  },
  {
    title: "PostgreSQL",
    icon: "logos:postgresql",
    color: "from-sky-500 to-indigo-500",
  },
  {
    title: "Tailwind CSS",
    icon: "logos:tailwindcss-icon",
    color: "from-cyan-400 to-sky-500",
  },
  {
    title: "JavaScript",
    icon: "logos:javascript",
    color: "from-yellow-400 to-yellow-500",
  },
  {
    title: "HTML5",
    icon: "logos:html-5",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "CSS3",
    icon: "logos:css-3",
    color: "from-blue-500 to-blue-700",
  },
  {
    title: "GitHub",
    icon: "logos:github-icon",
    color: "from-white to-gray-500",
  },
];

export default function Skills() {
  const [isPlaying, setIsPlaying] = useState(true);
  const controlsRow1 = useAnimationControls();
  const controlsRow2 = useAnimationControls();
  const controlsDesktop = useAnimationControls();

  const startAnimations = useCallback(() => {
    controlsRow1.start({
      x: ["0%", "-50%"],
      transition: { repeat: Infinity, duration: 20, ease: "linear" },
    });
    controlsRow2.start({
      x: ["-50%", "0%"],
      transition: { repeat: Infinity, duration: 20, ease: "linear" },
    });
    controlsDesktop.start({
      x: ["0%", "-50%"],
      transition: { repeat: Infinity, duration: 30, ease: "linear" },
    });
  }, [controlsRow1, controlsRow2, controlsDesktop]);

  const stopAnimations = useCallback(() => {
    controlsRow1.stop();
    controlsRow2.stop();
    controlsDesktop.stop();
  }, [controlsRow1, controlsRow2, controlsDesktop]);

  useEffect(() => {
    if (isPlaying) {
      startAnimations();
    } else {
      stopAnimations();
    }
  }, [isPlaying, startAnimations, stopAnimations]);

  const togglePlay = () => {
    setIsPlaying((prev) => !prev);
  };

  return (
    <Section id="skills" className="relative overflow-hidden py-24">
      {/* Background Blur */}
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full" />
      <div className="absolute right-0 bottom-20 h-80 w-80 rounded-full " />

      <Container>
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h1 className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-2xl font-bold text-transparent">
            MY SKILLS
          </h1>

          <h2 className="mt-6 text-3xl font-black text-white-400 dark:text-white-300 sm:text-4xl md:text-5xl">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-slate-500 dark:text-slate-400 leading-relaxed">
            I build modern, responsive and scalable web applications using the
            latest frontend and backend technologies.
          </p>
        </motion.div>

        {/* Play / Pause Button */}
        <div className="mb-6 flex justify-end">
          <button
            onClick={togglePlay}
            className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-slate-900/80 px-5 py-2 text-sm font-semibold text-cyan-400 backdrop-blur transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500 hover:text-white"
          >
            {isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>
        </div>

        {/* Mobile & Tablet */}
        <div className="space-y-5 overflow-hidden lg:hidden">
          {/* Row 1 */}
          <motion.div className="flex w-max gap-4" animate={controlsRow1}>
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`row1-${index}`}
                className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-slate-300 px-4 py-3 shadow-md transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-linear-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:from-cyan-500 group-hover:to-blue-600 dark:from-slate-700 dark:to-slate-700">
                  <Icon
                    icon={skill.icon}
                    className="text-3xl transition-transform duration-500 group-hover:scale-125"
                  />
                </div>

                <span className="relative font-semibold  transition-colors duration-300 group-hover:text-cyan-500 ">
                  {skill.title}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Row 2 */}
          <motion.div className="flex w-max gap-4" animate={controlsRow2}>
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`row2-${index}`}
                className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-slate-300 px-4 py-3 shadow-md transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-linear-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:from-cyan-500 group-hover:to-blue-600 dark:from-slate-700 dark:to-slate-900">
                  <Icon
                    icon={skill.icon}
                    className="text-3xl transition-transform duration-500 group-hover:scale-125"
                  />
                </div>

                <span className="relative font-semibold  transition-colors duration-300 group-hover:text-cyan-500 ">
                  {skill.title}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Desktop */}
        <div className="relative hidden overflow-hidden lg:block">
          <motion.div className="flex w-max gap-6" animate={controlsDesktop}>
            {[...skills, ...skills].map((skill, index) => (
              <div
                key={`desktop-${index}`}
                className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-300 'dark:border-slate-100' px-6 py-4 shadow-md transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20  dark:border-slate-100 "
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-linear-to-r from-cyan-500/10 via-transparent to-blue-500/10" />

                <div className="relative flex h-20 w-20 items-center justify-center rounded-xl transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:from-cyan-500 group-hover:to-blue-600 dark:from-slate-700 dark:to-slate-900">
                  <Icon
                    icon={skill.icon}
                    className="text-5xl transition-transform duration-500 group-hover:scale-125"
                  />
                </div>

                <span className="relative text-lg font-bold transition-colors duration-300 group-hover:text-cyan-500 ">
                  {skill.title}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
