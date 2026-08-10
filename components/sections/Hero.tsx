"use client";

import Image from "next/image";
import { ReactTyped } from "react-typed"; // npm install react-typed
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function Hero() {
  return (
    <Section id="hero">
      <Container>
        <div className="flex flex-col-reverse items-center justify-between gap-10 rounded-3xl  md:flex-row md:gap-16 mt-25">
          {/* Left content */}
          <div className="max-w-lg">
            <p className="text-sm font-semibold text-gray-500">HELLO, I'M</p>

            <h1 className="mt-2 text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-emerald-400">
              <ReactTyped
                strings={["Full Stack Developer"]}
                typeSpeed={70}
                backSpeed={40}
                loop
              />
            </h1>

            <p className="mt-4 text-xs leading-relaxed font-bold text-gray-500">
              Building fantastic web experiences with clean code and modern design.
              Creating modern, responsive, and user-friendly applications.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-2xl bg-indigo-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-800"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-gray-500 px-5 py-2 text-sm font-semibold transition hover:border-emerald-400"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right image */}
          {/* <div className="relative h-48 w-48 md:h-56 md:w-56">
            <div className="absolute inset-0 rounded-full border-4 border-emerald-400/40 animate-pulse" />
            <Image
              src="/profile.jpg" // replace with your image path
              alt="Aadil Khan"
              fill
              className="rounded-full object-cover"
              priority
            />
          </div> */}
        </div>
      </Container>
    </Section>
  );
}
