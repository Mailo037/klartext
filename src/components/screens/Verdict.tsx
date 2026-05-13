"use client";

import { ChevronRight } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { PERSONAS, CATEGORIES, STRINGS, fmtCurrency } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { ScoreGauge } from "@/components/ui/ScoreGauge";

export function Verdict() {
  const { lang, persona: personaId, setTab, openChat } = useAppStore();
  const persona = PERSONAS[personaId];
  const cats = CATEGORIES[personaId];
  const S = STRINGS[lang];

  const verdict = lang === "de" ? persona.verdictDe : persona.verdictEn;

  const verdictColor =
    persona.severity === "ok" ? "var(--success)" :
    persona.severity === "fair" ? "var(--warning)" : "var(--error)";

  const severityLabel = S.verdict.severity[persona.severity];

  return (
    <div
      className="animate-fade"
      style={{ paddingBottom: 100, minHeight: "100dvh", background: "var(--bg-base)" }}
    >
      {/* Header */}
      <div style={{ padding: "56px 20px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", color: "var(--text-3)", textTransform: "uppercase", marginBottom: 8 }}>
          {S.verdict.eyebrow}
        </div>
        <div style={{ fontSize: 13, color: "var(--text-3)" }}>
          {S.verdict.asOf(new Date().toLocaleDateString(lang === "de" ? "de-DE" : "en-US", { month: "long", year: "numeric" }))}
        </div>
      </div>

      {/* Score Hero */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 24, position: "relative" }}>
        <div style={{ position: "relative" }}>
          <ScoreGauge score={persona.score} size={180} />
        </div>
      </div>

      {/* Severity badge */}
      <div style={{ textAlign: "center", marginBottom: 8 }}>
        <span style={{
          display: "inline-block",
          padding: "4px 14px", borderRadius: 9999,
          background: `${verdictColor}20`,
          color: verdictColor,
          fontSize: 12, fontWeight: 700, letterSpacing: "0.04em",
        }}>
          {severityLabel}
        </span>
      </div>

      {/* Verdict headline */}
      <div style={{ padding: "0 24px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.5px", lineHeight: 1.3, margin: 0 }}>
          {verdict.headline}
        </h1>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "0 16px" }}>

        {/* Verdict paragraphs */}
        <Card style={{ padding: 18, display: "flex", flexDirection: "column", gap: 14 }}>
          {verdict.paragraphs.map((p, i) => (
            <p key={i} style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: i === 0 ? "var(--text)" : "var(--text-2)" }}>
              {p}
            </p>
          ))}
        </Card>

        {/* Numbers behind */}
        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginTop: 4 }}>
          {S.verdict.numbersBehind}
        </div>
        <Card style={{ overflow: "hidden" }}>
          {cats.map((cat, i) => {
            const overBy = cat.amount - cat.budget;
            const statusColor =
              cat.status === "over" ? "var(--error)" :
              cat.status === "warn" ? "var(--warning)" : "var(--success)";
            const statusLabel =
              cat.status === "over"
                ? `⚠ ${lang === "de" ? "Überschritten" : "Over"} ${fmtCurrency(overBy, lang, { decimals: 0 })}`
                : cat.status === "warn"
                ? `↑ ${lang === "de" ? "Beobachten" : "Watch this"}`
                : `✓ ${lang === "de" ? "Im Rahmen" : "On track"}`;

            return (
              <div key={cat.id}>
                {i > 0 && <div style={{ height: 1, background: "var(--border)", margin: "0 16px" }} />}
                <div
                  className="pressable"
                  onClick={() => openChat(lang === "de" ? `Erkläre mir meine ${cat.de}-Ausgaben` : `Explain my ${cat.en} spending`)}
                  style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>
                      {lang === "de" ? cat.de : cat.en}
                    </div>
                    <div style={{ fontSize: 12, color: statusColor, marginTop: 2, fontWeight: 500 }}>
                      {statusLabel}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: cat.status === "over" ? "var(--error)" : "var(--text)" }}>
                      {fmtCurrency(cat.amount, lang, { decimals: 0 })}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>
                      {S.verdict.vs} {fmtCurrency(cat.budget, lang, { decimals: 0 })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </Card>

        {/* Benchmark callout */}
        <Card
          style={{ padding: 16, borderLeft: "3px solid var(--accent)", background: "var(--bg-surface)" }}
        >
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 6 }}>
            {S.verdict.bench}
          </div>
          <p style={{ margin: 0, fontSize: 13, color: "var(--text-2)", lineHeight: 1.55 }}>
            {S.verdict.benchBody(
              fmtCurrency(248, lang, { decimals: 0 }),
              fmtCurrency(cats.find((c) => c.id === "dining")?.amount ?? 0, lang, { decimals: 0 }),
              lang === "de" ? "Restaurants & Lieferung" : "dining & delivery"
            )}
          </p>
        </Card>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={() => setTab("actions")}
            style={{
              flex: 1, padding: "14px", borderRadius: 14,
              background: "var(--primary)", color: "var(--on-primary)",
              border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {S.verdict.seeActions}
          </button>
          <button
            onClick={() => setTab("settings")}
            style={{
              flex: 1, padding: "14px", borderRadius: 14,
              background: "var(--bg-surface)", color: "var(--text)",
              border: "1px solid var(--border)", fontSize: 14, fontWeight: 600, cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {S.verdict.adjustGoals}
          </button>
        </div>

      </div>
    </div>
  );
}
