"use client";

import { Home, Scale, TrendingUp, CheckCircle, SlidersHorizontal } from "lucide-react";
import { useAppStore, type TabId } from "@/store/useAppStore";
import { STRINGS } from "@/lib/data";
import { clsx } from "clsx";

const TABS: { id: TabId; icon: React.ElementType; labelDe: string; labelEn: string }[] = [
  { id: "home", icon: Home, labelDe: "Übersicht", labelEn: "Home" },
  { id: "verdict", icon: Scale, labelDe: "Klartext", labelEn: "Verdict" },
  { id: "forecast", icon: TrendingUp, labelDe: "Prognose", labelEn: "Forecast" },
  { id: "actions", icon: CheckCircle, labelDe: "To-do", labelEn: "Actions" },
  { id: "settings", icon: SlidersHorizontal, labelDe: "Mehr", labelEn: "More" },
];

export function TabBar() {
  const { tab, setTab, lang } = useAppStore();

  return (
    <div
      style={{
        position: "fixed",
        bottom: 16,
        left: "50%",
        transform: "translateX(-50%)",
        width: "min(calc(100% - 32px), 398px)",
        zIndex: 40,
        borderRadius: 9999,
        background: "rgba(20, 22, 27, 0.82)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        border: "0.5px solid rgba(255,255,255,0.10)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        padding: "6px",
        display: "flex",
      }}
    >
      {TABS.map(({ id, icon: Icon, labelDe, labelEn }) => {
        const isActive = tab === id;
        const label = lang === "de" ? labelDe : labelEn;
        return (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={clsx(
              "flex items-center justify-center gap-1.5 rounded-full border-none cursor-pointer",
              "text-xs font-semibold transition-all duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]",
              "whitespace-nowrap select-none",
              isActive
                ? "bg-[var(--primary)] text-[var(--on-primary)] px-3.5 py-2"
                : "flex-1 min-w-0 bg-transparent text-white/55 py-2"
            )}
            style={{ flex: isActive ? "0 0 auto" : "1 1 0" }}
          >
            <Icon size={18} strokeWidth={isActive ? 2 : 1.6} />
            {isActive && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
