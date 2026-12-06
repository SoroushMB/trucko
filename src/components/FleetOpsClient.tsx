"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Cpu,
  Map as MapIcon,
  RefreshCw,
  ScanLine,
  Search,
  Sparkles,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { toFaDigits, YARD_SCHEDULES, type YardScheduleItem } from "@/data/logistics";
import { DottedWorldMap } from "./DottedWorldMap";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

const AREAS = ["بخش B", "بخش A", "بخش C"];

export function FleetOpsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedArea, setSelectedArea] = useState("بخش B");
  const [areaOpen, setAreaOpen] = useState(false);
  const [activeScheduleId, setActiveScheduleId] = useState("s1");
  const [activeCheck, setActiveCheck] = useState<string>("آغاز بارگیری خودکار");
  const [cranePct, setCranePct] = useState(82);
  const [mobilePhoneTab, setMobilePhoneTab] = useState<"all" | "schedule" | "hub" | "task">("all");

  const activeSchedule: YardScheduleItem =
    YARD_SCHEDULES.find((s) => s.id === activeScheduleId) ?? YARD_SCHEDULES[0];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".fleet-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.to(".drone-hover", {
        y: -7,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".wave-bar", {
        scaleY: 0.45,
        transformOrigin: "center center",
        duration: 0.75,
        stagger: { each: 0.07, from: "center", repeat: -1, yoyo: true },
        ease: "sine.inOut",
      });
    },
    { scope: rootRef }
  );

  const runDroneScan = () => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCranePct((prev) => (prev === 82 ? 88 : 82));
    if (!prefersReduced) {
      gsap.fromTo(
        ".drone-hover",
        { rotate: -4, scale: 0.96 },
        { rotate: 0, scale: 1, duration: 0.55, ease: "back.out(1.6)" }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="fleet" variant="command" />

        {/* Mobile 3-Screen Switcher matching 2.png */}
        <div className="mx-3 mb-2 flex items-center gap-1 overflow-x-auto rounded-2xl p-1 glass-pill lg:hidden">
          {[
            { id: "all", label: "نمای کامل" },
            { id: "schedule", label: "زمان پردازش" },
            { id: "hub", label: "هاب بخش B" },
            { id: "task", label: "مأموریت" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMobilePhoneTab(t.id as typeof mobilePhoneTab)}
              className={`press-feedback shrink-0 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold ${
                mobilePhoneTab === t.id
                  ? "bg-[#ff571a] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 3-Column Bento matching Ideas/2.png */}
        <main className="grid flex-1 grid-cols-1 gap-4 px-4 pt-2 pb-5 sm:px-6 lg:grid-cols-12">
          {/* COLUMN 1: Processing Time Timeline (2.png Left Screen -> RTL Start/Right) */}
          {(mobilePhoneTab === "all" || mobilePhoneTab === "schedule") && (
            <section
              aria-label="زمان پردازش محوطه"
              className="fleet-card glass-panel flex flex-col justify-between rounded-[26px] p-4 lg:col-span-4"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black/[0.04] text-[var(--text-primary)] dark:bg-white/[0.08]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h1 className="text-sm font-extrabold text-[var(--text-primary)]">
                      زمان پردازش
                    </h1>
                  </div>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setAreaOpen((v) => !v)}
                      aria-expanded={areaOpen}
                      className="press-feedback focus-ring-brand inline-flex items-center gap-1 rounded-full bg-[var(--surface-subcard)] px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] shadow-xs"
                    >
                      <span>{selectedArea}</span>
                      <ChevronDown className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                    </button>
                    {areaOpen && (
                      <div className="glass-panel-strong absolute top-9 end-0 z-30 w-24 rounded-xl p-1">
                        {AREAS.map((area) => (
                          <button
                            key={area}
                            type="button"
                            onClick={() => {
                              setSelectedArea(area);
                              setAreaOpen(false);
                            }}
                            className={`w-full rounded-lg px-2.5 py-1.5 text-start text-xs font-semibold ${
                              selectedArea === area
                                ? "bg-[#ff571a] text-white"
                                : "text-[var(--text-secondary)] hover:bg-[var(--surface-subcard-muted)]"
                            }`}
                          >
                            {area}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* 3 Summary Chips */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { title: "کانتینر", sub: "واحد ۰۱" },
                    { title: "محموله", sub: "پرخطر" },
                    { title: "کانتینر", sub: "واحد ۰۲" },
                  ].map((chip, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[var(--surface-subcard-muted)] px-2.5 py-2.5 text-start"
                    >
                      <div className="text-xs font-bold text-[var(--text-primary)]">
                        {chip.title}
                      </div>
                      <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">{chip.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Diagonal-Hatched Time-Slot Timeline */}
                <div className="mt-4 space-y-3 rounded-2xl bg-[var(--surface-subcard-muted)] p-3">
                  {(["۱۷", "۱۸", "۱۹"] as const).map((hour, rowIdx) => {
                    const items = YARD_SCHEDULES.filter((item) => item.hourSlot === hour);
                    return (
                      <div key={hour} className="relative">
                        <div className="mb-1.5 flex items-center gap-2">
                          <span
                            className={`flex h-3 w-3 items-center justify-center rounded-full ${
                              rowIdx === 0
                                ? "bg-[#ff571a] ring-4 ring-[#ff571a]/20"
                                : "border border-slate-300 bg-[var(--surface-subcard)] dark:border-slate-600"
                            }`}
                          />
                          <span className="tabular-nums-fa text-xs font-bold text-[var(--text-secondary)]">
                            ساعت {hour}
                          </span>
                        </div>

                        <div className="bg-hatch-subtle relative ms-1.5 flex min-h-[76px] flex-wrap items-center gap-2 rounded-2xl border-s border-dashed border-slate-300/70 p-2.5 dark:border-slate-600/60">
                          {items.map((item) => {
                            const isActive = item.id === activeScheduleId;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveScheduleId(item.id)}
                                className={`press-feedback focus-ring-brand flex flex-1 min-w-[116px] items-center justify-between gap-1.5 rounded-full px-3 py-2 text-xs font-bold ${
                                  isActive
                                    ? "bg-gradient-to-l from-[#ff571a] to-[#ff7d47] text-white shadow-[0_10px_24px_-6px_rgba(255,87,26,0.6)]"
                                    : "bg-[var(--surface-subcard)] text-[var(--text-primary)] shadow-sm hover:opacity-95"
                                }`}
                              >
                                <span
                                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                                    isActive
                                      ? "bg-white/25 text-white"
                                      : "bg-[var(--surface-subcard-muted)] text-[var(--text-primary)]"
                                  }`}
                                >
                                  <Truck className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                                </span>
                                <bdi dir="ltr" className="tabular-nums-fa text-[11px]">
                                  {item.code}
                                </bdi>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Active Schedule Detail Footer */}
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-[var(--surface-subcard)] px-3.5 py-2.5 text-xs">
                <div>
                  <span className="text-[10px] text-[var(--text-muted)]">برنامه انتخاب‌شده: </span>
                  <span className="font-bold text-[var(--text-primary)]">
                    {activeSchedule.cargo} ({activeSchedule.dock})
                  </span>
                </div>
                <span className="rounded-full bg-[#ff571a]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#ff571a]">
                  {selectedArea}
                </span>
              </div>
            </section>
          )}

          {/* COLUMN 2: Area B Control Hub (2.png Center Screen — Drone + Red Truck + Gauges) */}
          {(mobilePhoneTab === "all" || mobilePhoneTab === "hub") && (
            <section
              aria-label="هاب کنترل بخش B"
              className="fleet-card glass-panel relative flex flex-col justify-between overflow-hidden rounded-[26px] p-4 lg:col-span-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Link
                    href="/"
                    aria-label="بازگشت به صفحه فرمان"
                    className="glass-pill press-feedback flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <div>
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      هاب کنترل {selectedArea}
                    </h2>
                    <p className="text-[10px] text-[var(--text-muted)]">کنترل عملیات مرکزی</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="جست‌وجو در محوطه"
                    onClick={runDroneScan}
                    className="glass-pill press-feedback flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)]"
                  >
                    <Search className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="به‌روزرسانی وضعیت پهپاد"
                    onClick={runDroneScan}
                    className="glass-pill press-feedback flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-secondary)]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Upper Inspection Drone + Dotted Map + 3 Diagnostic Callouts */}
              <div className="relative my-3 rounded-[22px] bg-[var(--surface-subcard-muted)] p-3.5">
                <DottedWorldMap className="pointer-events-none absolute inset-0 m-auto h-full w-full text-[var(--text-secondary)] opacity-60" />

                <div className="relative z-10 grid grid-cols-12 items-center gap-2">
                  <div className="col-span-6 space-y-2">
                    {[
                      { label: "آغاز بارگیری خودکار", icon: Sparkles },
                      { label: "بررسی سلامت سیستم", icon: Cpu },
                      { label: "اسکن شناسه", icon: ScanLine },
                    ].map((check) => {
                      const Icon = check.icon;
                      const isSel = activeCheck === check.label;
                      return (
                        <button
                          key={check.label}
                          type="button"
                          onClick={() => {
                            setActiveCheck(check.label);
                            runDroneScan();
                          }}
                          className={`press-feedback flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-start text-[11px] font-bold transition-colors ${
                            isSel
                              ? "bg-[var(--surface-subcard)] text-[#ff571a] shadow-sm"
                              : "bg-[var(--surface-subcard)]/70 text-[var(--text-primary)] hover:opacity-100"
                          }`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subcard-muted)]">
                            <Icon className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span className="truncate">{check.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative col-span-6 flex items-center justify-center">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 120 90"
                      className="pointer-events-none absolute -start-8 inset-y-0 my-auto h-24 w-24 text-slate-400/60"
                    >
                      <path d="M 105 16 L 55 16 L 20 38" fill="none" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.2" />
                      <path d="M 105 45 L 28 45" fill="none" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.2" />
                      <path d="M 105 74 L 55 74 L 22 54" fill="none" stroke="currentColor" strokeDasharray="3 3" strokeWidth="1.2" />
                    </svg>
                    <img
                      src="/images/inspection-drone.png"
                      alt="پهپاد بازرسی هوشمند محوطه"
                      className="drone-hover relative z-10 h-32 w-auto object-contain drop-shadow-md"
                    />
                  </div>
                </div>
              </div>

              {/* Protruding Red Heavy Cargo Truck (cab completely visible, rear bleeding left!) */}
              <div className="relative -mx-4 my-1 flex h-44 items-center justify-start overflow-hidden ps-3">
                <img
                  src="/images/red-cargo-truck.png"
                  alt="کامیون سنگین کانتینربر بخش B"
                  className="h-full w-auto max-w-none -translate-x-10 object-contain drop-shadow-lg sm:-translate-x-12"
                />
              </div>

              {/* Bottom Dual Telemetry Cards: Crane Control (۸۲٪) + Map View */}
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl bg-[var(--surface-subcard)] p-3 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-primary)]">
                    <span>کنترل جرثقیل</span>
                    <span className="text-[10px] font-semibold text-[var(--text-muted)]">فعال</span>
                  </div>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="text-[10px] text-[var(--text-muted)]">بار مجاز</span>
                    <span className="tabular-nums-fa text-lg font-black text-[var(--text-primary)]">
                      {toFaDigits(cranePct)}٪
                    </span>
                  </div>
                  {/* Segmented Equalizer Meter Bars */}
                  <div className="mt-2 flex h-4 items-end gap-[2px]">
                    {Array.from({ length: 18 }).map((_, idx) => {
                      const activeBars = Math.round((cranePct / 100) * 18);
                      return (
                        <span
                          key={idx}
                          className={`h-full flex-1 rounded-xs ${
                            idx < activeBars
                              ? "bg-[#ff571a]"
                              : "bg-[var(--surface-subcard-muted)]"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-2xl bg-[var(--surface-subcard)] p-3 shadow-xs">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-primary)]">
                    <span className="inline-flex items-center gap-1">
                      <MapIcon className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                      نمای نقشه
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#ff571a]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff571a]" />
                      زنده
                    </span>
                  </div>
                  <div className="mt-1 text-end">
                    <span className="tabular-nums-fa text-sm font-black text-[var(--text-primary)]">
                      ۳ ساعت و ۲۴ د
                    </span>
                  </div>
                  {/* Live Waveform Bars */}
                  <div className="mt-2.5 flex h-4 items-center gap-[2px]">
                    {[45, 80, 60, 95, 50, 75, 100, 65, 85, 40, 90, 70, 55, 88, 62, 76].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          className="wave-bar flex-1 rounded-full bg-[#ff571a]"
                          style={{ height: `${h}%` }}
                        />
                      )
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* COLUMN 3: Task Overview (2.png Right Screen — Red Container + Transport Hub) */}
          {(mobilePhoneTab === "all" || mobilePhoneTab === "task") && (
            <section
              aria-label="نمای کلی مأموریت"
              className="fleet-card glass-panel flex flex-col justify-between gap-3.5 rounded-[26px] p-4 lg:col-span-4"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Link
                      href="/"
                      aria-label="بازگشت"
                      className="glass-pill press-feedback flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)]"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      نمای کلی مأموریت
                    </h2>
                  </div>
                  <span className="rounded-full bg-[#ff571a]/12 px-2.5 py-1 text-[10px] font-bold text-[#ff571a]">
                    اولویت یک
                  </span>
                </div>

                {/* Card A: Yard Track + Red 3D Container with Dimensions */}
                <div className="rounded-[22px] bg-[var(--surface-subcard)] p-3.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-[var(--text-muted)]">رهگیری محوطه</div>
                      <div className="tabular-nums-fa text-xl font-black text-[var(--text-primary)]">
                        ۳۰۰۰۰۴۲۳
                      </div>
                    </div>
                    <span className="rounded-full bg-[var(--surface-subcard-muted)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)]">
                      تضمین تحویل
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-12 items-center gap-2">
                    <div className="col-span-5 space-y-3 border-e border-dashed border-slate-300/80 pe-2 dark:border-slate-700">
                      <div>
                        <div className="tabular-nums-fa text-xs font-bold text-[var(--text-primary)]">
                          ۱۸ دی ۱۴۰۵
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">بندر شهید رجایی</div>
                      </div>
                      <div>
                        <div className="tabular-nums-fa text-xs font-bold text-[var(--text-primary)]">
                          ۲۲ دی ۱۴۰۵
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">پایانه تهران</div>
                      </div>
                    </div>

                    <div className="relative col-span-7 flex flex-col items-center">
                      <span className="tabular-nums-fa mb-0.5 text-[10px] font-bold text-[var(--text-secondary)]">
                        ۱۲٫۱۹ متر
                      </span>
                      <div className="relative flex w-full items-center justify-center">
                        <span className="tabular-nums-fa -rotate-90 text-[9px] font-bold text-[var(--text-muted)]">
                          ۲٫۵۹م
                        </span>
                        <img
                          src="/images/red-container-iso.png"
                          alt="کانتینر قرمز سه‌بعدی با مشخصات ابعادی"
                          className="h-28 w-auto object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-xs">
                    <div>
                      <div className="text-[10px] text-[var(--text-muted)]">وضعیت</div>
                      <div className="font-bold text-[var(--text-primary)]">انبارداری کانتینر</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[var(--text-muted)]">موقعیت</div>
                      <div className="font-bold text-[var(--text-primary)]">اسکله ۵، منطقه A</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card B: Transport Hub + Red Truck Dispatch */}
              <div className="rounded-[22px] bg-[var(--surface-subcard)] p-3.5 shadow-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">هاب ترابری</div>
                    <bdi
                      dir="ltr"
                      className="block text-base font-black text-[var(--text-primary)]"
                    >
                      CNTR4338971
                    </bdi>
                  </div>
                  <div className="text-end">
                    <div className="text-[10px] text-[var(--text-muted)]">کامیون</div>
                    <bdi
                      dir="ltr"
                      className="block text-sm font-extrabold text-[var(--text-primary)]"
                    >
                      TRK#45272
                    </bdi>
                  </div>
                </div>

                <div className="relative my-2 flex h-28 items-center justify-between gap-2">
                  <div className="flex h-full flex-col items-center justify-center border-s border-dashed border-slate-300 ps-2 dark:border-slate-700">
                    <span className="tabular-nums-fa text-[10px] font-bold text-[var(--text-secondary)]">
                      ۱۲۰۰ کیلومتر
                    </span>
                  </div>
                  <img
                    src="/images/red-cargo-truck.png"
                    alt="کامیون TRK#45272"
                    className="h-24 w-auto object-contain"
                  />
                </div>

                <dl className="grid grid-cols-2 gap-x-3 gap-y-2 border-t border-[var(--border-subtle)] pt-2.5 text-xs">
                  <div>
                    <dt className="text-[10px] text-[var(--text-muted)]">سامانه حمل</dt>
                    <dd className="font-bold text-[var(--text-primary)]">
                      <bdi dir="ltr">Z-Track</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[var(--text-muted)]">بسته‌بندی</dt>
                    <dd className="font-bold text-[var(--text-primary)]">کانتینر ۴۰ فوت</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[var(--text-muted)]">نوع واحد</dt>
                    <dd className="font-bold text-[var(--text-primary)]">
                      باکس <bdi dir="ltr">32GP</bdi>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-[var(--text-muted)]">زمان رسیدن</dt>
                    <dd className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                      <bdi dir="ltr">۱۴۰۵/۱۰/۱۱ · ۱۳:۱۱</bdi>
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          )}
        </main>
      </div>

      <MobileDock activeId="fleet" />
    </div>
  );
}
