interface ServiceCardProps {
  title: string;
  items: string[];
}

export function ServiceCard({ title, items }: ServiceCardProps) {
  return (
    <article className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/15 hover:bg-white/8">
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <div className="mt-5 space-y-3 text-sm text-zinc-400">
        {items.map((item) => (
          <p key={item} className="flex items-center gap-3">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-white/70" />
            {item}
          </p>
        ))}
      </div>
    </article>
  );
}
