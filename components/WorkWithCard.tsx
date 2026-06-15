import type { ReactNode } from "react";

interface WorkWithCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export function WorkWithCard({ title, description, icon }: WorkWithCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/15 hover:bg-white/8">
      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-white/90">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>
    </article>
  );
}
