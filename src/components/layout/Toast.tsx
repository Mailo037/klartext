"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/useAppStore";

export function Toast() {
  const { toast, clearToast } = useAppStore();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(clearToast, 1800);
    return () => clearTimeout(t);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div
      key={toast.id}
      style={{
        position: "fixed",
        top: 72,
        left: "50%",
        zIndex: 100,
        padding: "8px 16px",
        borderRadius: 9999,
        background: "rgba(15,18,23,0.92)",
        backdropFilter: "blur(14px)",
        border: "0.5px solid rgba(255,255,255,0.12)",
        color: "#F2F3F5",
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: "-0.005em",
        whiteSpace: "nowrap",
        boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
        animation: "kt-rise 220ms cubic-bezier(0.2,0,0,1)",
      }}
    >
      {toast.msg}
    </div>
  );
}
