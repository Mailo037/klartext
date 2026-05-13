"use client";

import { Bell, ChevronRight, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip,
  PieChart, Pie, Cell,
} from "recharts";
import { useAppStore } from "@/store/useAppStore";
import { PERSONAS, CATEGORIES, ACTIONS, STRINGS, fmtCurrency, fmtCompact, type Lang } from "@/lib/data";
import { Card } from "@/components/ui/Card";
import { InlineScoreGauge } from "@/components/ui/ScoreGauge";

function greeting(lang: Lang) {
  const h = new Date().getHours();
  const S = STRINGS[lang].greeting;
  if (h < 12) return S.morning;
  if (h < 18) return S.day;
  return S.evening;
}

const MONTHS_CHART = [
  { month: "Okt", income: 3780, spending: 3420 },
  { month: "Nov", income: 3920, spending: 3650 },
  { month: "Dez", income: 3920, spending: 3890 },
  { month: "Jan", income: 3920, spending: 3100 },
  { month: "Feb", income: 3920, spending: 3210 },
  { month: "Mär", income: 3920, spending: 3380 },
];

const RECENT_TX = [
  { merchant: "Edeka", cat: "Lebensmittel", amount: -42.8, date: "Heute" },
  { merchant: "Lieferando", cat: "Restaurants", amount: -28.5, date: "Heute" },
  { merchant: "Gehalt", cat: "Einnahmen", amount: 3920, date: "01. Mai" },
  { merchant: "Netflix", cat: "Abos", amount: -17.99, date: "01. Mai" },
  { merchant: "DB Ticket", cat: "Mobilität", amount: -38.4, date: "29. Apr" },
];

export function Dashboard() {
  const { lang, persona: personaId, setTab, openChat, togglePrivacy, privacyMode, showToast } = useAppStore();
  const persona = PERSONAS[personaId];
  const cats = CATEGORIES[personaId];
  const actions = ACTIONS[personaId];
  const S = STRINGS[lang];

  const saved = persona.income - persona.spending;
  const savedPct = Math.round((saved / persona.income) * 100);

  const donutData = [
    { name: "Ausgaben", value: persona.spending, color: "var(--error)" },
    { name: "Gespart", value: Math.max(saved, 0), color: "var(--success)" },
  ];

  const verdictColor =
    persona.severity === "ok" ? "var(--success)" :
    persona.severity === "fair" ? "var(--warning)" : "var(--error)";

  const fmt = (n: number) =>
    privacyMode ? "● ● ●" : fmtCurrency(n, lang, { decimals: 0 });

  return (
    <div
      className="animate-fade"
      style={{ paddingBottom: 100, minHeight: "100dvh", background: "var(--bg-base)" }}
    >
      {/* Header */}
      <div style={{ padding: "56px 20px 8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.4px" }}>
            {greeting(lang)}, {persona.name}
          </div>
          <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>
            {new Date().toLocaleDateString(lang === "de" ? "de-DE" : "en-US", { weekday: "long", day: "numeric", month: "long" })}
          </div>
        </div>
        <button
          style={{ width: 38, height: 38, borderRadius: 9999, background: "var(--bg-surface)", border: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}
        >
          <Bell size={18} color="var(--text-2)" />
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "0 16px" }}>

        {/* Balance Card */}
        <Card
          pressable
          onClick={() => { togglePrivacy(); showToast(lang === "de" ? (privacyMode ? "Zahlen sichtbar" : "Zahlen verborgen") : (privacyMode ? "Numbers shown" : "Numbers hidden")); }}
          style={{ padding: 20 }}
        >
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", color: "var(--text-3)", textTransform: "uppercase" }}>
            {S.home.availableBalance}
          </div>
          <div style={{ fontSize: 36, fontWeight: 700, color: "var(--text)", letterSpacing: "-1px", margin: "4px 0", lineHeight: 1.1 }}>
            {fmt(persona.balance)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: "var(--success)", background: "var(--success-bg)", padding: "2px 8px", borderRadius: 9999, fontWeight: 600 }}>
              +2.1% {S.home.vsLastMonth}
            </span>
            <span style={{ fontSize: 12, color: "var(--text-3)" }}>
              {S.home.acrossAccounts(persona.accounts)}
            </span>
          </div>
        </Card>

        {/* Verdict Banner */}
        <div
          className="pressable"
          onClick={() => setTab("verdict")}
          style={{
            borderRadius: 20,
            background: "linear-gradient(135deg, #1A1D24 0%, #0F1218 100%)",
            border: `1px solid ${verdictColor}30`,
            padding: "16px 18px",
            boxShadow: `0 0 0 1px ${verdictColor}20, 0 8px 32px rgba(0,0,0,0.3)`,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* left accent stripe */}
          <div style={{
            position: "absolute", left: 0, top: 0, bottom: 0, width: 4,
            background: verdictColor, borderRadius: "20px 0 0 20px",
          }} />
          <div style={{ paddingLeft: 12, display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", color: verdictColor, textTransform: "uppercase", marginBottom: 4 }}>
                {S.verdict.eyebrow}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#F2F3F5", letterSpacing: "-0.2px", lineHeight: 1.35 }}>
                {lang === "de" ? persona.verdictDe.headline : persona.verdictEn.headline}
              </div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 4, color: verdictColor, fontSize: 12, fontWeight: 600 }}>
                {S.home.seeFullVerdict} <ChevronRight size={14} />
              </div>
            </div>
            <div style={{ flexShrink: 0, position: "relative" }}>
              <InlineScoreGauge score={persona.score} size={56} />
            </div>
          </div>
        </div>

        {/* This Month at a Glance */}
        <Card style={{ padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 14 }}>
            {S.home.thisMonth}
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            <StatCol
              label={S.home.income}
              value={fmt(persona.income)}
              color="var(--success)"
              positive
            />
            <div style={{ width: 1, background: "var(--border)", margin: "0 4px" }} />
            <StatCol
              label={S.home.spent}
              value={fmt(persona.spending)}
              color="var(--text)"
            />
            <div style={{ width: 1, background: "var(--border)", margin: "0 4px" }} />
            <StatCol
              label={S.home.saved}
              value={fmt(saved)}
              color={saved >= 0 ? "var(--success)" : "var(--error)"}
              sub={`${savedPct}%`}
            />
          </div>
          {/* Mini donut */}
          <div style={{ height: 80, marginTop: 12 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData} cx="50%" cy="50%" innerRadius={25} outerRadius={36} dataKey="value" stroke="none">
                  {donutData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Spending Chart */}
        <Card style={{ padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 12 }}>
            Einnahmen vs. Ausgaben
          </div>
          <div style={{ height: 100 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHS_CHART} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--success)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="var(--success)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--error)" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="var(--error)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 10, fill: "var(--text-3)" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
                  labelStyle={{ color: "var(--text)" }}
                />
                <Area type="monotone" dataKey="income" stroke="var(--success)" strokeWidth={2} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="spending" stroke="var(--error)" strokeWidth={2} fill="url(#colorSpend)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Top Actions */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{S.home.whatToDo}</span>
            <button onClick={() => setTab("actions")} style={{ fontSize: 12, color: "var(--primary)", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
              {S.home.seeAll}
            </button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {actions.slice(0, 2).map((a) => {
              const priorityColor =
                a.priority === "critical" ? "var(--error)" :
                a.priority === "high" ? "var(--warning)" : "var(--accent)";
              return (
                <Card key={a.id} pressable onClick={() => setTab("actions")} style={{ padding: "12px 14px", display: "flex", gap: 10, alignItems: "center" }}>
                  <div style={{ width: 3, height: 32, borderRadius: 9999, background: priorityColor, flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {lang === "de" ? a.titleDe : a.titleEn}
                    </div>
                    {a.impact > 0 && (
                      <div style={{ fontSize: 11, color: "var(--success)", marginTop: 2 }}>
                        {S.actions.impact(fmtCurrency(a.impact, lang, { decimals: 0 }))}
                      </div>
                    )}
                  </div>
                  <ChevronRight size={16} color="var(--text-3)" />
                </Card>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{S.home.categories}</span>
          </div>
          <Card style={{ overflow: "hidden" }}>
            {cats.slice(0, 5).map((cat, i) => {
              const pct = Math.min((cat.amount / cat.budget) * 100, 100);
              const barColor =
                cat.status === "over" ? "var(--error)" :
                cat.status === "warn" ? "var(--warning)" : "var(--success)";
              return (
                <div key={cat.id}>
                  {i > 0 && <div style={{ height: 1, background: "var(--border)", margin: "0 16px" }} />}
                  <div
                    className="pressable"
                    onClick={() => openChat(lang === "de" ? `Analysiere meine Kategorie: ${cat.de}` : `Analyse my category: ${cat.en}`)}
                    style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                          {lang === "de" ? cat.de : cat.en}
                        </span>
                        <span style={{ fontSize: 13, fontWeight: 600, color: cat.status === "over" ? "var(--error)" : "var(--text)", fontVariantNumeric: "tabular-nums" }}>
                          {fmt(cat.amount)}
                        </span>
                      </div>
                      <div style={{ height: 3, background: "var(--bg-sunken)", borderRadius: 9999 }}>
                        <div style={{ height: "100%", width: `${pct}%`, borderRadius: 9999, background: barColor, transition: "width 0.8s var(--ease-standard)" }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </Card>
        </div>

        {/* Recent Transactions */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 10 }}>
            {S.home.recent}
          </div>
          <Card style={{ overflow: "hidden" }}>
            {RECENT_TX.map((tx, i) => (
              <div key={i}>
                {i > 0 && <div style={{ height: 1, background: "var(--border)", margin: "0 16px" }} />}
                <div
                  className="pressable"
                  onClick={() => openChat(lang === "de" ? `Was hältst du von dieser Buchung: ${tx.merchant} ${fmt(tx.amount)}?` : `What do you think about this transaction: ${tx.merchant} ${fmt(tx.amount)}?`)}
                  style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: 12 }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: "var(--bg-sunken)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 14,
                  }}>
                    {tx.merchant[0]}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{tx.merchant}</div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{tx.cat}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{
                      fontSize: 14, fontWeight: 600,
                      color: tx.amount > 0 ? "var(--success)" : "var(--text)",
                    }}>
                      {tx.amount > 0 ? "+" : ""}{fmt(tx.amount)}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--text-3)" }}>{tx.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>

      </div>
    </div>
  );
}

function StatCol({ label, value, color, sub, positive }: {
  label: string; value: string; color: string; sub?: string; positive?: boolean;
}) {
  return (
    <div style={{ flex: 1, textAlign: "center" }}>
      <div style={{ fontSize: 10, color: "var(--text-3)", fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color, letterSpacing: "-0.3px" }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color, marginTop: 2 }}>
          {sub}
        </div>
      )}
    </div>
  );
}
