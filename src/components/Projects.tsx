import { ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20"
    >
      <div className="mb-10">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Selected Projects
        </h2>
        <p className="mt-2 text-sm text-zinc-400">
          A few things I&apos;ve built recently.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700"
          >
            <div>
              <h3 className="text-lg font-medium text-white">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
            </div>

            <div className="mt-6">
              <ul className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded bg-zinc-800/80 px-2 py-0.5 text-xs text-zinc-300"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4 text-xs font-medium text-zinc-300">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
