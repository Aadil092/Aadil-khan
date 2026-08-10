import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const timeline = [
  {
    role: "Full Stack Developer",
    company: "Freelance / Remote",
    time: "2023 — Present",
    points: [
      "Built modern Next.js UIs with reusable component systems.",
      "Designed API endpoints with validation and strong typing.",
      "Focused on performance: caching, optimized rendering, and UX polish.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Studio Projects",
    time: "2021 — 2023",
    points: [
      "Developed responsive marketing sites and interactive dashboards.",
      "Implemented animations and micro-interactions for better engagement.",
      "Collaborated with back-end teams for smooth integrations.",
    ],
  },
];

export default function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      subtitle="Hands-on building and shipping."
    >
      <Container className="px-0">
        <div className="space-y-5">
          {timeline.map((t) => (
            <div
              key={t.role}
              className="relative rounded-3xl border"

            >
              <div className="absolute left-6 top-6 h-3 w-3 rounded-full bg-indigo-400/80 shadow-[0_0_0_6px_rgba(99,102,241,0.12)]" />
              <div className="ml-9">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-white">
                      {t.role}
                    </h3>
                    <p className="text-sm font-semibold text-white/70">
                      {t.company}
                    </p>
                  </div>
                  <div className="text-sm font-bold text-white/55">
                    {t.time}
                  </div>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-white/65">
                  {t.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

