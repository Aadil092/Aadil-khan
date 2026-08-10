// "use client";
"use client";

import Image from "next/image";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion"; // install: npm install framer-motion
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowRight,
  FaDownload,
} from "react-icons/fa";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function Hero() {
  return (
    <Section
      id="hero"
      className="relative overflow-hidden min-h-screen flex items-center pt-20 sm:pt-20 lg:pt-19"
    >
      {/* Background */}

      <div className="absolute inset-0 -z-20 " />

      {/* Blur Effects */}

      <div className="absolute left-10 top-20 h-72 w-72 rounded-full " />

      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full " />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span
              className="
    inline-flex items-center
    rounded-full
    border border-white/15
    bg-white/[0.06]
    px-5 py-2.5
    text-sm font-semibold
    text-emerald-400
    shadow-lg shadow-black/10
    backdrop-blur-xl
    backdrop-saturate-150
    transition-all duration-300
    hover:-translate-y-0.5
    hover:border-emerald-400/40
    hover:bg-emerald-400/10
    hover:text-emerald-300
    hover:shadow-emerald-500/10
  "
            >
              👋 Welcome to my Portfolio
            </span>


            <h2 className="mt-6 text-lg font-medium text-gray-400 dark:text-gray-400 sm:mt-8">
              <div className="mt-7 flex items-center gap-3 rounded-2xl px-4 py-3">
                <span className="relative flex h-5 w-5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-5 w-5 rounded-full bg-emerald-500" />
                </span>
                Hello I'am
              </div>
            </h2>


            <h1 className="mt-3 whitespace-nowrap text-4xl font-black tracking-tight  sm:mt-4 sm:text-5xl lg:text-6xl">
              Aadil{" "}
              <span className="bg-linear-to-r from-emerald-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                Pathan
              </span>
            </h1>



            <h3 className="mt-3 text-2xl font-black tracking-tight text-gray-600 dark:text-gray-400 sm:mt-4 sm:text-3xl">
              <span className="bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                <ReactTyped
                  strings={[
                    "Full Stack Developer",
                    "React Developer",
                    "MERN Stack Developer",
                  ]}
                  typeSpeed={60}
                  backSpeed={35}
                  loop
                />
              </span>
            </h3>

            <p className="mt-6 max-w-xl font-bold text-uppercase text-gray-600 dark:text-gray-400 leading-8 sm:mt-8">
              I create modern, responsive, high-performance websites and web
              applications using React, Next.js, Node.js, MongoDB, Express and
              Tailwind CSS. Passionate about building beautiful UI with clean
              architecture.
            </p>

            {/* Buttons */}

            <div className="mt-8 flex flex-wrap gap-4 sm:mt-10 sm:gap-5">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 rounded-xl bg-linear-to-r from-emerald-400 via-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white transition hover:from-emerald-500 hover:via-cyan-600 hover:to-blue-700 sm:px-7 sm:py-4"
              >
                View Projects

                <FaArrowRight className="transition group-hover:translate-x-1" />
              </a>

              <a
                href="/resume.pdf"
                className="flex items-center gap-3 rounded-xl border border-cyan-400 px-5 py-3 font-semibold text-white-600 dark:text-white-100 transition hover:bg-slate-400 sm:px-7 sm:py-4"
              >
                <FaDownload />

                Resume
              </a>
            </div>

            {/* Social */}

            <div className="mt-8 flex items-center gap-4 sm:mt-10 sm:gap-5">
              <a
                href="#"
                className="rounded-full  p-4 text-xl text-white-600 dark:text-white-100 transition hover:bg-cyan-500"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="rounded-full p-4 text-xl text-white-600 dark:text-white-100 transition hover:bg-blue-500"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="rounded-full p-4 text-xl text-white-600 dark:text-white-100 transition hover:bg-pink-500"
              >
                <FaInstagram />
              </a>
            </div>


          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="group relative">

              {/* Main Glow */}
              <div
                className="
        absolute inset-0
        scale-75
        rounded-full
        bg-cyan-500/30
        blur-[100px]
        transition-all duration-700
        group-hover:scale-100
        group-hover:bg-cyan-400/40
      "
              />

              {/* Secondary Glow */}
              <div
                className="
        absolute -right-10 -top-10
        h-40 w-40
        rounded-full
        bg-purple-500/20
        blur-[80px]
      "
              />

              {/* Image Container */}
              <motion.div
                whileHover={{
                  scale: 1.05,
                  rotate: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
                className="
        relative
        h-[320px]
        w-[320px]
        overflow-hidden
        rounded-full
        border-2
        border-cyan-400/40
        bg-linear-to-br
        from-cyan-400/10
        via-blue-500/10
        to-purple-500/10
        p-2
        shadow-[0_0_80px_rgba(34,211,238,0.15)]
        backdrop-blur-xl

        sm:h-[380px]
        sm:w-[380px]

        lg:h-[440px]
        lg:w-[440px]

        transition-all
        duration-500
        group-hover:border-cyan-300/70
        group-hover:shadow-[0_0_100px_rgba(34,211,238,0.25)]
      "
              >
                {/* Image */}
                <Image
                  src="/profile.png"
                  alt="Aadil Khan - Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 440px"
                  className="
          rounded-full
          object-cover
          transition-transform
          duration-700
          group-hover:scale-105
        "
                />

                {/* Image Overlay */}
                <div
                  className="
          pointer-events-none
          absolute inset-0
          rounded-full
          bg-linear-to-t
          from-slate-950/30
          via-transparent
          to-cyan-400/10
        "
                />
              </motion.div>

              {/* Floating Title Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.8,
                  duration: 0.6,
                }}
                className="
        absolute
        -bottom-5
        left-1/2
        -translate-x-1/2

        rounded-2xl
        border border-white/15
        bg-white/10
        px-6 py-3

        shadow-2xl
        backdrop-blur-xl
        backdrop-saturate-150

        transition-all
        duration-300

        group-hover:border-cyan-400/30
        group-hover:bg-white/15
        group-hover:shadow-cyan-500/20

        whitespace-nowrap
      "
              >
                <p className="text-center text-sm font-bold text-white">
                  Aadil Khan
                </p>

                <p
                  className="
          mt-1
          bg-linear-to-r
          from-emerald-400
          via-blue-400
          to-purple-400
          bg-clip-text
          text-center
          text-xs
          font-semibold
          text-transparent
        "
                >
                  Full Stack Developer
                </p>
              </motion.div>

              {/* Floating Tech Badge */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
        absolute
        -left-6
        top-10
        hidden
        rounded-2xl
        border border-white/10
        bg-white/10
        px-4 py-3
        shadow-xl
        backdrop-blur-xl
        sm:block
      "
              >
                <p className="text-xs font-medium">
                  Building with
                </p>

                <p className="mt-1 text-sm font-bold text-cyan-400">
                  React • Next.js
                </p>
              </motion.div>

              {/* Floating Available Badge */}
              <motion.div
                animate={{
                  y: [0, 8, 0],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
        absolute
        -right-5
        bottom-16
        hidden
        items-center
        gap-2
        rounded-2xl
        border border-emerald-400/20
        bg-white/10
        px-4 py-3
        shadow-xl
        backdrop-blur-xl
        sm:flex
      "
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>

                <span className="text-xs font-bold ">
                  Available
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
