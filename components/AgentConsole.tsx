"use client";

import { useMemo, useState } from "react";
import { ChatBubble } from "@/components/ChatBubble";
import { FollowUpPills } from "@/components/FollowUpPills";
import { ReferenceList } from "@/components/ReferenceList";
import { TypingIndicator } from "@/components/TypingIndicator";

type Role = "user" | "agent";

type Message = {
  id: string;
  role: Role;
  content: string;
  references?: string[];
  followUps?: string[];
  confidence?: string;
  timestamp: string;
};

const introMessage: Message = {
  id: "intro",
  role: "agent",
  content:
    "I'm the on-call agent. Drop any question—deployment, tooling, or workflow—and I'll respond instantly.",
  followUps: [
    "How do I ship to production?",
    "What's the stack here?",
    "I'm seeing an error, what now?",
  ],
  timestamp: new Date().toISOString(),
};

export function AgentConsole() {
  const [messages, setMessages] = useState<Message[]>([introMessage]);
  const [question, setQuestion] = useState("What's the stack powering this app?");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const transcript = useMemo(() => messages, [messages]);

  const handleAsk = async (value: string) => {
    if (!value.trim() || loading) return;

    const userMessage: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      content: value.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);
    setLoading(true);
    setQuestion("");

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: value.trim() }),
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error ?? "Failed to fetch agent response");
      }

      const payload = (await response.json()) as {
        response: {
          answer: string;
          references: string[];
          followUps: string[];
          confidence: string;
        };
        timestamp: string;
      };

      const agentMessage: Message = {
        id: `${Date.now()}-agent`,
        role: "agent",
        content: payload.response.answer,
        references: payload.response.references,
        followUps: payload.response.followUps,
        confidence: payload.response.confidence,
        timestamp: payload.timestamp,
      };

      setMessages((prev) => [...prev, agentMessage]);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Agent failed unexpectedly");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <section className="flex w-full flex-col items-center gap-4">
        {transcript.map((message) => (
          <ChatBubble
            key={message.id}
            role={message.role}
            headline={message.role === "agent" ? message.confidence?.toUpperCase() : undefined}
            meta={new Intl.DateTimeFormat("en", {
              hour: "numeric",
              minute: "2-digit",
            }).format(new Date(message.timestamp))}
          >
            <p>{message.content}</p>
            {message.references ? (
              <ReferenceList references={message.references} />
            ) : null}
            {message.followUps ? (
              <FollowUpPills
                options={message.followUps}
                onSelect={handleAsk}
                disabled={loading}
              />
            ) : null}
          </ChatBubble>
        ))}
      </section>

      <TypingIndicator visible={loading} />

      {error ? (
        <div className="w-full max-w-2xl rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <form
        className="w-full max-w-2xl rounded-2xl bg-surface border border-white/10 p-4 flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          handleAsk(question);
        }}
      >
        <label htmlFor="question" className="text-sm text-white/70">
          Ask something and the agent will answer instantly
        </label>
        <textarea
          id="question"
          name="question"
          rows={3}
          placeholder="e.g. How do I deploy this to production?"
          className="rounded-xl bg-background/60 border border-white/10 px-4 py-3 text-base text-white/90 resize-none"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/50">
            Agent replies in milliseconds. No rate limits while testing.
          </span>
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-accent-400 disabled:opacity-40"
          >
            {loading ? "Sending..." : "Ask Agent"}
          </button>
        </div>
      </form>
    </div>
  );
}
