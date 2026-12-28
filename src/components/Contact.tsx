import { Mail } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-5xl border-t border-zinc-800/80 px-6 py-20"
    >
      <div className="max-w-xl">
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Let&apos;s work together
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          Have a project in mind, a role to discuss, or just want to say hello?
          Feel free to reach out by email.
        </p>

        <a
          href={`mailto:${siteConfig.email}`}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
        >
          <Mail className="h-4 w-4" />
          {siteConfig.email}
        </a>
      </div>
    </section>
  );
}
