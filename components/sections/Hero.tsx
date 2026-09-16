"use client";

import Image from "next/image";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowRight,
  FaCode,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function Hero() {
  return (
    <Section
      id="hero"
      className="relative flex min-h-[90vh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Subtle Ambient Background Glows */}
      <div className="pointer-events-none absolute -left-20 top-16 h-[260px] w-[260px] sm:-left-36 sm:top-20 sm:h-[380px] sm:w-[380px] rounded-full bg-indigo-500/10 blur-[100px] sm:blur-[130px] dark:bg-indigo-600/15" />
      <div className="pointer-events-none absolute -right-20 top-28 h-[260px] w-[260px] sm:-right-36 sm:top-36 sm:h-[380px] sm:w-[380px] rounded-full bg-cyan-400/10 blur-[100px] sm:blur-[130px] dark:bg-cyan-500/15" />

      <Container>
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (Content) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:text-left lg:col-span-7"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-3.5 py-1.5 shadow-xs backdrop-blur-md dark:border-cyan-400/25 dark:bg-cyan-500/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-500" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400" />
              </span>
              <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                Available for new projects
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-4 sm:mt-5 text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.15]">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
                Aadil Pathan
              </span>
            </h1>

            {/* Animated Typing Role */}
            <div className="mt-3 sm:mt-4 flex items-center justify-center lg:justify-start gap-2 text-lg sm:text-2xl md:text-3xl font-bold tracking-tight dark:text-slate-100">
              <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 dark:from-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent">
                <ReactTyped
                  strings={[
                    "Full Stack Developer",
                    "ReactJS Developer",
                    "NextJS Developer",
                  ]}
                  typeSpeed={50}
                  backSpeed={30}
                  loop
                />
              </span>
            </div>

            {/* Bio */}
            <p className="mt-4 sm:mt-5 mx-auto lg:mx-0 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Full Stack Engineer specializing in crafting lightning-fast, visually stunning web applications with modern languages, Next.js, Node.js, and interactive 3D WebGL user interfaces.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
              <a
                href="#projects"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo-500/30 cursor-pointer"
              >
                <span>View Projects</span>
                <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-bold backdrop-blur-md transition-all duration-200 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800  dark:hover:border-cyan-400 dark:hover:text-cyan-400 cursor-pointer"
              >
                <FaCode className="text-indigo-600 dark:text-cyan-400" />
                <span>Let&apos;s Connect</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-7 sm:mt-8 flex items-center justify-center lg:justify-start gap-3">
              <a
                href="https://github.com/Aadil092"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200 shadow-xs transition-all duration-200 hover:scale-105 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:hover:border-cyan-400 dark:hover:text-cyan-400"
                aria-label="GitHub Profile"
              >
                <FaGithub className="text-base sm:text-lg" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200  shadow-xs transition-all duration-200 hover:scale-105 hover:border-indigo-400 hover:text-indigo-600 dark:border-slate-800 dark:hover:border-indigo-400 dark:hover:text-indigo-400"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin className="text-base sm:text-lg" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200shadow-xs transition-all duration-200 hover:scale-105 hover:border-purple-400 hover:text-purple-600 dark:border-slate-800  dark:hover:border-purple-400 dark:hover:text-purple-400"
                aria-label="Instagram Profile"
              >
                <FaInstagram className="text-base sm:text-lg" />
              </a>
            </div>
          </motion.div>

          {/* Right Column (Avatar Frame) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative">
              {/* Outer Ambient Radial Glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500/20 via-purple-500/15 to-cyan-400/20 blur-2xl dark:from-indigo-500/30 dark:via-purple-500/20 dark:to-cyan-500/30" />

              {/* Profile Image Frame */}
              <div className="relative h-56 w-56 xs:h-64 xs:w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 overflow-hidden rounded-full border-2 border-indigo-200 bg-white p-2 shadow-xl dark:border-indigo-500/40 dark:bg-[#090d16]">
                <Image
                  src="/profile.png"
                  alt="Aadil Pathan"
                  fill
                  priority
                  sizes="(max-width: 640px) 256px, 320px"
                  className="rounded-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Badge Top-Left */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-2 top-3 sm:-left-4 sm:top-6 rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-md backdrop-blur-xl dark:border-indigo-500/30 dark:bg-[#090d16]/90"
              >
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <FaCheckCircle className="text-xs text-indigo-600 dark:text-cyan-400" />
                  <span className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-white">Full Stack Dev</span>
                </div>
              </motion.div>

              {/* Floating Badge Bottom-Right */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -right-2 sm:-right-4 rounded-2xl border border-slate-200/90 bg-white/95 px-3 py-1.5 sm:px-3.5 sm:py-2 shadow-md backdrop-blur-xl dark:border-cyan-400/40 dark:bg-[#090d16]/90"
              >
                <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400">
                  Tech Stack
                </p>
                <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-white">
                  Next.js 16 • React.js
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}

