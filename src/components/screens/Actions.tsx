"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { ACTIONS, STRINGS, fmtCurrency, type Action } from "@/lib/data";
import { Card } from "@/components/ui/Card";

type FilterId = "all" | "quick" | "high" | "done";

export function Actions() {
  const { lang, persona: personaId, showToast } = useAppStore();
  const actions = ACTIONS[personaId];
  const S = STRINGS[lang];

  const [filter, setFilter] = useState<FilterId>("all");
  const [done, setDone] = useState<Set<number>>(new Set());

  const totalSaving = actions
    .filter((a) => !done.has(a.id))
    .reduce((sum, a) => sum + a.impact, 0);

  const filtered = actions.filter((a) => {
    if (filter === "done") return done.has(a.id);
    if (done.has(a.id)) return false;
    if (filter === "quick") return a.diff === "easy";
    if (filter === "high") return a.impact >= 100;
    return true;
  });

  function toggleDone(id: number) {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        showToast(lang === "de" ? "Erledigt ✓" : "Done ✓");
      }
      return next;
    });
  }

  return (
    <div
      className="animate-fade"
      style={{ paddingBottom: 100, minHeight: "100dvh", background: "var(--bg-base)" }}
    >
      {/* Header */}
      <div style={{ padding: "56px 20px 16px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.5px", margin: "0 0 4px" }}>
          {S.actions.title}
        </h2>
        <div style={{ fontSize: 13, color: "var(--text-3)" }}>
          {S.actions.subtitle(
            actions.filter((a) => !done.has(a.id)).length,
            fmtCurrency(totalSaving, lang, { decimals: 0 })
          )}
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: "flex", gap: 8, padding: "0 16px 16px", overflowX: "auto" }}>
        {(["all", "quick", "high", "done"] as FilterId[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "7px 14px", borderRadius: 9999, border: "1px solid",
              borderColor: filter === f ? "var(--primary)" : "var(--border)",
              background: filter === f ? "var(--primary)" : "var(--bg-surface)",
              color: filter === f ? "var(--on-primary)" : "var(--text-2)",
              fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap",
              fontFamily: "inherit", transition: "all 150ms",
            }}
          >
            {S.actions.filters[f]}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: "0 16px" }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-3)", fontSize: 14 }}>
            {filter === "done"
              ? (lang === "de" ? "Noch nichts erledigt." : "Nothing completed yet.")
              : (lang === "de" ? "Keine passenden Aktionen." : "No matching actions.")}
          </div>
        )}

        {filtered.map((action) => (
          <ActionCard
            key={action.id}
            action={action}
            isDone={done.has(action.id)}
            onToggle={() => toggleDone(action.id)}
            lang={lang}
            S={S}
          />
        ))}

        {done.size > 0 && filter !== "done" && (
          <button
            onClick={() => setFilter("done")}
            style={{
              padding: "12px", borderRadius: 14,
              background: "var(--bg-surface)", border: "1px solid var(--border)",
              color: "var(--text-3)", fontSize: 13, cursor: "pointer",
              fontFamily: "inherit", textAlign: "center",
            }}
          >
            {S.actions.showCompleted(done.size)}
          </button>
        )}
      </div>
    </div>
  );
}

function ActionCard({ action, isDone, onToggle, lang, S }: {
  action: Action;
  isDone: boolean;
  onToggle: () => void;
  lang: "de" | "en";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  S: any;
}) {
  const priorityColor =
    action.priority === "critical" ? "var(--error)" :
    action.priority === "high" ? "var(--warning)" : "var(--accent)";

  const title = lang === "de" ? action.titleDe : action.titleEn;
  const why = lang === "de" ? action.whyDe : action.whyEn;

  return (
    <div
      style={{
        borderRadius: 16,
        background: "var(--bg-surface)",
        border: "1px solid var(--border)",
        overflow: "hidden",
        opacity: isDone ? 0.55 : 1,
        transition: "opacity 250ms",
      }}
    >
      {/* Priority stripe */}
      <div style={{ height: 3, background: priorityColor }} />

      <div style={{ padding: "14px 16px" }}>
        {/* Top row */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
          <div style={{ flex: 1 }}>
            {/* Priority badge */}
            <span style={{
              display: "inline-block",
              padding: "2px 8px", borderRadius: 4,
              background: `${priorityColor}18`,
              color: priorityColor,
              fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
              textTransform: "uppercase", marginBottom: 6,
            }}>
              {S.actions.priority[action.priority]}
            </span>
            {/* Title */}
            <div style={{
              fontSize: 15, fontWeight: 600, color: "var(--text)",
              textDecoration: isDone ? "line-through" : "none",
              lineHeight: 1.4,
            }}>
              {title}
            </div>
          </div>

          {/* Done checkbox */}
          <button
            onClick={onToggle}
            style={{
              width: 28, height: 28, borderRadius: 9999,
              border: `2px solid ${isDone ? "var(--success)" : "var(--border-strong)"}`,
              background: isDone ? "var(--success)" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", flexShrink: 0, marginTop: 2,
              transition: "all 200ms var(--ease-spring)",
            }}
          >
            {isDone && <Check size={14} color="#fff" strokeWidth={3} />}
          </button>
        </div>

        {/* Impact & difficulty */}
        <div style={{ display: "flex", gap: 8, marginTop: 10, alignItems: "center" }}>
          {action.impact > 0 ? (
            <span style={{
              fontSize: 12, fontWeight: 600, color: "var(--success)",
              background: "var(--success-bg)", padding: "3px 8px", borderRadius: 9999,
            }}>
              {S.actions.impact(fmtCurrency(action.impact, lang, { decimals: 0 }))}
            </span>
          ) : (
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>
              {S.actions.noImpact}
            </span>
          )}
          <span style={{
            fontSize: 11, color: "var(--text-3)",
            background: "var(--bg-sunken)", padding: "3px 8px", borderRadius: 9999,
          }}>
            {S.actions.diff[action.diff]}
          </span>
        </div>

        {/* Why */}
        <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 8, lineHeight: 1.5 }}>
          {why}
        </div>
      </div>
    </div>
  );
}
