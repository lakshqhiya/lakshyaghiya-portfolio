interface TimelineItemProps {
  company: string;
  title: string;
  period: string;
}

export function TimelineItem({ company, title, period }: TimelineItemProps) {
  return (
    <div className="relative pl-10">
      <div className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border border-white/20 bg-white/10" />
      <div className="space-y-1">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-zinc-500">{company}</p>
        <h4 className="text-base font-semibold text-white">{title}</h4>
        <p className="text-sm text-zinc-500">{period}</p>
      </div>
    </div>
  );
}
