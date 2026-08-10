"use client";

import { useMemo } from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

function ProjectCard({
  title,
  description,
  tags,
  href,
  github,
  image,
  index,
}: {
  title: string;
  description: string;
  tags: string[];
  href: string;
  github: string;
  image: string;
  index: number;
}) {
  return (
    <div
className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 hover:border-indigo-400
                  p-4 sm:p-6 backdrop-blur transition hover:shadow-lg dark:border-white/10"
      aria-label={title}
    >
      {/* Project image */}
      <div className="relative h-48 w-full overflow-hidden rounded-2xl mb-4 sm:h-60 md:h-70">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
        />
      </div>

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold tracking-tight space-x-0 text-foreground dark:text-foreground">
            {title}
          </h3>
          <span className="text-xs font-bold">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-2.5 font-bold leading-relaxed text-foreground dark:text-foreground">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold 
                         text-foreground)/60 hover:text-amber-500 dark:text-(foreground)/60"
            >
              {t}
            </span>
          ))}
        </div>

{/* Buttons */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl 
                       bg-indigo-600 px-4 py-2 text-sm font-bold 
                       transition hover:bg-indigo-500"
          >
            🔗 View Project
          </a>
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-xl 
                       border
                        px-4 py-2 text-sm font-bold 
                       transition hover:bg-gray-400 dark:hover:bg-white/10"
          >
            💻 Source Code
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const projects = useMemo(
    () => [
      {
        title: "Budget Tracker",
        description:
          "Montly Income and Expanse Tracker and Live Daigram and Dashboard..",
        tags: ["Next.js", "React", "Tailwind", "Typescript", "PostGres SQL", "prisma ORM"],
        href: "https://budget-tracker-five-dun.vercel.app/",
        github: "https://github.com/IshakShekh97/Budget-Tracker",
        image: "/image3.png",
      },
      {
        title: "Chips Landing Page Animation",
        description:
          "Amazing Chips Pacaket Ui, Chips loading, and responsive layout system.",
        tags: ["HTML", "CSS", "JAVASCRIPT"],
        href: "https://aadil092.github.io/chips-website2/",
        github: "https://github.com/Aadil092/chips-website2",
        image: "/image1.png",
      },
      {
        title: "E-commerce Price Tracker",
        description:
          "Scalable e-commerce foundation: catalog, cart UX, product pages, and clean component architecture.",
        tags: ["Nextjs", "REACT","MongoDB", "FramerMotion"],
        href: "https://shop-scrape.vercel.app/",
        github: "https://github.com/IshakShekh97/ShopScrape",
        image: "/image2.png",
      },
      
    ],
    []
  );

  return (
    <Section
      id="projects"
    
    >
      <Container className="px-0">
        <h1 className="text-3xl md:text-4xl font-bold mb-8 ">
          My <span className="bg-linear-to-r from-emerald-400 to-cyan-500 bg-clip-text text-transparent">Projects</span>
        </h1>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.title}
              title={p.title}
              description={p.description}
              tags={p.tags}
              href={p.href}
              github={p.github}
              image={p.image}
              index={i}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
