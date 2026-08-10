export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-black/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm font-semibold text-white/65">
          © {year} Full Stack Developer. Built with Next.js + Tailwind.
        </div>
        <div className="text-sm font-semibold text-white/55">
          Live animations • Advanced UI
        </div>
      </div>
    </footer>
  );
}

