"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Lang, PersonaId } from "@/lib/data";

export type TabId = "home" | "verdict" | "forecast" | "actions" | "settings";
export type Theme = "light" | "dark" | "system";

interface AppStore {
  tab: TabId;
  theme: Theme;
  lang: Lang;
  persona: PersonaId;
  privacyMode: boolean;
  chatOpen: boolean;
  chatPrompt: string | null;
  chatVoice: boolean;
  toast: { msg: string; id: number } | null;

  setTab: (tab: TabId) => void;
  setTheme: (theme: Theme) => void;
  setLang: (lang: Lang) => void;
  setPersona: (persona: PersonaId) => void;
  togglePrivacy: () => void;
  openChat: (prompt?: string | null, voice?: boolean) => void;
  closeChat: () => void;
  showToast: (msg: string) => void;
  clearToast: () => void;
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      tab: "home",
      theme: "dark",
      lang: "de",
      persona: "anna",
      privacyMode: false,
      chatOpen: false,
      chatPrompt: null,
      chatVoice: false,
      toast: null,

      setTab: (tab) => set({ tab }),
      setTheme: (theme) => set({ theme }),
      setLang: (lang) => set({ lang }),
      setPersona: (persona) => set({ persona }),
      togglePrivacy: () => set((s) => ({ privacyMode: !s.privacyMode })),
      openChat: (prompt = null, voice = false) =>
        set({ chatOpen: true, chatPrompt: prompt, chatVoice: voice }),
      closeChat: () =>
        set({ chatOpen: false, chatVoice: false }),
      showToast: (msg) =>
        set({ toast: { msg, id: Date.now() } }),
      clearToast: () => set({ toast: null }),
    }),
    {
      name: "klartext-prefs",
      partialize: (s) => ({ theme: s.theme, lang: s.lang }),
    }
  )
);
