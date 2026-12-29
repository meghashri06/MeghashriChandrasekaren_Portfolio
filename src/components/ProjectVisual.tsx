import {
  BellRing,
  CheckSquare,
  Compass,
  MapPin,
  ShieldAlert,
  Smartphone,
  Wifi,
} from 'lucide-react';
import type { ProjectVisualType } from '../data/projects';

interface ProjectVisualProps {
  type: ProjectVisualType;
}

export function ProjectVisual({ type }: ProjectVisualProps) {
  if (type === 'vyntra') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1b3b] via-[#10254a] to-[#0a223a] p-5">
        <div
          aria-hidden="true"
          className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-cyan-400/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-violet-500/20 blur-2xl"
        />
        <div className="relative w-full max-w-[18.5rem] rounded-xl border border-cyan-400/30 bg-[#0a1329]/90 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-700/70 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-cyan-500/30 to-blue-500/30 text-cyan-300">
                <Compass className="h-3.5 w-3.5" />
              </span>
              <span className="font-display text-xs font-bold text-white">
                Vyntra Planner
              </span>
            </div>
            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
              Route View
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-blue-400/25 bg-blue-500/10 p-2.5">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" />
              <p className="mt-1.5 text-[11px] font-semibold text-white">Destination</p>
              <p className="text-[10px] text-slate-300">Curated Itinerary</p>
            </div>
            <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 p-2.5">
              <Compass className="h-3.5 w-3.5 text-violet-300" />
              <p className="mt-1.5 text-[11px] font-semibold text-white">Smart Plan</p>
              <p className="text-[10px] text-slate-300">Day-by-Day Flow</p>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span className="font-mono text-[10px] text-cyan-100">
                Intelligent Travel Experience
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'auraring') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1138] via-[#131636] to-[#0c1a34] p-5">
        <div
          aria-hidden="true"
          className="absolute h-48 w-48 rounded-full bg-violet-500/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-6 bottom-2 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl"
        />
        <div className="relative flex flex-col items-center">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <div className="absolute inset-0 animate-pulse rounded-full border-2 border-violet-400/40" />
            <div className="h-20 w-20 rounded-full border-[7px] border-slate-200/90 bg-gradient-to-tr from-violet-900/70 via-[#0d1228] to-cyan-800/50 shadow-[0_0_38px_rgba(139,92,246,0.55)]" />
            <div className="absolute top-2.5 h-2 w-6 rounded-full bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-500/20 px-2.5 py-0.5 font-mono text-[10px] text-violet-100">
              <Wifi className="h-2.5 w-2.5" /> ESP32 Concept
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/40 bg-rose-500/20 px-2.5 py-0.5 font-mono text-[10px] text-rose-100">
              <BellRing className="h-2.5 w-2.5" /> SOS Concept
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mysafe') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#27112c] via-[#171333] to-[#0e1730] p-5">
        <div
          aria-hidden="true"
          className="absolute -bottom-8 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-rose-500/25 blur-2xl"
        />
        <div className="relative w-44 rounded-2xl border border-rose-400/30 bg-[#0b1024]/95 p-3 shadow-2xl">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-slate-600" />
          <div className="flex items-center justify-between text-[10px] text-slate-300">
            <span className="flex items-center gap-1 font-display font-semibold text-white">
              <Smartphone className="h-3 w-3 text-rose-400" />
              MySafe
            </span>
            <span className="text-emerald-300">Concept UI</span>
          </div>

          <div className="my-3 flex flex-col items-center justify-center rounded-xl border border-rose-400/35 bg-gradient-to-b from-rose-500/20 to-violet-500/15 py-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-violet-600 text-white shadow-lg shadow-rose-500/40">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <span className="mt-1.5 font-display text-[11px] font-bold tracking-wider text-rose-100">
              SOS ASSIST
            </span>
          </div>

          <div className="grid grid-cols-2 gap-1.5 text-center font-mono text-[9px] text-slate-200">
            <div className="rounded-md border border-slate-700/70 bg-slate-900/90 py-1">
              Quick Help
            </div>
            <div className="rounded-md border border-slate-700/70 bg-slate-900/90 py-1">
              Alert Flow
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b1d33] via-[#101c3a] to-[#111535] p-5">
      <div
        aria-hidden="true"
        className="absolute -top-10 left-10 h-36 w-36 rounded-full bg-emerald-400/20 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-4 bottom-2 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl"
      />
      <div className="relative w-full max-w-[18.5rem] rounded-xl border border-emerald-400/25 bg-[#0a1328]/95 p-3.5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-700/70 pb-2">
          <div className="flex items-center gap-2">
            <CheckSquare className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-display text-xs font-bold text-white">
              Attendance UI
            </span>
          </div>
          <span className="rounded-md border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
            Automated Log
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5 font-mono text-[10px]">
          {[
            { name: 'Record #01', status: 'Present', ok: true },
            { name: 'Record #02', status: 'Present', ok: true },
            { name: 'Record #03', status: 'Pending', ok: false },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-md border border-slate-700/60 bg-slate-900/80 px-2.5 py-1.5"
            >
              <span className="text-slate-200">{row.name}</span>
              <span className={row.ok ? 'text-emerald-300' : 'text-amber-300'}>
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
