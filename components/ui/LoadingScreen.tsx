
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const duration = 2500;
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100);

        if (next >= 100) {
          clearInterval(interval);

          setTimeout(() => {
            setLoading(false);
          }, 700);
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.08,
            filter: "blur(12px)",
          }}
          transition={{
            duration: 1.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            fixed inset-0 z-[99999]
            flex items-center justify-center
            overflow-hidden
            bg-[#020617]
          "
        >
          {/* ================= BACKGROUND ================= */}

          <div className="absolute inset-0 overflow-hidden">

            {/* Main Glow */}

            <motion.div
              animate={{
                scale: [1, 1.25, 1],
                opacity: [0.12, 0.22, 0.12],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute left-1/2 top-1/2
                h-[500px] w-[500px]
                -translate-x-1/2
                -translate-y-1/2
                rounded-full
                bg-emerald-500
                blur-[150px]
              "
            />

            {/* Cyan Glow */}

            <motion.div
              animate={{
                x: [0, 100, 0],
                y: [0, -60, 0],
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute left-[10%] top-[15%]
                h-64 w-64
                rounded-full
                bg-cyan-500/10
                blur-[100px]
              "
            />

            {/* Purple Glow */}

            <motion.div
              animate={{
                x: [0, -80, 0],
                y: [0, 60, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="
                absolute bottom-[10%] right-[10%]
                h-72 w-72
                rounded-full
                bg-purple-500/10
                blur-[120px]
              "
            />

            {/* Grid */}

            <div
              className="
                absolute inset-0
                opacity-[0.035]
                [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)]
                [background-size:50px_50px]
              "
            />

            {/* Moving Light */}

            <motion.div
              animate={{
                y: ["-100%", "200%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              className="
                absolute left-0 top-0
                h-40 w-full
                bg-linear-to-b
                from-transparent
                via-emerald-400/[0.03]
                to-transparent
                blur-2xl
              "
            />
          </div>

          {/* ================= CONTENT ================= */}

          <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6">

            {/* Animated Logo */}

            <div className="relative flex h-32 w-32 items-center justify-center">

              {/* Outer Ring */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute inset-0
                  rounded-full
                  border
                  border-transparent
                  border-t-emerald-400
                  border-r-cyan-400
                "
              />

              {/* Second Ring */}

              <motion.div
                animate={{ rotate: -360 }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute inset-3
                  rounded-full
                  border
                  border-transparent
                  border-b-cyan-400/70
                  border-l-purple-500/70
                "
              />

              {/* Glow */}

              <motion.div
                animate={{
                  scale: [0.9, 1.15, 0.9],
                  opacity: [0.4, 0.8, 0.4],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-20 w-20
                  rounded-full
                  bg-emerald-400/20
                  blur-2xl
                "
              />

              {/* Logo */}

              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 20px rgba(52,211,153,0.15)",
                    "0 0 50px rgba(34,211,238,0.30)",
                    "0 0 20px rgba(52,211,153,0.15)",
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                }}
                className="
                  relative
                  flex h-20 w-20
                  items-center justify-center
                  rounded-3xl
                  border border-white/15
                  bg-white/[0.07]
                  backdrop-blur-2xl
                "
              >
                <span
                  className="
                    bg-linear-to-r
                    from-emerald-400
                    via-teal-400
                    to-cyan-400
                    bg-clip-text
                    text-4xl
                    font-black
                    text-transparent
                  "
                >
                  A
                </span>
              </motion.div>
            </div>

            {/* Name */}

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.25,
                duration: 0.7,
              }}
              className="
                mt-8
                bg-linear-to-r
                from-emerald-400
                via-teal-400
                to-cyan-400
                bg-clip-text
                text-3xl
                font-black
                tracking-tight
                text-transparent
                sm:text-4xl
              "
            >
              Aadil.Dev
            </motion.h1>

            {/* Developer Text */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-2 flex items-center gap-3"
            >
              <span className="h-px w-8 bg-emerald-400/40" />

              <span className="text-xs font-medium uppercase tracking-[0.3em] text-white/40">
                Full Stack Developer
              </span>

              <span className="h-px w-8 bg-cyan-400/40" />
            </motion.div>

            {/* Percentage */}

            <div className="mt-10 flex items-baseline">
              <motion.span
                className="
                  bg-linear-to-r
                  from-emerald-400
                  via-teal-400
                  to-cyan-400
                  bg-clip-text
                  text-6xl
                  font-black
                  tabular-nums
                  text-transparent
                  sm:text-7xl
                "
              >
                {Math.round(progress)}
              </motion.span>

              <span className="ml-1 text-xl font-bold text-emerald-400">
                %
              </span>
            </div>

            {/* Progress Bar */}

            <div
              className="
                relative mt-6
                h-2
                w-full
                overflow-hidden
                rounded-full
                border border-white/10
                bg-white/[0.04]
                shadow-inner
              "
            >
              <motion.div
                className="
                  relative
                  h-full
                  rounded-full
                  bg-linear-to-r
                  from-emerald-400
                  via-teal-400
                  to-cyan-400
                  shadow-[0_0_25px_rgba(52,211,153,0.55)]
                "
                style={{
                  width: `${progress}%`,
                }}
              >
                {/* Shimmer */}

                <motion.div
                  animate={{
                    x: ["-100%", "300%"],
                  }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="
                    absolute inset-y-0
                    w-20
                    bg-white/40
                    blur-md
                  "
                />
              </motion.div>
            </div>

            {/* Status */}

            <motion.div
              key={progress >= 100 ? "ready" : "loading"}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="
                mt-5
                text-xs
                font-semibold
                uppercase
                tracking-[0.35em]
                text-white/35
              "
            >
              {progress >= 100 ? "Welcome" : "Initializing Portfolio"}
            </motion.div>

            {/* Bottom Accent */}

            <div className="mt-8 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-emerald-400" />
              <span className="h-1 w-8 rounded-full bg-emerald-400/30" />
              <span className="h-1 w-1 rounded-full bg-cyan-400" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
