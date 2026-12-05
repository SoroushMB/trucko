"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowUp, BarChart3, Fuel, Gauge, Route, ShieldCheck, Timer } from "lucide-react";
import { useRef, useState } from "react";
import { INVENTORY_SNAPSHOT_BARS, PERFORMANCE_BARS } from "@/data/logistics";
import { DottedWorldMap } from "./DottedWorldMap";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

const CORRIDORS = [
  { name: "بندرعباس ← تهران", onTime: "۹۷٫۴٪", fuelSaved: "۱۸٫۶٪", load: 86 },
  { name: "استانبول ← تبریز ← تهران", onTime: "۹۴٫۲٪", fuelSaved: "۱۴٫۱٪", load: 74 },
  { name: "جلفا ← اصفهان", onTime: "۹۸٫۱٪", fuelSaved: "۲۱٫۰٪", load: 91 },
  { name: "یزد ← مشهد", onTime: "۹۵٫۸٪", fuelSaved: "۱۶٫۴٪", load: 68 },
];

export function AnalyticsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedCorridor, setSelectedCorridor] = useState(0);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".an-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".an-bar", {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.65,
        stagger: 0.05,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 md:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="analytics" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-lg font-black text-[var(--text-primary)]">
                تحلیل‌ها و بهره‌وری کریدورهای لجستیک
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">
                پایش مصرف سوخت، نرخ تحویل به‌موقع و پیش‌بینی ظرفیت انبارها
              </p>
            </div>
            <span className="glass-pill tabular-nums-fa inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#ff571a]">
              <Gauge className="h-3.5 w-3.5" aria-hidden="true" />
              بهره‌وری شبکه: ۹۶٫۴٪
            </span>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {[
              { label: "تحویل به‌موقع کل", val: "۹۶٫۴٪", note: "+۲٫۱٪ نسبت به ماه قبل", icon: ShieldCheck },
              { label: "صرفه‌جویی سوخت هوشمند", val: "۱۸٫۴٪", note: "معادل ۴۲٬۰۰۰ لیتر", icon: Fuel },
              { label: "میانگین زمان توقف محوطه", val: "۱ ساعت و ۱۲ د", note: "کاهش ۲۴ دقیقه‌ای", icon: Timer },
              { label: "کریدورهای فعال", val: "۲۴ مسیر", note: "بدون گلوگاه بحرانی", icon: Route },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="an-card glass-panel rounded-[22px] p-4">
                  <div className="flex items-center justify-between text-[var(--text-secondary)]">
                    <span className="text-xs font-semibold">{kpi.label}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ff571a]/10 text-[#ff571a]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="tabular-nums-fa mt-2 text-2xl font-black text-[var(--text-primary)]">
                    {kpi.val}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#16a34a]">
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                    {kpi.note}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Charts + Corridors */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Monthly Dual Performance Chart */}
            <section className="an-card glass-panel rounded-[24px] p-5 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    روند ماهانه محموله‌ها
                  </h2>
                </div>
                <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                  ۶ ماهه نخست ۱۴۰۵
                </span>
              </div>

              <div className="grid grid-cols-6 items-end gap-3 pt-4">
                {PERFORMANCE_BARS.map((bar, idx) => (
                  <div key={bar.month} className="flex flex-col items-center gap-2">
                    <div className="bg-hatch-subtle flex h-44 w-full max-w-[34px] items-end rounded-full bg-black/[0.03] p-1 dark:bg-white/[0.05]">
                      <div
                        className={`an-bar w-full rounded-full ${
                          idx % 2 === 0
                            ? "bg-gradient-to-t from-[#ff571a] to-[#ff7d47]"
                            : "bg-gradient-to-t from-[#ff9f1a] to-[#ffc247]"
                        }`}
                        style={{ height: `${bar.shipments}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                      {bar.month}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Stepped Growth + Corridors */}
            <section className="an-card glass-panel relative overflow-hidden rounded-[24px] p-5 lg:col-span-7">
              <DottedWorldMap className="pointer-events-none absolute top-2 end-2 h-44 w-72 text-[var(--text-secondary)] opacity-45" />
              <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    راندمان مسیرهای اصلی
                  </h2>
                  <span className="text-xs font-bold text-[#ff571a]">به‌روزرسانی زنده</span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {CORRIDORS.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedCorridor(idx)}
                      className={`press-feedback rounded-2xl border p-3.5 text-start transition-colors ${
                        selectedCorridor === idx
                          ? "border-[#ff571a]/50 bg-[var(--surface-subcard)] shadow-sm"
                          : "border-[var(--border-subtle)] bg-[var(--surface-subcard)]/75 hover:bg-[var(--surface-subcard)]"
                      }`}
                    >
                      <div className="text-xs font-extrabold text-[var(--text-primary)]">
                        {c.name}
                      </div>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                        <span>تحویل به‌موقع: {c.onTime}</span>
                        <span className="font-bold text-[#16a34a]">صرفه‌جویی {c.fuelSaved}</span>
                      </div>
                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-[#ff571a] to-[#ffae2b]"
                          style={{ width: `${c.load}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-5 items-end gap-1 rounded-2xl bg-[var(--surface-subcard)] p-3">
                  {INVENTORY_SNAPSHOT_BARS.map((col) => (
                    <div key={col.month} className="flex flex-col items-center gap-1">
                      <span className="tabular-nums-fa text-[10px] font-bold text-[var(--text-primary)]">
                        {col.label}
                      </span>
                      <div className="flex h-16 w-full items-end overflow-hidden rounded-t-md">
                        <div
                          className={`an-bar w-full rounded-t-md ${
                            col.tone === "hatched"
                              ? "bg-hatch-orange border-t-2 border-[#ff571a]"
                              : "bg-gradient-to-t from-amber-200/70 to-[#ff981a]"
                          }`}
                          style={{ height: `${col.level}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-[var(--text-muted)]">{col.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <MobileDock activeId="analytics" />
    </div>
  );
}
