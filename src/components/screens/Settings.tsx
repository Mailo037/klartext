"use client";

import { useEffect } from "react";
import {
  User, Palette, Globe, Building2, Bell, Target, CreditCard,
  Shield, Info, ChevronRight, Sun, Moon, Monitor, Check
} from "lucide-react";
import { useAppStore, type Theme } from "@/store/useAppStore";
import { PERSONAS, STRINGS, type PersonaId, type Lang } from "@/lib/data";
import { Card, Divider } from "@/components/ui/Card";

export function Settings() {
  const { lang, setLang, theme, setTheme, persona: personaId, setPersona } = useAppStore();
  const persona = PERSONAS[personaId];
  const S = STRINGS[lang];

  // Apply theme class to html
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else if (theme === "light") {
      root.classList.remove("dark");
    } else {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      root.classList.toggle("dark", prefersDark);
    }
  }, [theme]);

  return (
    <div
      className="animate-fade"
      style={{ paddingBottom: 100, minHeight: "100dvh", background: "var(--bg-base)" }}
    >
      {/* Header */}
      <div style={{ padding: "56px 20px 8px" }}>
        <h2 style={{ fontSize: 24, fontWeight: 700, color: "var(--text)", letterSpacing: "-0.5px", margin: 0 }}>
          {S.settings.title}
        </h2>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20, padding: "16px" }}>

        {/* Profile */}
        <Section label={S.settings.profile}>
          <div style={{ padding: "16px", display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 9999,
              background: "var(--primary)", color: "var(--on-primary)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 700,
            }}>
              {persona.name[0]}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>{persona.fullName}</div>
              <div style={{ fontSize: 13, color: "var(--text-3)" }}>{persona.profession} · {persona.city}</div>
            </div>
          </div>
          <Divider />
          <SettingRow icon={<User size={16} />} label={lang === "de" ? "Profil bearbeiten" : "Edit profile"} />
        </Section>

        {/* Scenario switcher */}
        <Section label={lang === "de" ? "Demo-Szenario" : "Demo scenario"}>
          <div style={{ padding: "12px 16px" }}>
            <div style={{ fontSize: 12, color: "var(--text-3)", marginBottom: 10 }}>
              {lang === "de" ? "Wechsle zwischen Personas um verschiedene Szenarien zu sehen." : "Switch personas to see different financial scenarios."}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {(["anna", "markus", "jonas"] as PersonaId[]).map((pid) => {
                const p = PERSONAS[pid];
                return (
                  <button
                    key={pid}
                    onClick={() => setPersona(pid)}
                    style={{
                      padding: "10px 14px", borderRadius: 12,
                      border: `1px solid ${personaId === pid ? "var(--primary)" : "var(--border)"}`,
                      background: personaId === pid ? "var(--primary-subtle)" : "var(--bg-sunken)",
                      cursor: "pointer", textAlign: "left", fontFamily: "inherit",
                      display: "flex", alignItems: "center", justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                        {p.name}, {p.age}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                        {p.profession} · Score {p.score}
                      </div>
                    </div>
                    {personaId === pid && <Check size={16} color="var(--primary)" />}
                  </button>
                );
              })}
            </div>
          </div>
        </Section>

        {/* Appearance */}
        <Section label={S.settings.appearance} icon={<Palette size={14} />}>
          <div style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {([
                { id: "light" as Theme, icon: <Sun size={14} />, label: S.settings.light },
                { id: "dark" as Theme, icon: <Moon size={14} />, label: S.settings.dark },
                { id: "system" as Theme, icon: <Monitor size={14} />, label: S.settings.system },
              ]).map(({ id, icon, label }) => (
                <button
                  key={id}
                  onClick={() => setTheme(id)}
                  style={{
                    flex: 1, padding: "10px 6px", borderRadius: 10,
                    border: `1px solid ${theme === id ? "var(--primary)" : "var(--border)"}`,
                    background: theme === id ? "var(--primary)" : "var(--bg-sunken)",
                    color: theme === id ? "var(--on-primary)" : "var(--text-2)",
                    cursor: "pointer", fontFamily: "inherit",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                    fontSize: 12, fontWeight: 600,
                    transition: "all 150ms",
                  }}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Language */}
        <Section label={S.settings.language} icon={<Globe size={14} />}>
          <div style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", gap: 8 }}>
              {(["de", "en"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  style={{
                    flex: 1, padding: "10px", borderRadius: 10,
                    border: `1px solid ${lang === l ? "var(--primary)" : "var(--border)"}`,
                    background: lang === l ? "var(--primary)" : "var(--bg-sunken)",
                    color: lang === l ? "var(--on-primary)" : "var(--text-2)",
                    cursor: "pointer", fontFamily: "inherit",
                    fontSize: 14, fontWeight: 600,
                    transition: "all 150ms",
                  }}
                >
                  {l === "de" ? "🇩🇪 Deutsch" : "🇬🇧 English"}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Connected Accounts */}
        <Section label={S.settings.accounts} icon={<Building2 size={14} />}>
          {Array.from({ length: persona.accounts }).map((_, i) => (
            <div key={i}>
              {i > 0 && <Divider />}
              <SettingRow
                icon={<Building2 size={16} />}
                label={i === 0 ? "Sparkasse Berlin" : "N26 Girokonto"}
                sub={lang === "de" ? "Zuletzt synchronisiert: vor 2 Min." : "Last synced: 2 min ago"}
              />
            </div>
          ))}
          <Divider />
          <SettingRow
            icon={<span style={{ fontSize: 16, lineHeight: 1, color: "var(--primary)" }}>+</span>}
            label={lang === "de" ? "Konto hinzufügen" : "Add account"}
            accent
          />
        </Section>

        {/* Notifications */}
        <Section label={S.settings.notifications} icon={<Bell size={14} />}>
          <ToggleRow label={lang === "de" ? "Wöchentlicher Digest" : "Weekly digest"} defaultOn />
          <Divider />
          <ToggleRow label={lang === "de" ? "Kategorie-Alerts" : "Category alerts"} />
          <Divider />
          <ToggleRow label={lang === "de" ? "Ungewöhnliche Buchungen" : "Unusual transactions"} defaultOn />
        </Section>

        {/* Subscription */}
        <Section label={S.settings.subscription} icon={<CreditCard size={14} />}>
          <div style={{ padding: "16px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 14, color: "var(--text-2)" }}>
                {lang === "de" ? "Aktueller Plan" : "Current plan"}
              </span>
              <span style={{
                padding: "3px 10px", borderRadius: 9999,
                background: "var(--bg-sunken)", color: "var(--text-2)",
                fontSize: 12, fontWeight: 700,
              }}>
                {lang === "de" ? "Kostenlos" : "Free"}
              </span>
            </div>
            <button
              style={{
                width: "100%", padding: "14px", borderRadius: 14,
                background: "var(--primary)", color: "var(--on-primary)",
                border: "none", fontSize: 14, fontWeight: 700,
                cursor: "pointer", fontFamily: "inherit",
              }}
            >
              {S.settings.upgradeCta}
            </button>
            <div style={{ fontSize: 11, color: "var(--text-3)", textAlign: "center", marginTop: 8 }}>
              {lang === "de" ? "oder 59,99 €/Jahr (25% gespart)" : "or €59.99/year (save 25%)"}
            </div>
          </div>
        </Section>

        {/* Privacy */}
        <Section label={S.settings.privacy} icon={<Shield size={14} />}>
          <SettingRow label={lang === "de" ? "Meine Daten exportieren" : "Export my data"} />
          <Divider />
          <SettingRow label={lang === "de" ? "Datenschutzerklärung" : "Privacy policy"} />
          <Divider />
          <SettingRow label={lang === "de" ? "Konto löschen" : "Delete account"} destructive />
        </Section>

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "8px 0 24px" }}>
          <div style={{ fontSize: 12, color: "var(--text-3)" }}>{S.settings.footer}</div>
          <div style={{ fontSize: 11, color: "var(--text-3)", marginTop: 4, opacity: 0.6 }}>
            Klartext v1.0.0
          </div>
        </div>

      </div>
    </div>
  );
}

function Section({ label, icon, children }: { label: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8, paddingLeft: 4 }}>
        {icon && <span style={{ color: "var(--text-3)" }}>{icon}</span>}
        <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", color: "var(--text-3)", textTransform: "uppercase" }}>
          {label}
        </span>
      </div>
      <Card style={{ overflow: "hidden" }}>{children}</Card>
    </div>
  );
}

function SettingRow({ icon, label, sub, accent, destructive }: {
  icon?: React.ReactNode; label: string; sub?: string; accent?: boolean; destructive?: boolean;
}) {
  return (
    <div
      className="pressable"
      style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}
    >
      {icon && <span style={{ color: "var(--text-2)", display: "flex" }}>{icon}</span>}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500, color: destructive ? "var(--error)" : accent ? "var(--primary)" : "var(--text)" }}>
          {label}
        </div>
        {sub && <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 2 }}>{sub}</div>}
      </div>
      <ChevronRight size={16} color="var(--text-3)" />
    </div>
  );
}

function ToggleRow({ label, defaultOn }: { label: string; defaultOn?: boolean }) {
  return (
    <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <span style={{ fontSize: 14, color: "var(--text)" }}>{label}</span>
      <div
        className="pressable"
        style={{
          width: 44, height: 26, borderRadius: 9999,
          background: defaultOn ? "var(--primary)" : "var(--bg-sunken)",
          border: "1px solid var(--border-strong)",
          position: "relative",
          transition: "background 200ms",
        }}
      >
        <div style={{
          position: "absolute", top: 3,
          left: defaultOn ? "calc(100% - 22px)" : 3,
          width: 18, height: 18, borderRadius: 9999,
          background: defaultOn ? "var(--on-primary)" : "var(--text-3)",
          transition: "left 200ms var(--ease-spring)",
        }} />
      </div>
    </div>
  );
}
