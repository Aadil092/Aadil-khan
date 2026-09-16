"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Ultra-fast, smooth non-linear 0 -> 100 counter (~0.9s total)
    const startTime = performance.now();
    const duration = 900; // ms

    let animationFrameId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);

      // Smooth ease-out cubic curve
      const easedProgress = 1 - Math.pow(1 - progressRatio, 3);
      const currentVal = Math.round(easedProgress * 100);

      setProgress(currentVal);

      if (progressRatio < 1) {
        animationFrameId = requestAnimationFrame(updateProgress);
      } else {
        setTimeout(() => {
          setIsLoaded(true);
        }, 100);
      }
    };

    animationFrameId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="loader-wrapper"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[99999] flex flex-col justify-between overflow-hidden bg-[#030712] p-6 text-white sm:p-10 select-none"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
            <div className="h-80 w-80 rounded-full bg-purple-500/10 blur-[100px]" />
          </div>

          {/* Top Header info */}
          <div className="relative z-10 flex items-center justify-between font-mono text-[11px] tracking-widest text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-ping rounded-full bg-emerald-400" />
              <span className="text-emerald-400 font-bold uppercase">AADIL.DEV</span>
            </div>
            <div className="hidden sm:block uppercase text-slate-500">
              PORTFOLIO // 2025
            </div>
            <div className="text-slate-400 font-medium">
              {progress < 100 ? "LOADING SYSTEM" : "READY"}
            </div>
          </div>

          {/* Center Main 1 to 100 Counter */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center px-4">
            <div className="relative flex items-baseline justify-center">
              <motion.span
                className="font-mono text-6xl xs:text-7xl sm:text-9xl md:text-[10rem] lg:text-[11rem] font-black tracking-tighter bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent tabular-nums drop-shadow-[0_0_40px_rgba(255,255,255,0.15)]"
              >
                {progress}
              </motion.span>
              <span className="ml-1 sm:ml-2 font-mono text-xl xs:text-2xl sm:text-4xl md:text-5xl font-bold text-cyan-400">
                %
              </span>
            </div>

            {/* Status text */}
            <div className="mt-3 sm:mt-4 flex items-center justify-center gap-2 sm:gap-3 max-w-full">
              <div className="h-px w-4 sm:w-6 bg-cyan-400/50 shrink-0" />
              <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-slate-400 truncate">
                {progress < 30
                  ? "INITIALIZING INTERFACE"
                  : progress < 70
                  ? "CONFIGURING 3D ENVIRONMENT"
                  : progress < 100
                  ? "PREPARING ASSETS"
                  : "WELCOME"}
              </p>
              <div className="h-px w-4 sm:w-6 bg-purple-400/50 shrink-0" />
            </div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 w-full max-w-4xl mx-auto">
            <div className="mb-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-slate-500">
              <span>PROGRESS</span>
              <span>{progress} / 100</span>
            </div>
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
