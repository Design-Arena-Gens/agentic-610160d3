import { ReactNode } from 'react';

interface PlanSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function PlanSection({ title, description, children }: PlanSectionProps) {
  return (
    <section className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-cyan-500/10 backdrop-blur-lg">
      <div className="space-y-2">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {description ? (
          <p className="text-sm text-slate-300">{description}</p>
        ) : null}
      </div>
      <div className="space-y-3 text-sm text-slate-200">{children}</div>
    </section>
  );
}
