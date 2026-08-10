export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-black/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-10 sm:text-left">
        <div className="text-sm font-semibold text-white-600 dark:text-white-100">
          © {year} Full Stack Developer. Built something amazing.
        </div>
        <div className="text-sm font-semibold text-white-600 dark:text-white-100">
          Aadil Khan@
        </div>
      </div>
    </footer>
  );
}

