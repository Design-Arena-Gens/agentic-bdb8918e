import { ReactNode } from "react";
import clsx from "clsx";

export type ChatBubbleProps = {
  role: "user" | "agent" | "system";
  headline?: string;
  children: ReactNode;
  meta?: ReactNode;
};

const roleStyles: Record<ChatBubbleProps["role"], string> = {
  user: "bg-surface/60 border border-white/10",
  agent: "bg-surface border border-accent-500/40 shadow-glow",
  system: "bg-surface/50 border border-white/5",
};

const badgeText: Record<ChatBubbleProps["role"], string> = {
  user: "You",
  agent: "Agent",
  system: "System",
};

export function ChatBubble({ role, headline, children, meta }: ChatBubbleProps) {
  return (
    <article
      className={clsx(
        "rounded-2xl px-5 py-4 w-full max-w-2xl",
        "backdrop-blur-sm transition-transform transform",
        "hover:translate-y-[-1px] hover:border-white/20",
        roleStyles[role]
      )}
    >
      <header className="flex items-center gap-3 mb-3 text-sm uppercase tracking-wider text-white/70">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent-400 animate-pulse" />
          {badgeText[role]}
        </span>
        {headline ? (
          <span className="text-white/40">• {headline}</span>
        ) : null}
        {meta ? <span className="ml-auto text-white/40">{meta}</span> : null}
      </header>
      <div className="text-base leading-relaxed text-white/90">{children}</div>
    </article>
  );
}
