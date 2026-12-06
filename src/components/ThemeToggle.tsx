"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export type Scheme = "light" | "dark";

export const THEME_CHANGE_EVENT = "trucko-theme-change";

export function readColorScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.dataset.theme;
  if (attr === "dark" || attr === "light") return attr;
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function applyColorScheme(next: Scheme): void {
  if (typeof document !== "undefined") {
    const root = document.documentElement;
    root.dataset.theme = next;
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
  }
  try {
    localStorage.setItem("color-scheme", next);
  } catch {
    // Ignore storage failures in restricted contexts
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<Scheme>(THEME_CHANGE_EVENT, { detail: next }));
  }
}

export function ThemeToggle() {
  const [scheme, setScheme] = useState<Scheme>("light");

  useEffect(() => {
    setScheme(readColorScheme());

    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<Scheme>).detail;
      if (detail === "light" || detail === "dark") {
        setScheme(detail);
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === "color-scheme" && (e.newValue === "light" || e.newValue === "dark")) {
        applyColorScheme(e.newValue);
        setScheme(e.newValue);
      }
    };

    window.addEventListener(THEME_CHANGE_EVENT, onThemeEvent);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(THEME_CHANGE_EVENT, onThemeEvent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const handleSelect = (next: Scheme) => {
    setScheme(next);
    applyColorScheme(next);
  };

  return (
    <div
      role="group"
      aria-label="تغییر پوسته روشن و تیره"
      className="glass-pill inline-flex items-center gap-0.5 rounded-full p-1"
    >
      <button
        type="button"
        onClick={() => handleSelect("dark")}
        aria-pressed={scheme === "dark"}
        aria-label="حالت تیره"
        className={`press-feedback focus-ring-brand flex h-7 w-7 items-center justify-center rounded-full ${
          scheme === "dark"
            ? "bg-[#141821] text-white shadow-sm dark:bg-[#ff571a]"
            : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        }`}
      >
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => handleSelect("light")}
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
