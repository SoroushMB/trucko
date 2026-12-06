"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, ChevronDown, MessageSquareText, Mic, Search, Sparkles, X } from "lucide-react";
import { NAV_TABS, type NavId } from "@/data/logistics";
import { ThemeToggle } from "./ThemeToggle";

interface TopNavBarProps {
  activeId: NavId;
  variant?: "command" | "hub";
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  onSearchSubmit?: (val: string) => void;
}

const NOTIFICATIONS = [
  { id: "n1", title: "واگن باری #YMLU 890123 وارد محوطه شمالی شد", time: "۲ دقیقه پیش", unread: true },
  { id: "n2", title: "هشدار ظرفیت در پایانه جلفا (۸۸٪ تکمیل)", time: "۱۴ دقیقه پیش", unread: true },
  { id: "n3", title: "اسکن پهپادی محوطه B با موفقیت ثبت شد", time: "۴۲ دقیقه پیش", unread: false },
];

export function TopNavBar({
  activeId,
  variant = "command",
  searchValue = "",
  onSearchChange,
  onSearchSubmit,
}: TopNavBarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit && searchValue.trim()) {
      onSearchSubmit(searchValue.trim());
    }
  };

  return (
    <header className="relative z-40 flex w-full items-center justify-between gap-3 px-4 pt-3.5 pb-2 sm:px-6">
      {/* Start: Brand Mark + Navigation Tabs */}
      <div className="flex items-center gap-3 md:gap-4">
        <Link
          href="/"
          className="press-feedback focus-ring-brand flex items-center gap-2.5 rounded-2xl py-1"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md ${
              variant === "hub"
                ? "bg-gradient-to-br from-[#ff6a2b] to-[#f24405] shadow-[#ff571a]/30"
                : "bg-[#141821] dark:bg-[#ff571a]"
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M4 7.5C4 6.12 5.12 5 6.5 5H13.5C14.88 5 16 6.12 16 7.5V9H10.5C9.12 9 8 10.12 8 11.5V17H6.5C5.12 17 4 15.88 4 14.5V7.5Z"
                fill="currentColor"
              />
              <path
                d="M10 12.5C10 11.12 11.12 10 12.5 10H17.5C18.88 10 20 11.12 20 12.5V16.5C20 17.88 18.88 19 17.5 19H12.5C11.12 19 10 17.88 10 16.5V12.5Z"
                fill="currentColor"
                fillOpacity="0.65"
              />
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-normal text-[var(--text-primary)]">
            تراکو
          </span>
        </Link>

        {/* Desktop Pill Nav */}
        {variant === "command" ? (
          <nav
            aria-label="منوی اصلی"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`press-feedback focus-ring-brand whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#ff571a] text-white shadow-[0_8px_20px_-6px_rgba(255,87,26,0.55)]"
                      : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        ) : (
          <nav
            aria-label="مسیر سریع"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_TABS.slice(0, 5).map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`press-feedback focus-ring-brand whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                    isActive
                      ? "bg-[#ff571a] text-white shadow-sm"
                      : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Center: Hub AI Search Pill (1.png layout) */}
      {variant === "hub" && (
        <form
          onSubmit={handleSubmit}
          className="glass-pill hidden max-w-md flex-1 items-center gap-2 rounded-full px-2.5 py-1.5 md:flex"
        >
          <span
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_140deg,#ff571a,#ffb86b,#c084fc,#60a5fa,#ff571a)] text-white shadow-sm"
            aria-hidden="true"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <input
            type="search"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder="جست‌وجوی هوشمند کانتینر یا مسیر..."
            aria-label="جست‌وجوی هوشمند"
            className="w-full bg-transparent text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            aria-label="فرمان صوتی"
            onClick={() => onSearchSubmit?.("کانتینرهای فعال در مسیر بندرعباس")}
            className="press-feedback focus-ring-brand flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10"
          >
            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      )}

      {/* End: Utility Actions + Theme Toggle + Supervisor Profile */}
      <div className="relative flex items-center gap-2">
        {variant === "command" && (
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="جست‌وجوی سریع"
            aria-expanded={searchOpen}
            className="glass-pill press-feedback focus-ring-brand hidden h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:flex"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <div className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((v) => !v)}
            aria-label="اعلان‌های سیستم"
            aria-expanded={notifOpen}
            className="glass-pill press-feedback focus-ring-brand relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span className="absolute top-2 end-2.5 h-2 w-2 rounded-full bg-[#ff571a] ring-2 ring-white dark:ring-[#141b28]" />
          </button>

          {notifOpen && (
            <div
              role="region"
              aria-label="فهرست اعلان‌ها"
              className="glass-panel-strong absolute top-11 end-0 z-50 w-72 rounded-2xl p-3"
            >
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold">اعلان‌های لحظه‌ای</span>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    aria-label="بستن اعلان‌ها"
                    className="rounded-lg p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <ul className="space-y-1.5">
                  {NOTIFICATIONS.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl bg-[var(--surface-subcard-muted)] px-2.5 py-2 text-[11px]"
                    >
                      <p className="font-semibold text-[var(--text-primary)]">{item.title}</p>
                      <span className="text-[10px] text-[var(--text-muted)]">{item.time}</span>
                    </li>
                  ))}
                </ul>
            </div>
          )}
        </div>

        <Link
          href="/hub"
          aria-label="دستیار هوشمند تراکو"
          className="glass-pill press-feedback focus-ring-brand hidden h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] sm:flex"
        >
          <MessageSquareText className="h-4 w-4" aria-hidden="true" />
        </Link>

        <div className="hidden sm:block">
          <ThemeToggle />
        </div>

        <Link
          href="/settings"
          aria-label="پروفایل و تنظیمات آرش مرادی"
          className="glass-pill press-feedback focus-ring-brand flex items-center gap-2 rounded-full p-1 pe-2.5"
        >
          <img
            src="/images/avatar-supervisor.png"
            alt="آرش مرادی"
            className="h-7 w-7 rounded-full object-cover ring-1 ring-white/80"
          />
          {variant === "hub" && (
            <>
              <div className="hidden text-start leading-tight xl:block">
                <div className="text-xs font-bold text-[var(--text-primary)]">آرش مرادی</div>
                <div className="text-[10px] text-[var(--text-muted)]">ناظر هوشمند ناوگان</div>
              </div>
              <ChevronDown className="hidden h-3.5 w-3.5 text-[var(--text-muted)] xl:block" aria-hidden="true" />
            </>
          )}
        </Link>
      </div>

      {/* Expandable Quick Search Overlay */}
      {searchOpen && (
        <div className="glass-panel-strong absolute top-16 end-6 z-50 w-80 rounded-2xl p-3">
          <div className="flex items-center gap-2 rounded-xl bg-[var(--surface-subcard-muted)] px-3 py-2">
            <Search className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
            <input
              type="search"
              autoFocus
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="کد کانتینر یا شناسه مرسوله..."
              className="w-full bg-transparent text-xs focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="بستن جست‌وجو"
              className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 text-[11px]">
            <Link
              href="/shipments"
              onClick={() => setSearchOpen(false)}
              className="rounded-full bg-[#ff571a]/10 px-2.5 py-1 font-medium text-[#ff571a]"
            >
              <bdi dir="ltr">#YMLU 890123</bdi>
            </Link>
            <Link
              href="/fleet"
              onClick={() => setSearchOpen(false)}
              className="rounded-full bg-[var(--surface-subcard-muted)] px-2.5 py-1 font-medium text-[var(--text-secondary)]"
            >
              کامیون <bdi dir="ltr">TRK#45272</bdi>
            </Link>
            <Link
              href="/warehouses"
              onClick={() => setSearchOpen(false)}
              className="rounded-full bg-[var(--surface-subcard-muted)] px-2.5 py-1 font-medium text-[var(--text-secondary)]"
            >
              انبارهای فعال
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
