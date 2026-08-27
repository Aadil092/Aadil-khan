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
 const controls = useAnimationControls();

useEffect(() => {
  controls.start({
    x: ["0%", "-50%"],
    transition: {
      duration: 28,
      repeat: Infinity,
      ease: "linear",
    },
  });
}, [controls]);

const pauseSliding = () => {
  controls.stop();
};

const resumeSliding = () => {
  controls.start({
    x: ["0%", "-50%"],
    transition: {
      duration: 28,
      repeat: Infinity,
      ease: "linear",
    },
  });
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
          <h1 className="bg-linear-to-r from-emerald-400 via-teal-400 to-blue-600 bg-clip-text text-2xl font-bold text-transparent">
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

    
{/* ================= SKILL BALLS ================= */}
{/* Sliding Skill Balls */}
<div className="relative mx-auto mt-8 w-full max-w-6xl overflow-hidden px-4">
  <motion.div
    className="flex w-max gap-8 py-12 sm:gap-10 md:gap-12"
    animate={controls}
    transition={{
      duration: 28,
      repeat: Infinity,
      ease: "linear",
    }}
  >
    {[...skills, ...skills].map((skill, index) => (
      <motion.button
       onMouseEnter={pauseSliding}
       onMouseLeave={resumeSliding}
        key={`${skill.title}-${index}`}
        type="button"
        
        className="
          group relative flex h-20 w-20 shrink-0
          items-center justify-center
          rounded-full
          border border-slate-300/70
          bg-white/10
          shadow-lg
          backdrop-blur-xl
          transition-all duration-300

          hover:shadow-[0_0_40px_rgba(34,211,238,0.45)]

          sm:h-22 sm:w-22
          md:h-24 md:w-24

          dark:border-white/10
          dark:bg-white/5
        "
        title={skill.title}
      >
        {/* Outer Glow */}
        <span
          className={`
            absolute inset-1
            rounded-full
            bg-linear-to-br
            ${skill.color}
            opacity-10
            blur-md
            transition-all duration-500
            group-hover:opacity-50
            group-hover:blur-lg
          `}
        />

        {/* Animated Ring */}
        <span
          className="
            absolute inset-[-5px]
            rounded-full
            border border-transparent
            transition-all duration-500

            group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]
            group-hover:animate-pulse
          "
        />

        {/* Second Ring */}
        <span
          className="
            absolute inset-[-9px]
            rounded-full
            border border-transparent
            opacity-0
            transition-all duration-500

            group-hover:border-blue-400/30
            group-hover:opacity-100
          "
        />

        {/* Skill Icon */}
        <Icon
          icon={skill.icon}
          className="
            relative z-10
            text-4xl
            transition-all duration-500

            group-hover:scale-125
            group-hover:rotate-12

            sm:text-5xl
          "
        />

        {/* Skill Name */}
        <span
          className="
            absolute -bottom-9
            left-1/2
            -translate-x-1/2
            whitespace-nowrap

            rounded-full
            border border-cyan-400/20
            bg-slate-900/90
            px-3 py-1

            text-[11px]
            font-bold
            tracking-wide
            text-cyan-300

            opacity-0
            translate-y-2

            transition-all duration-300

            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          {skill.title}
        </span>
      </motion.button>
    ))}
  </motion.div>
</div>


      </Container>
    </Section>
  );
}
