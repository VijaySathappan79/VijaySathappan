import { siteConfig, skills } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20"
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            About
          </h2>
          <p className="mt-2 text-sm text-zinc-400">{siteConfig.location}</p>
        </div>

        <div className="md:col-span-8">
          <p className="text-base leading-relaxed text-zinc-300">
            {siteConfig.about}
          </p>

          <div className="mt-8">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Technologies &amp; Tools
            </h3>
            <ul className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
