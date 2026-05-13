"use client";

import { useMemo, useState } from "react";
import { Bot, Send, ShieldCheck, UserRound } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function AiTutor({ dailyLimit, used }: { dailyLimit: number; used: number }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Ask me to explain a concept, review a thesis, quiz you, or walk through public market data. I’ll keep this educational."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [serverRemaining, setServerRemaining] = useState<number | null>(null);
  const optimisticRemaining = Math.max(dailyLimit - used - messages.filter((message) => message.role === "user").length, 0);
  const remaining = serverRemaining ?? optimisticRemaining;
  const disabled = loading || remaining <= 0;

  const status = useMemo(() => `${remaining} tutor messages remaining today`, [remaining]);

  async function sendMessage() {
    const trimmed = input.trim();

    if (!trimmed || disabled) {
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages })
      });
      const json = await response.json();

      if (typeof json.remaining === "number") {
        setServerRemaining(json.remaining);
      }

      setMessages([...nextMessages, { role: "assistant", content: json.message || "I could not answer that right now." }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "The tutor is offline locally, but here is the safe next step: frame your question as a concept, risk, or research checklist."
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="tutor" className="rounded-md border border-[#dfe4dc] bg-white">
      <div className="flex flex-col gap-3 border-b border-[#dfe4dc] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-[#17624f]">AI tutor</p>
          <h2 className="text-xl font-semibold">24/7 educational help</h2>
        </div>
        <span className="flex items-center gap-2 rounded-md bg-[#eef4ef] px-3 py-2 text-sm font-medium text-[#17624f]">
          <ShieldCheck size={16} />
          {status}
        </span>
      </div>
      <div className="max-h-[440px] space-y-3 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div key={`${message.role}-${index}`} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className={`flex max-w-[86%] gap-2 rounded-md p-3 ${message.role === "user" ? "bg-[#17211d] text-white" : "bg-[#f4f6f1] text-[#17211d]"}`}>
              {message.role === "assistant" ? <Bot className="mt-0.5 shrink-0" size={17} /> : <UserRound className="mt-0.5 shrink-0" size={17} />}
              <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-[#dfe4dc] p-4">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                void sendMessage();
              }
            }}
            placeholder="Ask about diversification, Form 4 filings, margin rules, crypto risk..."
            className="min-h-12 flex-1 resize-none rounded-md border border-[#cfd7ce] bg-white px-3 py-3 text-sm focus-ring"
          />
          <button
            onClick={sendMessage}
            disabled={disabled}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#17624f] text-white disabled:cursor-not-allowed disabled:bg-[#aeb8b2]"
            aria-label="Send message"
          >
            <Send size={18} />
          </button>
        </div>
        <p className="mt-2 text-xs text-[#68746f]">The tutor teaches research and risk frameworks. It does not provide personalized financial advice.</p>
      </div>
    </section>
  );
}
