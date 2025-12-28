import { AgentConsole } from "@/components/AgentConsole";

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col items-center gap-12 px-6 py-16">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#0b70ff33,transparent_55%)]" />
      <header className="text-center space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-500/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-accent-100">
          Onsite Agent
        </span>
        <h1 className="text-4xl font-semibold md:text-5xl">
          Any question. Answered instantly.
        </h1>
        <p className="mx-auto max-w-2xl text-base text-white/70">
          This autonomous agent is tuned for delivery workstreams. Ask about deployments, tech stack, or blockers and get immediate, high-signal guidance without leaving the page.
        </p>
      </header>
      <AgentConsole />
      <footer className="w-full max-w-2xl text-sm text-white/40 text-center">
        Crafted for autonomous collaboration. Responses are heuristics-based and optimized for fast triage.
      </footer>
    </main>
  );
}
