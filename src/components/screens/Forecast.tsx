"use client";

import { useState, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ReferenceLine, CartesianGrid, Area, AreaChart,
} from "recharts";
import { useAppStore } from "@/store/useAppStore";
import { PERSONAS, STRINGS, fmtCurrency, fmtCompact } from "@/lib/data";
import { Card } from "@/components/ui/Card";

function buildForecastData(
  goalCurrent: number,
  goalTarget: number,
  monthlySave: number,
  monthlyExtra: number,
  months = 36
) {
  const data = [];
  let current = goalCurrent;
  let withActions = goalCurrent;
  const targetPerMonth = (goalTarget - goalCurrent) / months;

  for (let i = 0; i <= months; i += 2) {
    current += monthlySave;
    withActions += monthlySave + monthlyExtra;
    data.push({
      month: i,
      current: Math.min(current, goalTarget * 1.05),
      withActions: Math.min(withActions, goalTarget * 1.05),
      target: goalCurrent + targetPerMonth * i,
    });
  }
  return data;
}

export function Forecast() {
  const { lang, persona: personaId } = useAppStore();
  const persona = PERSONAS[personaId];
  const S = STRINGS[lang];

  const [diningCut, setDiningCut] = useState(0);
  const [extraSave, setExtraSave] = useState(0);
  const [raise, setRaise] = useState(0);

  const monthlyExtra = diningCut + extraSave + persona.income * raise * 0.01;
  const baseSave = persona.income - persona.spending;

  const data = useMemo(() =>
    buildForecastData(persona.goalCurrent, persona.goalTarget, Math.max(baseSave, 0), monthlyExtra),
    [persona, baseSave, monthlyExtra]
  );

  const lastPoint = data[data.length - 1];
  const monthsImproved = monthlyExtra > 0
    ? Math.round(monthlyExtra * data.length / (persona.goalTarget - persona.goalCurrent) * 2)
    : 0;

  return (
    <div
      className="animate-fade"
      style={{ paddingBottom: 100, minHeight: "100dvh", background: "var(--bg-base)" }}
    >
      {/* Header */}
      <div style={{ padding: "56px 20px 20px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.5px", margin: 0 }}>
          {S.forecast.title}
        </h2>
        <div style={{ fontSize: 13, color: "var(--text-3)", marginTop: 4 }}>
          {lang === "de" ? persona.goalLabel.de : persona.goalLabel.en}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 16px" }}>

        {/* Goal progress */}
        <Card style={{ padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 500 }}>
                {lang === "de" ? "Aktuell gespart" : "Currently saved"}
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.5px" }}>
                {fmtCompact(persona.goalCurrent, lang)}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 11, color: "var(--text-3)", fontWeight: 500 }}>
                {lang === "de" ? "Ziel" : "Goal"}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--primary)" }}>
                {fmtCompact(persona.goalTarget, lang)}
              </div>
            </div>
          </div>
          <div style={{ height: 6, background: "var(--bg-sunken)", borderRadius: 9999 }}>
            <div style={{
              height: "100%", borderRadius: 9999,
              width: `${Math.min((persona.goalCurrent / persona.goalTarget) * 100, 100)}%`,
              background: "var(--primary)",
              transition: "width 0.8s var(--ease-standard)",
            }} />
          </div>
          <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 6, textAlign: "right" }}>
            {Math.round((persona.goalCurrent / persona.goalTarget) * 100)}% {lang === "de" ? "erreicht" : "reached"}
          </div>
        </Card>

        {/* Forecast Chart */}
        <Card style={{ padding: "16px 8px 8px" }}>
          <div style={{ paddingLeft: 8, fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 8 }}>
            {lang === "de" ? "Entwicklung (36 Monate)" : "Projection (36 months)"}
          </div>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 4, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: "var(--text-3)" }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v) => `M${v}`}
                  interval={3}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "var(--text-3)" }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v) => fmtCompact(v, lang)}
                  width={52}
                />
                <Tooltip
                  contentStyle={{ background: "var(--bg-raised)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 12 }}
                  formatter={(v: unknown, name) => [fmtCurrency(Number(v), lang, { decimals: 0 }), name]}
                />
                <ReferenceLine
                  y={persona.goalTarget}
                  stroke="var(--text-3)"
                  strokeDasharray="6 3"
                  label={{ value: lang === "de" ? "Ziel" : "Goal", fill: "var(--text-3)", fontSize: 10, position: "insideRight" }}
                />
                <Line
                  type="monotone" dataKey="current"
                  stroke="var(--text-2)" strokeWidth={2} dot={false}
                  name={S.forecast.current}
                />
                <Line
                  type="monotone" dataKey="target"
                  stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="5 3" dot={false}
                  name={S.forecast.target}
                />
                {monthlyExtra > 0 && (
                  <Line
                    type="monotone" dataKey="withActions"
                    stroke="var(--success)" strokeWidth={2.5} dot={false}
                    name={S.forecast.withActions}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div style={{ display: "flex", gap: 14, paddingLeft: 12, flexWrap: "wrap", marginTop: 4 }}>
            <LegendItem color="var(--text-2)" label={S.forecast.current} />
            <LegendItem color="var(--accent)" label={S.forecast.target} dashed />
            {monthlyExtra > 0 && <LegendItem color="var(--success)" label={S.forecast.withActions} />}
          </div>
        </Card>

        {/* Outcome callout */}
        {monthlyExtra > 0 && (
          <Card style={{ padding: 14, borderLeft: "3px solid var(--success)", background: "var(--success-bg)" }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--success)" }}>
              {S.forecast.reachLine(monthsImproved)}
            </div>
          </Card>
        )}

        {/* Sliders */}
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 14 }}>
            {S.forecast.whatif}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

            <SliderRow
              label={`${S.forecast.diningCut} ${fmtCurrency(diningCut, lang, { decimals: 0 })}/Mo`}
              value={diningCut}
              min={0} max={300} step={10}
              onChange={setDiningCut}
              color="var(--error)"
            />
            <SliderRow
              label={`${S.forecast.extraSave} ${fmtCurrency(extraSave, lang, { decimals: 0 })}/Mo`}
              value={extraSave}
              min={0} max={500} step={20}
              onChange={setExtraSave}
              color="var(--success)"
            />
            <SliderRow
              label={`${S.forecast.raise} ${raise}%`}
              value={raise}
              min={0} max={30} step={1}
              onChange={setRaise}
              color="var(--accent)"
            />

          </div>
          <button
            onClick={() => { setDiningCut(0); setExtraSave(0); setRaise(0); }}
            style={{
              marginTop: 14, padding: "8px 16px", borderRadius: 9999,
              background: "var(--bg-sunken)", color: "var(--text-2)",
              border: "none", fontSize: 13, cursor: "pointer", fontFamily: "inherit",
            }}
          >
            {S.forecast.reset}
          </button>
        </div>

      </div>
    </div>
  );
}

function SliderRow({ label, value, min, max, step, onChange, color }: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; color: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: "var(--text-2)", fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ position: "relative", height: 4, background: "var(--bg-sunken)", borderRadius: 9999 }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${pct}%`, background: color, borderRadius: 9999, transition: "width 80ms" }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            opacity: 0, cursor: "pointer", margin: 0,
          }}
        />
        <div style={{
          position: "absolute", top: "50%", left: `${pct}%`,
          transform: "translate(-50%, -50%)",
          width: 18, height: 18, borderRadius: 9999,
          background: "var(--bg-surface)", border: `2px solid ${color}`,
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
          pointerEvents: "none",
          transition: "left 80ms",
        }} />
      </div>
    </div>
  );
}

function LegendItem({ color, label, dashed }: { color: string; label: string; dashed?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{
        width: 20, height: 2,
        background: dashed ? "transparent" : color,
        borderBottom: dashed ? `2px dashed ${color}` : "none",
      }} />
      <span style={{ fontSize: 11, color: "var(--text-3)" }}>{label}</span>
    </div>
  );
}
