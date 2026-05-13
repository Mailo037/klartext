"use client";

import { useEffect, useRef, useState } from "react";
import { X, Send, Mic, MicOff, MessageCircle } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";

interface Message {
  role: "user" | "ai";
  text: string;
  id: number;
}

const SAMPLE_RESPONSES: Record<string, string[]> = {
  de: [
    "Gute Frage. Schau dir deine Restaurantausgaben an — die liegen 67% über deinem Durchschnitt. Das ist der größte Hebel.",
    "Dein Sparquote von 18% reicht nicht für dein Wohnungsziel. Du brauchst 24%. Die Lücke ist 340 €/Monat.",
    "3 Abos laufen seit 60 Tagen ohne Nutzung. Kündige sie — das spart 67 €/Monat ohne Einschränkung.",
    "Deine Fixkosten sind solide. Das Problem ist variabel. Fokussiere dich auf Restaurants und impulsives Shopping.",
  ],
  en: [
    "Good question. Look at your restaurant spending — it's 67% above your average. That's the biggest lever.",
    "Your savings rate of 18% isn't enough for your apartment goal. You need 24%. The gap is €340/month.",
    "3 subscriptions have been unused for 60 days. Cancel them — saves €67/month with no lifestyle impact.",
    "Your fixed costs are solid. The problem is variable. Focus on dining and impulse shopping.",
  ],
};

export function ChatSheet() {
  const { chatOpen, chatPrompt, chatVoice, closeChat, lang } = useAppStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [recording, setRecording] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const responses = SAMPLE_RESPONSES[lang];

  useEffect(() => {
    if (chatOpen && chatPrompt) {
      setMessages([{ role: "user", text: chatPrompt, id: Date.now() }]);
      setVoiceMode(chatVoice);
      simulateReply();
    } else if (chatOpen) {
      setMessages([]);
      setVoiceMode(chatVoice);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chatOpen, chatPrompt]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  function simulateReply() {
    setThinking(true);
    setTimeout(() => {
      const reply = responses[Math.floor(Math.random() * responses.length)];
      setThinking(false);
      setMessages((prev) => [...prev, { role: "ai", text: reply, id: Date.now() }]);
    }, 1200);
  }

  function handleSend() {
    const text = input.trim();
    if (!text) return;
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text, id: Date.now() }]);
    simulateReply();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (!chatOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeChat}
        style={{
          position: "fixed", inset: 0, zIndex: 50,
          background: "var(--overlay)",
          backdropFilter: "blur(4px)",
        }}
      />
      {/* Sheet */}
      <div
        style={{
          position: "fixed",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "min(100%, 430px)",
          maxHeight: "75dvh",
          zIndex: 51,
          background: "var(--bg-surface)",
          borderRadius: "24px 24px 0 0",
          borderTop: "1px solid var(--border-strong)",
          display: "flex",
          flexDirection: "column",
          animation: "kt-slide-up 280ms cubic-bezier(0.0,0,0.2,1)",
        }}
      >
        {/* Handle */}
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 10 }}>
          <div style={{ width: 40, height: 4, borderRadius: 9999, background: "var(--border-strong)" }} />
        </div>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", padding: "12px 16px 8px", gap: 8 }}>
          <div
            style={{
              width: 32, height: 32, borderRadius: 9999,
              background: "var(--primary)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}
          >
            <MessageCircle size={16} color="var(--on-primary)" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
              {lang === "de" ? "Klartext Berater" : "Klartext Advisor"}
            </div>
            <div style={{ fontSize: 11, color: "var(--text-3)" }}>
              {lang === "de" ? "Dein persönlicher Finanzberater" : "Your personal finance advisor"}
            </div>
          </div>
          <button
            onClick={() => setVoiceMode(!voiceMode)}
            style={{
              padding: "6px", borderRadius: 9999, border: "none", cursor: "pointer",
              background: voiceMode ? "var(--primary)" : "var(--bg-sunken)",
              color: voiceMode ? "var(--on-primary)" : "var(--text-2)",
              transition: "all 150ms",
            }}
          >
            <Mic size={16} />
          </button>
          <button
            onClick={closeChat}
            style={{
              padding: "6px", borderRadius: 9999, border: "none", cursor: "pointer",
              background: "var(--bg-sunken)", color: "var(--text-2)",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Messages */}
        <div
          style={{
            flex: 1, overflowY: "auto", padding: "8px 16px",
            display: "flex", flexDirection: "column", gap: 10,
          }}
        >
          {messages.length === 0 && (
            <div style={{ textAlign: "center", padding: "24px 0", color: "var(--text-3)", fontSize: 13 }}>
              {lang === "de"
                ? "Stell mir eine Frage zu deinen Finanzen."
                : "Ask me anything about your finances."}
            </div>
          )}
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                display: "flex",
                justifyContent: m.role === "user" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                  background: m.role === "user" ? "var(--primary)" : "var(--bg-raised)",
                  color: m.role === "user" ? "var(--on-primary)" : "var(--text)",
                  fontSize: 14,
                  lineHeight: 1.5,
                  border: m.role === "ai" ? "1px solid var(--border)" : "none",
                }}
              >
                {m.text}
              </div>
            </div>
          ))}
          {thinking && (
            <div style={{ display: "flex" }}>
              <div
                style={{
                  padding: "10px 14px",
                  borderRadius: "18px 18px 18px 4px",
                  background: "var(--bg-raised)",
                  border: "1px solid var(--border)",
                  display: "flex",
                  gap: 4,
                }}
              >
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    style={{
                      width: 6, height: 6, borderRadius: 9999,
                      background: "var(--text-3)",
                      animation: `kt-pulse-ring 1s ${i * 0.15}s ease-in-out infinite`,
                      display: "inline-block",
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        {!voiceMode ? (
          <div
            style={{
              padding: "8px 12px 20px",
              display: "flex",
              gap: 8,
              alignItems: "center",
              borderTop: "1px solid var(--border)",
            }}
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={lang === "de" ? "Frag mich was …" : "Ask me something …"}
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: 9999,
                border: "1px solid var(--border-strong)",
                background: "var(--bg-sunken)",
                color: "var(--text)",
                fontSize: 14,
                outline: "none",
                fontFamily: "inherit",
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{
                width: 40, height: 40, borderRadius: 9999,
                background: input.trim() ? "var(--primary)" : "var(--bg-sunken)",
                color: input.trim() ? "var(--on-primary)" : "var(--text-3)",
                border: "none", cursor: input.trim() ? "pointer" : "default",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 150ms",
              }}
            >
              <Send size={16} />
            </button>
          </div>
        ) : (
          <div style={{ padding: "16px", display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <button
              onMouseDown={() => setRecording(true)}
              onMouseUp={() => { setRecording(false); simulateReply(); }}
              onTouchStart={() => setRecording(true)}
              onTouchEnd={() => { setRecording(false); simulateReply(); }}
              style={{
                width: 72, height: 72, borderRadius: 9999, border: "none", cursor: "pointer",
                background: recording ? "var(--error)" : "var(--primary)",
                color: recording ? "#fff" : "var(--on-primary)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: recording
                  ? "0 0 0 16px var(--error-bg)"
                  : "0 0 0 8px var(--primary-subtle)",
                transition: "all 200ms var(--ease-spring)",
              }}
            >
              {recording ? <MicOff size={28} /> : <Mic size={28} />}
            </button>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>
              {recording
                ? (lang === "de" ? "Loslassen zum Senden" : "Release to send")
                : (lang === "de" ? "Halten zum Sprechen" : "Hold to speak")}
            </span>
            <button
              onClick={() => setVoiceMode(false)}
              style={{
                padding: "6px 16px", borderRadius: 9999, border: "1px solid var(--border)",
                background: "transparent", color: "var(--text-2)", fontSize: 13, cursor: "pointer",
              }}
            >
              {lang === "de" ? "Zur Texteingabe wechseln" : "Switch to text"}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
