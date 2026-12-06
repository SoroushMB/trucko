"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  MapPin,
  Thermometer,
  Warehouse,
} from "lucide-react";
import { useRef, useState } from "react";
import { INVENTORY_SNAPSHOT_BARS, WAREHOUSE_NODES } from "@/data/logistics";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

export function WarehousesClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [statusFilter, setStatusFilter] = useState<string>("همه");
  const [selectedId, setSelectedId] = useState<string>(WAREHOUSE_NODES[0].id);

  const visibleWarehouses = WAREHOUSE_NODES.filter(
    (w) => statusFilter === "همه" || w.status === statusFilter
  );
  const activeWh =
    WAREHOUSE_NODES.find((w) => w.id === selectedId) ?? WAREHOUSE_NODES[0];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".wh-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: rootRef }
  );

  const selectWarehouse = (id: string) => {
    setSelectedId(id);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      gsap.fromTo(
        ".wh-inspector",
        { y: 8, opacity: 0.7 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="warehouses" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          {/* Header & Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff571a]/12 text-[#ff571a]">
                <Warehouse className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  انبارها، پایانه‌ها و ظرفیت محوطه
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  پایش لحظه‌ای ۶۴ مرکز فعال، کنترل دمای سالن‌ها و توزیع کانتینرها
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {["همه", "پایدار", "پرتراکم", "هشدار ظرفیت"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`press-feedback rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    statusFilter === st
                      ? "bg-[#ff571a] text-white shadow-sm"
                      : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Top Visual Hero + Zone Inspector */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Aerial Facility Preview */}
            <section
              aria-label="نمای هوایی شبکه انبارها"
              className="wh-card glass-panel relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] p-5 lg:col-span-7"
            >
              <img
                src="/images/warehouse-iso.png"
                alt="نمای ایزومتریک انبار هوشمند تراکو"
                style={{ filter: "var(--warehouse-filter)" }}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-[var(--text-primary)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#16a34a]" aria-hidden="true" />
                  ۶۴ مرکز فعال سراسری
                </span>
                <span className="glass-pill tabular-nums-fa rounded-full px-3 py-1 text-xs font-bold text-[#ff571a]">
                  ۱۵۴ کالای پرتردد
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: "ظرفیت کل", val: "۷۲٪" },
                  { label: "جایگاه آزاد", val: "۱٬۳۴۹" },
                  { label: "میانگین دمای شبکه", val: "۱۷°C" },
                  { label: "سکوهای آماده", val: "۵۱ سکو" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-panel-strong rounded-2xl p-3 text-start"
                  >
                    <div className="text-[10px] font-medium text-[var(--text-muted)]">
                      {stat.label}
                    </div>
                    <div className="tabular-nums-fa mt-1 text-base font-black text-[var(--text-primary)]">
                      {stat.val}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Zone Inspector */}
            <section
              aria-label="جزئیات انبار انتخاب‌شده"
              className="wh-card wh-inspector glass-panel flex flex-col justify-between rounded-[24px] p-5 lg:col-span-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <bdi dir="ltr" className="text-[11px] font-extrabold text-[#ff571a]">
                      {activeWh.zoneCode}
                    </bdi>
                    <h2 className="text-base font-black text-[var(--text-primary)]">
                      {activeWh.name}
                    </h2>
                    <p className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeWh.city} · {activeWh.activeDocks}
                    </p>
                  </div>

                  <span className="tabular-nums-fa inline-flex items-center gap-1 rounded-full bg-[var(--surface-subcard)] px-3 py-1 text-xs font-bold text-[var(--text-primary)]">
                    <Thermometer className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                    <bdi dir="ltr">{activeWh.temperature}</bdi>
                  </span>
                </div>

                <div className="my-3 grid grid-cols-12 items-center gap-3 rounded-2xl bg-[var(--surface-subcard)] p-3">
                  <div className="col-span-5 flex justify-center">
                    <img
                      src="/images/red-container-iso.png"
                      alt="واحد استاندارد انبار کانتینری"
                      className="h-24 w-auto object-contain"
                    />
                  </div>
                  <div className="col-span-7 space-y-2">
                    {activeWh.zones.map((z) => (
                      <div key={z.title}>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-bold text-[var(--text-primary)]">{z.title}</span>
                          <span className="tabular-nums-fa font-extrabold text-[#ff571a]">
                            {z.fillLabel}
                          </span>
                        </div>
                        <div className="bg-hatch-subtle mt-1 h-2 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                          <div
                            className="h-full rounded-full bg-gradient-to-l from-[#ff571a] to-[#ffae2b]"
                            style={{ width: `${z.fill}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stepped Inventory Snapshot */}
              <div className="grid grid-cols-5 items-end gap-1 rounded-2xl bg-[var(--surface-subcard)] p-3">
                {INVENTORY_SNAPSHOT_BARS.map((col) => (
                  <div key={col.month} className="flex flex-col items-center gap-1">
                    <span className="tabular-nums-fa text-[10px] font-bold text-[var(--text-primary)]">
                      {col.label}
                    </span>
                    <div className="flex h-12 w-full items-end overflow-hidden rounded-t-md">
                      <div
                        className={`w-full rounded-t-md ${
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
            </section>
          </div>

          {/* 6 Warehouse Cards Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleWarehouses.map((wh) => {
              const isSelected = wh.id === activeWh.id;
              return (
                <button
                  key={wh.id}
                  type="button"
                  onClick={() => selectWarehouse(wh.id)}
                  className={`wh-card press-feedback focus-ring-brand glass-panel rounded-[22px] p-4 text-start transition-all ${
                    isSelected ? "ring-2 ring-[#ff571a]" : "hover:translate-y-[-2px]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[#ff571a]">
                        <Box className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xs font-extrabold text-[var(--text-primary)]">
                          {wh.name}
                        </h3>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          {wh.city} · <bdi dir="ltr">{wh.zoneCode}</bdi>
                        </span>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        wh.status === "هشدار ظرفیت"
                          ? "bg-red-500/12 text-red-600 dark:text-red-400"
                          : wh.status === "پرتراکم"
                            ? "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                            : "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                      }`}
                    >
                      {wh.status === "هشدار ظرفیت" && (
                        <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                      )}
                      {wh.status}
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-3">
                    <div className="bg-hatch-subtle h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-[#ff571a] to-[#ffae2b]"
                        style={{ width: `${wh.capacityUsed}%` }}
                      />
                    </div>
                    <span className="tabular-nums-fa text-xs font-black text-[var(--text-primary)]">
                      {wh.capacityLabel}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>فضای خالی: {wh.freeSlots}</span>
                    <span>دما: {wh.temperature}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </main>
      </div>

      <MobileDock activeId="warehouses" />
    </div>
  );
}
