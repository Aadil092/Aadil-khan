export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200/90 bg-white/90 dark:border-slate-800/90 dark:bg-[#030712]/95 py-10 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:text-left">
        <div className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400">
          © {year}{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-indigo-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text font-bold text-transparent">
            Aadil Pathan
          </span>
          . Crafted with Next.js, Tailwind CSS &amp; Three.js.
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
          <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-cyan-400 animate-pulse" />
          <span>Vadodara, Gujarat, India</span>
        </div>
      </div>
    </footer>
  );
}

