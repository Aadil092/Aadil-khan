"use client";

import { motion } from "framer-motion";

interface LiveBorderProps {
  children: React.ReactNode;
}

export default function LiveBorder({ children }: LiveBorderProps) {
  return (
    <div className="relative rounded-[32px]">

      {/* Normal Border */}
      <div
        className="
          absolute inset-0
          rounded-[32px]
          border
          border-slate-200
          dark:border-white/10
        "
      />

      {/* Moving Glow */}
      <motion.div
        className="
          pointer-events-none
          absolute
          -inset-[1px]
          rounded-[32px]
          border-5
          border-transparent
        "
        style={{
          background:
            "linear-gradient(90deg, transparent, #22d3ee, #3b82f6, #a855f7, transparent) border-box",
          mask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMask:
            "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          backgroundSize: "300% 100%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "300% 50%"],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Content */}
      <div
        className="
          relative
          overflow-hidden
          rounded-[31px]
         
        "
      >
        {children}
      </div>
    </div>
  );
}