"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  BellRing,
  Check,
  LogOut,
  Moon,
  Save,
  Settings,
  Shield,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { toFaDigits } from "@/data/logistics";
import { MobileDock } from "./MobileDock";
import { applyColorScheme, readColorScheme, THEME_CHANGE_EVENT, type Scheme } from "./ThemeToggle";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

export function SettingsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [scheme, setScheme] = useState<Scheme>("light");
  const [craneLimit, setCraneLimit] = useState(82);
  const [droneInterval, setDroneInterval] = useState(15);
  const [aiRouting, setAiRouting] = useState(true);
  const [voiceAlerts, setVoiceAlerts] = useState(true);
  const [autoReport, setAutoReport] = useState(false);
  const [savedBanner, setSavedBanner] = useState(false);

  useEffect(() => {
    setScheme(readColorScheme());
    const onThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<Scheme>).detail;
      if (detail === "light" || detail === "dark") setScheme(detail);
    };
    window.addEventListener(THEME_CHANGE_EVENT, onThemeEvent);
    return () => window.removeEventListener(THEME_CHANGE_EVENT, onThemeEvent);
  }, []);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".set-card", {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: rootRef }
  );

  const updateTheme = (next: Scheme) => {
    setScheme(next);
    applyColorScheme(next);
  };

  const handleSave = () => {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2600);
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="settings" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff571a]/12 text-[#ff571a]">
                <Settings className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  تنظیمات سامانه و پروفایل ناظر
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  پیکربندی پوسته، آستانه‌های هشدار جرثقیل و ترجیحات دستیار هوشمند
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSave}
              className="press-feedback focus-ring-brand inline-flex items-center gap-2 rounded-full bg-[#ff571a] px-5 py-2 text-xs font-bold text-white shadow-md shadow-[#ff571a]/30"
            >
              {savedBanner ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>تنظیمات ذخیره شد</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>ذخیره تغییرات</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Profile Card */}
            <section
              aria-label="پروفایل ناظر ناوگان"
              className="set-card glass-panel flex flex-col justify-between rounded-[24px] p-5 lg:col-span-4"
            >
              <div>
                <div className="flex items-center gap-3.5">
                  <img
                    src="/images/avatar-supervisor.png"
                    alt="آرش مرادی"
                    className="h-16 w-16 rounded-2xl object-cover ring-2 ring-white/80 shadow-md"
                  />
                  <div>
                    <h2 className="text-base font-black text-[var(--text-primary)]">آرش مرادی</h2>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      ناظر هوشمند ناوگان · کنترل مرکزی
                    </p>
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      شیفت فعال · بخش B
                    </span>
                  </div>
                </div>

                <dl className="mt-5 space-y-2.5 rounded-2xl bg-[var(--surface-subcard)] p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--text-muted)]">کد اپراتور</dt>
                    <dd>
                      <bdi dir="ltr" className="font-black text-[var(--text-primary)]">
                        OP-45272
                      </bdi>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--text-muted)]">منطقه تحت پوشش</dt>
                    <dd className="font-bold text-[var(--text-primary)]">
                      بندرعباس ← تهران ← جلفا
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[var(--text-muted)]">سطح دسترسی</dt>
                    <dd className="inline-flex items-center gap-1 font-bold text-[#ff571a]">
                      <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                      مدیر عملیات
                    </dd>
                  </div>
                </dl>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  {[
                    { label: "تأییدهای شیفت", val: "۴۲ مرسوله" },
                    { label: "دقت اسکن پهپاد", val: "۹۸٫۲٪" },
                    { label: "صرفه‌جویی مسیر", val: "۱۸٫۴٪" },
                    { label: "تخلف گمرکی", val: "صفر" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-[var(--surface-subcard)] p-3 text-start"
                    >
                      <div className="text-[10px] text-[var(--text-muted)]">{stat.label}</div>
                      <div className="tabular-nums-fa mt-1 text-xs font-black text-[var(--text-primary)]">
                        {stat.val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
                <span className="text-[11px] text-[var(--text-muted)]">نسخه سامانه ۲٫۶</span>
                <Link
                  href="/login"
                  className="press-feedback inline-flex items-center gap-1.5 rounded-full bg-red-500/10 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-500/20 dark:text-red-400"
                >
                  <LogOut className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  <span>خروج از حساب</span>
                </Link>
              </div>
            </section>

            {/* Thresholds & Toggles */}
            <section
              aria-label="تنظیمات هوش مصنوعی و پایش"
              className="set-card glass-panel space-y-5 rounded-[24px] p-5 lg:col-span-8"
            >
              {/* Theme Picker */}
              <div>
                <h2 className="mb-2.5 flex items-center gap-2 text-sm font-extrabold text-[var(--text-primary)]">
                  <Sun className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                  ظاهر و پوسته داشبورد
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => updateTheme("light")}
                    className={`press-feedback flex items-center justify-between rounded-2xl border p-3.5 text-start ${
                      scheme === "light"
                        ? "border-[#ff571a] bg-[var(--surface-subcard)] shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--surface-subcard)]/60"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-[#ff571a]">
                        <Sun className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[var(--text-primary)]">
                          حالت روشن
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          شیشه مات روزانه
                        </div>
                      </div>
                    </div>
                    {scheme === "light" && (
                      <Check className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => updateTheme("dark")}
                    className={`press-feedback flex items-center justify-between rounded-2xl border p-3.5 text-start ${
                      scheme === "dark"
                        ? "border-[#ff571a] bg-[var(--surface-subcard)] shadow-sm"
                        : "border-[var(--border-subtle)] bg-[var(--surface-subcard)]/60"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-700/20 text-sky-400">
                        <Moon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-extrabold text-[var(--text-primary)]">
                          حالت تیره
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          مناسب کنترل شبانه
                        </div>
                      </div>
                    </div>
                    {scheme === "dark" && (
                      <Check className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Operational Sliders */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[var(--surface-subcard)] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="crane-range" className="inline-flex items-center gap-1.5 font-bold">
                      <Sliders className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                      آستانه بار جرثقیل
                    </label>
                    <span className="tabular-nums-fa font-black text-[#ff571a]">
                      {toFaDigits(craneLimit)}٪
                    </span>
                  </div>
                  <input
                    id="crane-range"
                    type="range"
                    min={50}
                    max={95}
                    value={craneLimit}
                    onChange={(e) => setCraneLimit(Number(e.target.value))}
                    className="mt-3 w-full accent-[#ff571a]"
                  />
                </div>

                <div className="rounded-2xl bg-[var(--surface-subcard)] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="drone-range" className="inline-flex items-center gap-1.5 font-bold">
                      <BellRing className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                      دوره پرواز پهپاد
                    </label>
                    <span className="tabular-nums-fa font-black text-[#ff571a]">
                      هر {toFaDigits(droneInterval)} دقیقه
                    </span>
                  </div>
                  <input
                    id="drone-range"
                    type="range"
                    min={5}
                    max={45}
                    step={5}
                    value={droneInterval}
                    onChange={(e) => setDroneInterval(Number(e.target.value))}
                    className="mt-3 w-full accent-[#ff571a]"
                  />
                </div>
              </div>

              {/* Automation Switches */}
              <div className="space-y-2.5">
                {[
                  {
                    label: "مسیریابی خودکار هوش مصنوعی",
                    desc: "پیشنهاد مسیر جایگزین هنگام تشخیص ترافیک یا تاخیر گمرکی",
                    state: aiRouting,
                    toggle: () => setAiRouting((v) => !v),
                  },
                  {
                    label: "اعلان فوری گلوگاه ظرفیت انبارها",
                    desc: "ارسال هشدار در داشبورد به محض عبور ظرفیت از ۹۰٪",
                    state: voiceAlerts,
                    toggle: () => setVoiceAlerts((v) => !v),
                  },
                  {
                    label: "صدور خودکار بارنامه روزانه",
                    desc: "تولید خلاصه CSV پایان هر شیفت برای ناظر مرکزی",
                    state: autoReport,
                    toggle: () => setAutoReport((v) => !v),
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface-subcard)] p-3.5"
                  >
                    <div>
                      <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--text-primary)]">
                        <Sparkles className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                        {item.label}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.desc}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.state}
                      aria-label={item.label}
                      onClick={item.toggle}
                      className={`press-feedback relative h-6 w-11 shrink-0 rounded-full transition-colors ${
                        item.state ? "bg-[#ff571a]" : "bg-slate-300/75 dark:bg-slate-700/80"
                      }`}
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                          item.state ? "-translate-x-5" : "-translate-x-0.5"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>

      <MobileDock activeId="settings" />
    </div>
  );
}
