export interface Project {
  title: string;
  context: string;
  problem: string;
  solution: string;
  outcome: string;
  tech: string[];
  link?: { label: string; href: string };
}

export function ProjectCard({ title, context, problem, solution, outcome, tech, link }: Project) {
  return (
    <article className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/15 hover:bg-white/8">
      <p className="text-xs font-medium uppercase tracking-[0.24em] text-zinc-500">{context}</p>
      <h3 className="mt-3 text-xl font-semibold text-white">{title}</h3>

      <dl className="mt-5 space-y-4 text-sm leading-7">
        <div>
          <dt className="font-medium text-zinc-300">Problem</dt>
          <dd className="text-zinc-400">{problem}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-300">What I built</dt>
          <dd className="text-zinc-400">{solution}</dd>
        </div>
        <div>
          <dt className="font-medium text-zinc-300">Result</dt>
          <dd className="text-zinc-400">{outcome}</dd>
        </div>
      </dl>

      <ul className="mt-6 flex flex-wrap gap-2">
        {tech.map((t) => (
          <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300">
            {t}
          </li>
        ))}
      </ul>

      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-zinc-300"
        >
          {link.label}
          <span aria-hidden="true">→</span>
        </a>
      )}
    </article>
  );
}
