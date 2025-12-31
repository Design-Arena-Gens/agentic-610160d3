'use client';

import { useState, useTransition } from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import { PlanSection } from '@/components/section';
import type { GeneratedPlan } from '@/lib/generator';

export default function Home() {
  const [toolName, setToolName] = useState('Flux Vision Studio');
  const [plan, setPlan] = useState<GeneratedPlan | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const value = (formData.get('toolName') as string).trim();

    if (!value) {
      setError('Give me the AI tool name so I can architect the reel.');
      return;
    }

    startTransition(async () => {
      try {
        const response = await fetch('/api/generate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ toolName: value })
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error ?? 'Failed to build playbook.');
        }

        const data = (await response.json()) as GeneratedPlan;
        setPlan(data);
        setToolName(value);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unexpected error.');
      }
    });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-16">
      <header className="space-y-6 text-center">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-cyan-100">
          <Sparkles className="h-4 w-4" />
          Design Arena Agentic Stack
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-bold text-white sm:text-5xl">
            AI Viral Video Architect
          </h1>
          <p className="text-base text-slate-300 sm:text-lg">
            Drop the AI tool name and receive a production-ready, 4-phase reel workflow the moment the idea hits.
          </p>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="mx-auto flex w-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
      >
        <label htmlFor="toolName" className="text-sm font-medium text-slate-200">
          AI tool you want to feature
        </label>
        <input
          id="toolName"
          name="toolName"
          defaultValue={toolName}
          placeholder="e.g. Nova Prompt Director"
          className="w-full rounded-2xl border border-white/20 bg-black/20 px-4 py-3 text-base text-white transition focus:border-cyan-400"
        />
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:from-cyan-400 hover:to-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Architecting...
            </>
          ) : (
            'Generate reel blueprint'
          )}
        </button>
      </form>

      {plan ? <PlanOutput plan={plan} /> : <EmptyState />}
    </main>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-dashed border-white/10 bg-white/5 p-10 text-center text-slate-300">
      <p className="text-base">
        The blueprint will drop here. Expect hook scripting, hyper-real visuals, lip-sync instructions, and an automation flow mapped to Design Arena nodes.
      </p>
    </div>
  );
}

function PlanOutput({ plan }: { plan: GeneratedPlan }) {
  return (
    <div className="space-y-10">
      <PlanSection title="Strategic Overview" description={plan.summary}>
        <dl className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <dt className="text-xs uppercase tracking-wide text-slate-400">Tool</dt>
            <dd className="text-lg font-semibold text-white">{plan.toolName}</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <dt className="text-xs uppercase tracking-wide text-slate-400">Duration</dt>
            <dd className="text-lg font-semibold text-white">{plan.script.totalDuration}</dd>
          </div>
        </dl>
        <div>
          <h3 className="text-sm font-semibold text-cyan-200">Performance Notes</h3>
          <ul className="mt-2 space-y-2 text-sm text-slate-200">
            {plan.script.performanceNotes.map((note) => (
              <li key={note} className="rounded-xl border border-white/10 bg-black/20 p-3">
                {note}
              </li>
            ))}
          </ul>
        </div>
      </PlanSection>

      <PlanSection title="Phase 1 · Strategic Scripting" description="Hook to CTA mapped beat-by-beat.">
        <div className="space-y-3">
          {plan.script.beats.map((beat) => (
            <div
              key={beat.label}
              className="rounded-2xl border border-cyan-400/20 bg-black/30 p-4"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-sm font-semibold text-cyan-200">{beat.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {beat.timeframe}
                </span>
              </div>
              <p className="mt-3 text-base font-semibold text-white">{beat.line}</p>
              <p className="mt-2 text-sm text-slate-300">{beat.direction}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <h3 className="text-sm font-semibold text-cyan-200">Full Script Read</h3>
          <p className="mt-2 text-sm text-slate-200">{plan.script.fullRead}</p>
        </div>
      </PlanSection>

      <PlanSection title="Phase 2 · Hyper-Realistic Generation" description="Visual persona + audio blueprint for Design Arena rendering stack.">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <h3 className="text-sm font-semibold text-cyan-200">Visual Persona Prompt</h3>
          <p className="mt-2 text-sm text-slate-200">{plan.persona.prompt}</p>
          <p className="mt-3 text-xs uppercase tracking-wide text-slate-400">Fallback</p>
          <p className="mt-1 text-sm text-slate-300">{plan.persona.altPrompt}</p>
          <p className="mt-3 text-sm text-slate-300">{plan.persona.guidance}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4 space-y-3">
          <h3 className="text-sm font-semibold text-cyan-200">Voice & Sync</h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {plan.audioPlan.voiceSettings.map((setting) => (
              <li key={setting}>{setting}</li>
            ))}
          </ul>
          <p className="text-sm text-slate-200">{plan.audioPlan.scriptHandOff}</p>
          <ul className="space-y-2 text-sm text-slate-200">
            {plan.audioPlan.mixingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </PlanSection>

      <PlanSection title="Phase 3 · Viral Post-Production" description="Overlay playbook, retention edits, and music direction.">
        <ul className="space-y-3 text-sm text-slate-200">
          {plan.postProduction.overlays.map((overlay) => (
            <li key={overlay} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              {overlay}
            </li>
          ))}
          {plan.postProduction.motionDesign.map((item) => (
            <li key={item} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              {item}
            </li>
          ))}
          <li className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <span className="text-sm font-semibold text-cyan-200">Music Direction · </span>
            {plan.postProduction.music}
          </li>
        </ul>
      </PlanSection>

      <PlanSection title="Phase 4 · Automated Distribution" description="Caption, metadata, and scheduling automation">
        <div className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <h3 className="text-sm font-semibold text-cyan-200">Caption Copy</h3>
            <p className="mt-2 text-sm text-slate-200">{plan.distribution.caption}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <h3 className="text-sm font-semibold text-cyan-200">Hashtag Stack</h3>
            <p className="mt-2 text-sm text-slate-200">
              {plan.distribution.hashtags.map((tag) => ` ${tag}`).join(' · ')}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <h3 className="text-sm font-semibold text-cyan-200">Metadata Checklist</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-200">
              {plan.distribution.metadata.map((meta) => (
                <li key={meta}>• {meta}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
            <h3 className="text-sm font-semibold text-cyan-200">Automation Move</h3>
            <p className="mt-2 text-sm text-slate-200">{plan.distribution.automation}</p>
          </div>
        </div>
      </PlanSection>

      <PlanSection title="Design Arena Flow" description="Node-by-node orchestration for hands-free execution.">
        <ol className="space-y-3 text-sm text-slate-200">
          {plan.automationFlow.map((node) => (
            <li key={node.title} className="rounded-2xl border border-white/10 bg-black/20 p-4">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-sm font-semibold text-cyan-200">{node.title}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {node.handoff}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-200">{node.description}</p>
            </li>
          ))}
        </ol>
      </PlanSection>
    </div>
  );
}
