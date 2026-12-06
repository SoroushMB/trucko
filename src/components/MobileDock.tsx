"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BarChart3,
  Box,
  Compass,
  FileSpreadsheet,
  LayoutGrid,
  LogOut,
  MoreHorizontal,
  PackageCheck,
  Route,
  Settings,
  Warehouse,
  X,
} from "lucide-react";
import type { NavId } from "@/data/logistics";
import { ThemeToggle } from "./ThemeToggle";

interface MobileDockProps {
  activeId: NavId;
}

const PRIMARY_ITEMS: Array<{ id: NavId; label: string; href: string; icon: typeof LayoutGrid }> = [
  { id: "command", label: "فرمان", href: "/", icon: LayoutGrid },
  { id: "flow", label: "جریان", href: "/flow", icon: Route },
  { id: "hub", label: "هاب", href: "/hub", icon: Box },
  { id: "fleet", label: "ناوگان", href: "/fleet", icon: Compass },
];

const MORE_ITEMS: Array<{ id: NavId | "login"; label: string; href: string; icon: typeof Warehouse }> = [
  { id: "warehouses", label: "انبارها و پایانه‌ها", href: "/warehouses", icon: Warehouse },
  { id: "shipments", label: "مرسوله‌ها و بارنامه", href: "/shipments", icon: PackageCheck },
  { id: "analytics", label: "تحلیل‌ها و راندمان", href: "/analytics", icon: BarChart3 },
  { id: "reports", label: "گزارش‌های عملیاتی", href: "/reports", icon: FileSpreadsheet },
  { id: "settings", label: "تنظیمات و پروفایل", href: "/settings", icon: Settings },
  { id: "login", label: "حساب کاربری / ورود", href: "/login", icon: LogOut },
];

export function MobileDock({ activeId }: MobileDockProps) {
  const [moreOpen, setMoreOpen] = useState(false);
  const isMoreActive = MORE_ITEMS.some((i) => i.id === activeId);

  return (
    <div className="fixed inset-x-0 bottom-3 z-50 mx-auto flex w-fit flex-col items-center gap-2 lg:hidden">
      {moreOpen && (
        <div
          role="dialog"
          aria-label="سایر بخش‌های تراکو"
          className="glass-panel-strong w-[310px] rounded-[24px] p-3.5"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-extrabold text-[var(--text-primary)]">
              بخش‌های سامانه تراکو
            </span>
            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                aria-label="بستن منو"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {MORE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isAct = item.id === activeId;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMoreOpen(false)}
                  className={`press-feedback flex items-center gap-2 rounded-2xl p-2.5 text-[11px] font-bold ${
                    isAct
                      ? "bg-[#ff571a] text-white"
                      : "bg-[var(--surface-subcard)] text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <nav
        aria-label="ناوبری موبایل"
        className="glass-panel-strong flex items-center gap-1.5 rounded-[22px] p-1.5"
      >
        {PRIMARY_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeId;
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
              className={`press-feedback focus-ring-brand flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                isActive
                  ? "bg-[#ff571a] text-white shadow-[0_8px_18px_-4px_rgba(255,87,26,0.55)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-subcard-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </Link>
          );
        })}

        <button
          type="button"
          onClick={() => setMoreOpen((v) => !v)}
          aria-expanded={moreOpen}
          aria-label="سایر صفحات"
          className={`press-feedback focus-ring-brand flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
            moreOpen || isMoreActive
              ? "bg-[#ff571a] text-white shadow-[0_8px_18px_-4px_rgba(255,87,26,0.55)]"
              : "text-[var(--text-secondary)] hover:bg-[var(--surface-subcard-muted)] hover:text-[var(--text-primary)]"
          }`}
        >
          <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
