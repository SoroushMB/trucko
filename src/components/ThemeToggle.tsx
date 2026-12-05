"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Scheme = "light" | "dark";

export function ThemeToggle() {
  const [scheme, setScheme] = useState<Scheme>("light");

  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    const current = meta?.content === "dark" ? "dark" : "light";
    setScheme(current);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme" && (e.newValue === "light" || e.newValue === "dark")) {
        if (meta) meta.content = e.newValue;
        setScheme(e.newValue);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const applyScheme = (next: Scheme) => {
    setScheme(next);
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) meta.content = next;
    try {
      localStorage.setItem("color-scheme", next);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <div
      role="group"
      aria-label="تغییر پوسته روشن و تیره"
      className="glass-pill inline-flex items-center gap-0.5 rounded-full p-1"
    >
      <button
        type="button"
        onClick={() => applyScheme("dark")}
        aria-pressed={scheme === "dark"}
        aria-label="حالت تیره"
        className={`press-feedback focus-ring-brand flex h-7 w-7 items-center justify-center rounded-full ${
          scheme === "dark"
            ? "bg-[#141821] text-white shadow-sm"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => applyScheme("light")}
        aria-pressed={scheme === "light"}
        aria-label="حالت روشن"
        className={`press-feedback focus-ring-brand flex h-7 w-7 items-center justify-center rounded-full ${
          scheme === "light"
            ? "bg-white text-[#ff571a] shadow-sm"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
