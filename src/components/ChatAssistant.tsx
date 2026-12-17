"use client";

import { useRef, useState } from "react";
import { answerQuestion, QUICK_QUESTIONS } from "@/lib/assistant";
import { agency, waLink, type Sector } from "@/data/site";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

/**
 * Kasana chat assistant — floating button stacked above the WhatsApp
 * button. Rule-based answers from the site's own sector data
 * (src/lib/assistant.ts); no API call, no API key, no cost.
 */
export default function ChatAssistant({ sectors }: { sectors?: Sector[] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Assalam o Alaikum! I'm the Kasana Real Estate assistant. Ask me any DHA Gujranwala sector price (for example \"5 Marla in Sector A\"), tell me your budget, or ask how buying a plot works.",
    },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  function ask(text: string) {
    const q = text.trim();
    if (!q) return;
    setMessages((m) => [...m, { role: "user", text: q }, { role: "assistant", text: answerQuestion(q, sectors) }]);
    setInput("");
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-40 right-5 z-50 flex h-[min(480px,calc(100dvh-11rem))] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-gold-500/40 bg-white shadow-2xl">
          <div className="bg-ink px-4 py-3 text-white">
            <p className="font-bold">Kasana Real Estate Assistant</p>
            <p className="text-xs text-gold-300">
              DHA Gujranwala prices &amp; guidance · WhatsApp {agency.phoneDisplay}
            </p>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`whitespace-pre-line rounded-xl px-3 py-2 ${
                  m.role === "user" ? "ml-8 bg-ink text-gold-100" : "mr-8 bg-cream text-neutral-800"
                }`}
              >
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <div className="border-t border-gold-500/20 px-3 py-2">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.slice(0, 3).map((q) => (
                <button
                  key={q}
                  onClick={() => ask(q)}
                  className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-gold-700 hover:bg-gold-200"
                >
                  {q}
                </button>
              ))}
            </div>
            <div className="mt-2 flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && ask(input)}
                placeholder="Ask about a sector, size or price…"
                className="min-w-0 flex-1 rounded-lg border border-neutral-300 px-3 py-2 text-sm"
                aria-label="Ask the Kasana assistant"
              />
              <button
                onClick={() => ask(input)}
                className="rounded-lg bg-gold-500 px-4 py-2 text-sm font-bold text-ink hover:bg-gold-400"
              >
                Send
              </button>
            </div>
            <p className="mt-2 text-[11px] text-neutral-500">
              Prices are indicative — confirm the live rate on{" "}
              <a
                className="font-semibold text-gold-700 underline"
                href={waLink("Assalam o Alaikum, I want information about DHA Gujranwala plots.")}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {agency.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="fixed bottom-24 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-2xl text-gold-400 shadow-xl ring-2 ring-gold-500/70 transition hover:scale-105"
      >
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}
