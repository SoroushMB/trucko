"use client";

import Link from "next/link";
import { BarChart3, Box, Compass, FileSpreadsheet, LayoutGrid } from "lucide-react";
import type { NavId } from "@/data/logistics";

interface MobileDockProps {
  activeId: NavId;
  activeSubTab?: string;
  onSubTabChange?: (tab: string) => void;
}

const ITEMS: Array<{ id: NavId; label: string; href: string; icon: typeof LayoutGrid }> = [
  { id: "command", label: "فرمان", href: "/", icon: LayoutGrid },
  { id: "hub", label: "هاب", href: "/hub", icon: Box },
  { id: "fleet", label: "ناوگان", href: "/fleet", icon: Compass },
  { id: "analytics", label: "تحلیل", href: "/analytics", icon: BarChart3 },
  { id: "reports", label: "گزارش", href: "/reports", icon: FileSpreadsheet },
];

export function MobileDock({ activeId }: MobileDockProps) {
  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed inset-x-0 bottom-3 z-50 mx-auto flex w-fit items-center gap-1.5 rounded-[22px] p-1.5 glass-panel-strong md:hidden"
    >
      {ITEMS.map((item) => {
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
                : "text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </Link>
        );
      })}
    </nav>
  );
}
