"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  AlertTriangle,
  ArrowUp,
  BarChart3,
  BatteryCharging,
  Box,
  Check,
  ChevronDown,
  Clock,
  Layers,
  MapPin,
  PackageSearch,
  ShieldAlert,
  Timer,
  Truck,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  COMMAND_OVERVIEW_BY_RANGE,
  INVENTORY_SNAPSHOT_BARS,
  PERFORMANCE_BARS,
  TRACKING_SHIPMENTS,
} from "@/data/logistics";
import { DottedWorldMap } from "./DottedWorldMap";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

type RangeKey = "today" | "week" | "month";

const RANGE_LABELS: Record<RangeKey, string> = {
  today: "امروز",
  week: "این هفته",
  month: "این ماه",
};

export function CommandHubClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<RangeKey>("today");
  const [rangeMenuOpen, setRangeMenuOpen] = useState(false);
  const [shipmentIdx, setShipmentIdx] = useState(0);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [mobileSection, setMobileSection] = useState<"all" | "command" | "flow" | "insights">("all");

  const activeShipment = TRACKING_SHIPMENTS[shipmentIdx];
  const overviewRows = COMMAND_OVERVIEW_BY_RANGE[range];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hud-card", {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.06,
        clearProps: "transform",
      })
        .from(
          ".perf-bar-fill",
          {
            scaleY: 0,
            transformOrigin: "bottom center",
            duration: 0.65,
            stagger: 0.05,
            ease: "back.out(1.2)",
          },
          "-=0.35"
        )
        .from(
          ".inv-bar-fill",
          {
            scaleY: 0,
            transformOrigin: "bottom center",
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".active-progress-fill",
          {
            scaleX: 0,
            transformOrigin: "right center",
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.55"
        );

      gsap.to(".beacon-pulse", {
        scale: 1.55,
        opacity: 0,
        duration: 1.8,
        repeat: -1,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      {/* Main Framed Canvas matching Ideas/4.png */}
      <div className="relative mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col justify-between overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        {/* Full-bleed Isometric Warehouse Backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/warehouse-iso.png"
            alt="نمای سه‌بعدی هوشمند انبار و نوار نقاله لجستیک تراکو"
            style={{ filter: "var(--warehouse-filter)" }}
            className="h-[340px] w-full object-cover object-[42%_72%] md:h-full md:object-[46%_45%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--surface-frame)] md:to-black/[0.04]"
          />
        </div>

        {/* Floating Top Navigation */}
        <TopNavBar activeId="command" variant="command" />

        {/* Mobile View Switcher matching 3.png 3-screen breakdown */}
        <div className="relative z-20 mx-4 mb-1 flex items-center gap-1 overflow-x-auto rounded-2xl p-1 glass-pill md:hidden">
          {[
            { id: "all", label: "نمای کامل" },
            { id: "command", label: "فرمان" },
            { id: "flow", label: "جریان و رهگیری" },
            { id: "insights", label: "تحلیل و هشدار" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMobileSection(item.id as typeof mobileSection)}
              className={`press-feedback shrink-0 rounded-xl px-2.5 py-1.5 text-[11px] font-semibold ${
                mobileSection === item.id
                  ? "bg-[#ff571a] text-white"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Center Conveyor Floating Callout & Leader Line */}
        <div
          className={`relative z-20 mx-auto my-2 flex w-full max-w-6xl flex-col items-center justify-end px-4 md:my-0 md:min-h-[195px] ${
            mobileSection === "all" || mobileSection === "command" ? "min-h-[175px]" : ""
          }`}
        >
          {(mobileSection === "all" || mobileSection === "command") && (
            <div className="hud-card relative w-full max-w-[300px] rounded-[22px] p-3.5 glass-panel-strong md:translate-y-7 md:-translate-x-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[var(--text-primary)]">
                  <Box className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-start">
                  <h2 className="text-xs font-extrabold text-[var(--text-primary)]">
                    محموله‌های فعال
                  </h2>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    پایش زنده سفارش‌ها
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-3">
                <div className="bg-hatch-subtle relative h-5 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)] p-0.5">
                  <div
                    className="active-progress-fill relative flex h-full items-center justify-end rounded-full bg-gradient-to-l from-[#ff571a] to-[#ff8c52] px-1"
                    style={{ width: `${activeShipment.progress}%` }}
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#ff571a] shadow-sm">
                      <Truck className="h-2.5 w-2.5 rtl-flip" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <span className="tabular-nums-fa text-lg font-black text-[var(--text-primary)]">
                  ۷۲٪
                </span>
              </div>

              {/* Leader Line & Pulsing Beacon anchored directly onto the conveyor parcel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[72px] start-12 hidden md:flex flex-col items-center"
              >
                <svg width="70" height="66" viewBox="0 0 70 66" className="overflow-visible">
                  <path
                    d="M 10 0 L 10 42 L 56 62"
                    fill="none"
                    stroke="rgba(255,255,255,0.92)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="relative -mt-1 me-10 flex h-5 w-5 items-center justify-center">
                  <span className="beacon-pulse absolute inset-0 rounded-full bg-[#ff571a]/50" />
                  <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff571a] ring-4 ring-white shadow-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Main HUD Overlay Bento Grid (Mirrored RTL matching 4.png!) */}
        <main className="relative z-20 grid grid-cols-1 gap-3.5 px-4 pb-4 sm:px-6 md:grid-cols-12 md:items-end">
          {/* START COLUMN (Right side in RTL = Command Overview + Live Logistics Flow) */}
          <div className="flex flex-col gap-3.5 md:col-span-4 lg:col-span-3">
            {/* Card 1: Command Overview */}
            {(mobileSection === "all" || mobileSection === "command") && (
              <section
                aria-label="نمای کلی فرمان"
                className="hud-card rounded-[24px] p-4 glass-panel"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h1 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                    نمای کلی فرمان
                  </h1>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setRangeMenuOpen((o) => !o)}
                      aria-expanded={rangeMenuOpen}
                      className="press-feedback focus-ring-brand inline-flex items-center gap-1 rounded-full bg-[var(--surface-subcard)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] shadow-xs"
                    >
                      <span>{RANGE_LABELS[range]}</span>
                      <ChevronDown className="h-3 w-3 text-[var(--text-secondary)]" aria-hidden="true" />
                    </button>
                    {rangeMenuOpen && (
                      <div className="glass-panel-strong absolute top-8 end-0 z-30 w-28 rounded-xl p-1">
                        {(Object.keys(RANGE_LABELS) as RangeKey[]).map((key) => (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setRange(key);
                              setRangeMenuOpen(false);
                            }}
                            className={`w-full rounded-lg px-2.5 py-1.5 text-start text-[11px] font-semibold ${
                              range === key
                                ? "bg-[#ff571a] text-white"
                                : "text-[var(--text-secondary)] hover:bg-[var(--surface-subcard-muted)]"
                            }`}
                          >
                            {RANGE_LABELS[key]}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  {overviewRows.map((row) => (
                    <div
                      key={row.id}
                      className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-subcard)] px-3 py-2.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                          {row.icon === "box" && <Box className="h-4 w-4" aria-hidden="true" />}
                          {row.icon === "chart" && <BarChart3 className="h-4 w-4" aria-hidden="true" />}
                          {row.icon === "warehouse" && <Warehouse className="h-4 w-4" aria-hidden="true" />}
                        </span>
                        <div>
                          <div className="text-xs font-bold text-[var(--text-primary)]">
                            {row.title}
                          </div>
                          <div className="text-[10px] text-[var(--text-muted)]">{row.subtitle}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 tabular-nums-fa">
                        <span className="text-[13px] font-extrabold text-[var(--text-primary)]">
                          {row.value}
                        </span>
                        {row.trendUp && (
                          <ArrowUp className="h-3 w-3 text-[#16a34a]" aria-hidden="true" />
                        )}
                        {row.badge && (
                          <span className="rounded-md bg-[var(--surface-subcard-muted)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                            {row.badge}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Card 2: Live Logistics Flow */}
            {(mobileSection === "all" || mobileSection === "flow") && (
              <section
                aria-label="جریان زنده لجستیک"
                className="hud-card rounded-[24px] p-4 glass-panel"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                      <Truck className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                    </span>
                    <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                      جریان زنده لجستیک
                    </h2>
                  </div>
                  <Link
                    href="/flow"
                    className="text-[11px] font-bold text-[#ff571a] hover:underline"
                  >
                    مشاهده مسیرها
                  </Link>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] shadow-inner">
                  <img
                    src="/images/logistics-flow-trucks.jpg"
                    alt="کامیون‌های لجستیک مستقر در اسکله‌های بارگیری"
                    className="h-32 w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <BatteryCharging className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                      <span>ظرفیت مصرف‌شده</span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                        <div className="h-full w-[72%] rounded-full bg-[#ff571a]" />
                      </div>
                      <span className="tabular-nums-fa text-xs font-extrabold text-[var(--text-primary)]">
                        ۷۲٪
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3 shadow-xs">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)]">
                      <Layers className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                      <span>فضای خالی</span>
                    </div>
                    <div className="mt-2 flex items-center gap-1 tabular-nums-fa">
                      <span className="text-base font-black text-[var(--text-primary)]">
                        ۱٬۳۴۹
                      </span>
                      <ArrowUp className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* CENTER-BOTTOM PAIR: Tracking Details + Performance Insights */}
          <div className="grid grid-cols-1 gap-3.5 md:col-span-8 lg:col-span-6 lg:grid-cols-2">
            {/* Card 3: Tracking Details */}
            {(mobileSection === "all" || mobileSection === "flow") && (
              <section
                aria-label="جزئیات رهگیری"
                className="hud-card relative overflow-hidden rounded-[24px] p-4 glass-panel"
              >
                <DottedWorldMap className="pointer-events-none absolute -bottom-2 -end-6 h-44 w-64 text-[var(--text-secondary)] opacity-70" />

                <div className="relative z-10">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                        <PackageSearch className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                        جزئیات رهگیری
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setShipmentIdx((i) => (i + 1) % TRACKING_SHIPMENTS.length)
                      }
                      className="press-feedback focus-ring-brand rounded-full bg-[var(--surface-subcard)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)] shadow-xs hover:text-[#ff571a]"
                    >
                      {activeShipment.status}
                    </button>
                  </div>

                  <div className="rounded-2xl bg-[var(--surface-subcard)] px-3 py-2.5 shadow-xs">
                    <div className="text-[10px] font-medium text-[var(--text-muted)]">
                      شناسه رهگیری
                    </div>
                    <div className="mt-0.5 flex items-center justify-between">
                      <Link
                        href="/shipments"
                        className="hover:text-[#ff571a] transition-colors"
                      >
                        <bdi
                          dir="ltr"
                          className="text-base font-black tracking-normal text-[var(--text-primary)] hover:text-[#ff571a]"
                        >
                          {activeShipment.code}
                        </bdi>
                      </Link>
                      <span className="text-[11px] font-semibold text-[#ff571a]">
                        {activeShipment.eta}
                      </span>
                    </div>
                  </div>

                  <ol className="relative mt-4 space-y-3 pe-1">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 bottom-3 start-[10px] w-px border-s border-dashed border-slate-400/50"
                    />
                    <li className="flex items-start gap-2.5">
                      <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff571a] text-white shadow-xs">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[10px] text-[var(--text-muted)]">موقعیت فعلی</div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {activeShipment.currentLocation}
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subcard)] text-[var(--text-secondary)] ring-1 ring-[var(--border-subtle)]">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[10px] text-[var(--text-muted)]">مبدا حرکت</div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {activeShipment.departure}
                        </div>
                      </div>
                    </li>

                    <li className="flex items-start gap-2.5">
                      <span className="relative z-10 mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--surface-subcard)] text-[var(--text-secondary)] ring-1 ring-[var(--border-subtle)]">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-[10px] text-[var(--text-muted)]">مقصد نهایی</div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          {activeShipment.arrival}
                        </div>
                      </div>
                    </li>
                  </ol>
                </div>
              </section>
            )}

            {/* Card 4: Performance Insights */}
            {(mobileSection === "all" || mobileSection === "insights") && (
              <section
                aria-label="تحلیل عملکرد"
                className="hud-card flex flex-col justify-between rounded-[24px] p-4 glass-panel"
              >
                <div>
                  <div className="mb-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                        <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                        تحلیل عملکرد
                      </h2>
                    </div>
                    {hoveredBar !== null && (
                      <span className="tabular-nums-fa rounded-full bg-[#ff571a]/12 px-2 py-0.5 text-[11px] font-bold text-[#ff571a]">
                        {PERFORMANCE_BARS[hoveredBar].month}: {PERFORMANCE_BARS[hoveredBar].shipments}٪
                      </span>
                    )}
                  </div>

                  <div className="mb-3 flex items-center gap-4 text-[11px] font-semibold text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#ff571a]" />
                      روند
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#ffae2b]" />
                      محموله‌ها
                    </span>
                  </div>
                </div>

                {/* Pill Chart with Diagonal Hatched Capsule Tracks */}
                <div className="flex items-end gap-2.5 pt-2">
                  <div className="tabular-nums-fa flex h-36 flex-col justify-between pb-5 text-[10px] font-semibold text-[var(--text-muted)]">
                    <span>۷۵٪</span>
                    <span>۶۰٪</span>
                    <span>۴۵٪</span>
                    <span>۳۰٪</span>
                    <span>۱۵٪</span>
                  </div>

                  <div className="grid flex-1 grid-cols-6 items-end gap-2">
                    {PERFORMANCE_BARS.map((bar, idx) => {
                      const isOrange = idx % 2 === 0;
                      return (
                        <button
                          key={bar.month}
                          type="button"
                          onMouseEnter={() => setHoveredBar(idx)}
                          onMouseLeave={() => setHoveredBar(null)}
                          onFocus={() => setHoveredBar(idx)}
                          onBlur={() => setHoveredBar(null)}
                          className="group flex flex-col items-center gap-1.5 focus:outline-none"
                        >
                          <div className="bg-hatch-subtle relative flex h-32 w-full max-w-[26px] items-end justify-center overflow-hidden rounded-full bg-[var(--surface-subcard-muted)] p-0.5">
                            <div
                              className={`perf-bar-fill w-full rounded-full transition-opacity group-hover:opacity-90 ${
                                isOrange
                                  ? "bg-gradient-to-t from-[#ff571a] to-[#ff7d47]"
                                  : "bg-gradient-to-t from-[#ff9f1a] to-[#ffc247]"
                              }`}
                              style={{ height: `${bar.shipments}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-medium text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                            {bar.month}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}
          </div>

          {/* END COLUMN (Left side in RTL = System Alerts + Inventory Snapshot) */}
          <div className="flex flex-col gap-3.5 md:col-span-12 lg:col-span-3">
            {/* Card 5: System Alerts */}
            {(mobileSection === "all" || mobileSection === "insights") && (
              <section
                aria-label="هشدارهای سیستم"
                className="hud-card rounded-[24px] p-4 glass-panel"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                      هشدارهای سیستم
                    </h2>
                  </div>
                  <span className="tabular-nums-fa inline-flex items-center gap-1 rounded-full bg-[var(--surface-subcard)] px-2.5 py-1 text-[10px] font-bold text-[var(--text-secondary)] shadow-xs">
                    <Timer className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                    ۸دقیقه-۸٫۵۵ثانیه
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-subcard)] px-3 py-2.5 shadow-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          محموله‌های دارای تأخیر
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">حجم روزانه</div>
                      </div>
                    </div>
                    <div className="tabular-nums-fa text-end">
                      <span className="ms-1 text-[10px] text-[var(--text-muted)]">۱۲٫۲ث</span>
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">۶۴٫۳۴</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-subcard)] px-3 py-2.5 shadow-xs">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                        <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">
                          ریسک ظرفیت
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          ذخیره‌سازی در حال اجرا
                        </div>
                      </div>
                    </div>
                    <div className="tabular-nums-fa text-end">
                      <span className="ms-1 text-[10px] text-[var(--text-muted)]">۲۲ث</span>
                      <span className="text-xs font-extrabold text-[var(--text-primary)]">۶۶٫۰۴</span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Card 6: Inventory Snapshot */}
            {(mobileSection === "all" || mobileSection === "insights") && (
              <section
                aria-label="نمای لحظه‌ای موجودی"
                className="hud-card rounded-[24px] p-4 glass-panel"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                      <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                      نمای لحظه‌ای موجودی
                    </h2>
                  </div>
                  <div className="tabular-nums-fa text-end leading-tight">
                    <div className="text-sm font-black text-[var(--text-primary)]">۱۵۴</div>
                    <div className="text-[10px] text-[var(--text-muted)]">کالا</div>
                  </div>
                </div>

                <div className="flex items-end gap-2">
                  <div className="tabular-nums-fa flex h-32 flex-col justify-between pb-5 text-[10px] font-semibold text-[var(--text-muted)]">
                    <span>۳٪</span>
                    <span>۲٪</span>
                    <span>۱٪</span>
                    <span>۰٪</span>
                  </div>

                  <div className="grid flex-1 grid-cols-5 items-end gap-[2px]">
                    {INVENTORY_SNAPSHOT_BARS.map((col) => (
                      <div key={col.month} className="flex flex-col items-center gap-1.5">
                        <div className="flex h-28 w-full items-end overflow-hidden rounded-t-md">
                          <div
                            title={`${col.month}: ${col.label}`}
                            className={`inv-bar-fill w-full rounded-t-md ${
                              col.tone === "muted"
                                ? "bg-gradient-to-t from-slate-300/70 to-slate-400/80 dark:from-slate-600/70 dark:to-slate-500/80"
                                : col.tone === "soft"
                                  ? "bg-gradient-to-t from-slate-200/70 to-amber-200/85 dark:from-slate-600/60 dark:to-amber-400/70"
                                  : col.tone === "amber"
                                    ? "bg-gradient-to-t from-amber-100/80 to-[#ffbc42]"
                                    : col.tone === "gold"
                                      ? "bg-gradient-to-t from-amber-200/70 to-[#ff981a]"
                                      : "bg-hatch-orange border-t-2 border-[#ff571a]"
                            }`}
                            style={{ height: `${col.level}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-[var(--text-muted)]">
                          {col.month}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}
          </div>
        </main>
      </div>

      <MobileDock activeId="command" />
    </div>
  );
}
