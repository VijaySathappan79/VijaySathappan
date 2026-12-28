import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20"
    >
      <div className="mb-10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Experience
        </h2>
      </div>

      <div className="space-y-8">
        {experiences.map((item) => (
          <div
            key={`${item.company}-${item.period}`}
            className="grid gap-2 border-l border-zinc-800 pl-6 md:grid-cols-12 md:gap-8"
          >
            <p className="text-xs font-medium text-zinc-400 md:col-span-3 md:pt-1">
              {item.period}
            </p>
            <div className="md:col-span-9">
              <h3 className="text-base font-medium text-white">
                {item.role}{" "}
                <span className="text-zinc-400">· {item.company}</span>
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {item.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
