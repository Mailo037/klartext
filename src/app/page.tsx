"use client";

import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { TabBar } from "@/components/layout/TabBar";
import { ChatSheet } from "@/components/layout/ChatSheet";
import { Toast } from "@/components/layout/Toast";
import { Dashboard } from "@/components/screens/Dashboard";
import { Verdict } from "@/components/screens/Verdict";
import { Forecast } from "@/components/screens/Forecast";
import { Actions } from "@/components/screens/Actions";
import { Settings } from "@/components/screens/Settings";

export default function AppPage() {
  const { tab, theme, openChat } = useAppStore();

  // Apply initial theme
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

  const screen = (() => {
    switch (tab) {
      case "home": return <Dashboard />;
      case "verdict": return <Verdict />;
      case "forecast": return <Forecast />;
      case "actions": return <Actions />;
      case "settings": return <Settings />;
    }
  })();

  return (
    <div className="app-shell">
      <main
        key={tab}
        style={{
          width: "100%",
          minHeight: "100dvh",
          overflowY: "auto",
          overflowX: "hidden",
          animation: "kt-fade 240ms cubic-bezier(0.2,0,0,1)",
        }}
      >
        {screen}
      </main>

      <TabBar />
      <ChatFAB onTap={() => openChat()} onLongPress={() => openChat(null, true)} />
      <ChatSheet />
      <Toast />
    </div>
  );
}

function ChatFAB({
  onTap,
  onLongPress,
}: {
  onTap: () => void;
  onLongPress: () => void;
}) {
  let pressTimer: ReturnType<typeof setTimeout> | null = null;
  let fired = false;

  function onPressStart() {
    fired = false;
    pressTimer = setTimeout(() => {
      fired = true;
      onLongPress();
    }, 350);
  }

  function onPressEnd() {
    if (pressTimer) clearTimeout(pressTimer);
    if (!fired) onTap();
  }

  return (
    <button
      onMouseDown={onPressStart}
      onMouseUp={onPressEnd}
      onTouchStart={(e) => { e.preventDefault(); onPressStart(); }}
      onTouchEnd={onPressEnd}
      style={{
        position: "fixed",
        bottom: 88,
        right: "max(16px, calc(50% - 215px + 16px))",
        width: 52,
        height: 52,
        borderRadius: 9999,
        background: "var(--primary)",
        color: "var(--on-primary)",
        border: "none",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
        zIndex: 35,
        transition: "transform 120ms",
      }}
      title="Chat — Hold for voice"
    >
      <MessageCircle size={22} />
    </button>
  );
}
