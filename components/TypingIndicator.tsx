import clsx from "clsx";

export function TypingIndicator({ visible }: { visible: boolean }) {
  if (!visible) return null;

  return (
    <div
      className={clsx(
        "flex items-center gap-2 text-sm text-white/60",
        "bg-surface/70 border border-white/10",
        "rounded-full px-4 py-2 w-max"
      )}
    >
      <span className="flex items-center gap-1">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-300 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-200" />
        </span>
        Agent is thinking
      </span>
      <span className="flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:120ms]" />
        <span className="h-1.5 w-1.5 rounded-full bg-white/40 animate-bounce [animation-delay:240ms]" />
      </span>
    </div>
  );
}
