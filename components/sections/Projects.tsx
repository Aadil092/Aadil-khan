"use client";

import { useMemo } from "react";
import Image from "next/image";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

interface Project {
  title: string;
  description: string;
  tags: string[];
  href: string;
  github: string;
  image: string;
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/90 p-4 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-400 hover:shadow-xl dark:border-slate-800/90 dark:bg-[#090d16]/85 dark:hover:border-cyan-400/50 sm:p-5"
    >
      {/* Project Image Frame */}
      <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 sm:h-56">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-30 transition-opacity duration-300 group-hover:opacity-10 dark:from-[#030712]/80 dark:opacity-50" />
      </div>

      {/* Content */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-cyan-300 sm:text-xl">
              {project.title}
            </h3>
            <span className="font-mono text-xs font-bold text-indigo-600 dark:text-cyan-400">
              #{String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {project.description}
          </p>

          {/* Tags */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4 dark:border-slate-800/80">
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm shadow-indigo-500/20 transition-all duration-200 hover:opacity-95 hover:scale-[1.02]"
          >
            <FaExternalLinkAlt className="text-[10px]" />
            <span>Live Demo</span>
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition-all duration-200 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
          >
            <FaGithub className="text-sm" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const projects: Project[] = useMemo(
    () => [
      {
        title: "Budget Tracker",
        description:
          "Full-featured monthly income and expense manager with live interactive analytics dashboard and database persistence.",
        tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Tailwind"],
        href: "https://budget-tracker-five-dun.vercel.app/",
        github: "https://github.com/IshakShekh97/Budget-Tracker",
        image: "/image3.png",
      },
      {
        title: "Chips Landing Animation",
        description:
          "High-end interactive landing page featuring physics-inspired animations, smooth micro-interactions, and responsive layout.",
        tags: ["JavaScript", "HTML5", "CSS3", "Three.js", "UI/UX"],
        href: "https://aadil092.github.io/chips-website2/",
        github: "https://github.com/Aadil092/chips-website2",
        image: "/image1.png",
      },
      {
        title: "E-Commerce Price Tracker",
        description:
          "Scalable e-commerce scraper foundation featuring real-time price monitoring, cart UX, product catalog, and clean state architecture.",
        tags: ["Next.js", "React", "MongoDB", "Framer Motion", "Tailwind"],
        href: "https://shop-scrape.vercel.app/",
        github: "https://github.com/IshakShekh97/ShopScrape",
        image: "/image2.png",
      },
    ],
    []
  );

  return (
    <Section id="projects" className="relative py-20 sm:py-24">
      <Container>
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-block rounded-full border border-indigo-400 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider  text-indigo-600 dark:text-cyan-600">
            PORTFOLIO // SELECTED WORKS
          </span>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Featured{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            A curated showcase of full-stack web applications, interactive interfaces, and production dashboards.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

