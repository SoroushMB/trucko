"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Box,
  CheckCircle2,
  Droplets,
  MapPin,
  PackageCheck,
  Printer,
  Search,
  ShieldCheck,
  Thermometer,
  Truck,
  Weight,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { SHIPMENT_RECORDS } from "@/data/logistics";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

export function ShipmentsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [modeFilter, setModeFilter] = useState<string>("همه");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(SHIPMENT_RECORDS[0].id);

  const filtered = SHIPMENT_RECORDS.filter((s) => {
    const matchMode = modeFilter === "همه" || s.mode === modeFilter;
    const matchQ =
      !query.trim() ||
      s.code.toLowerCase().includes(query.toLowerCase()) ||
      s.title.includes(query) ||
      s.origin.includes(query) ||
      s.destination.includes(query);
    return matchMode && matchQ;
  });

  const active =
    SHIPMENT_RECORDS.find((s) => s.id === selectedId) ?? SHIPMENT_RECORDS[0];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".sh-card", {
        y: 14,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: rootRef }
  );

  const selectShipment = (id: string) => {
    setSelectedId(id);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      gsap.fromTo(
        ".sh-visual",
        { scale: 0.96, opacity: 0.7 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "power2.out" }
      );
    }
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="shipments" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff571a]/12 text-[#ff571a]">
                <PackageCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  مرسوله‌ها و پرونده بارنامه هوشمند
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  بررسی وضعیت پلمپ، مشخصات ابعادی و تله‌متری حسگرهای هر مرسوله
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {["همه", "ریلی", "جاده‌ای", "ترکیبی"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModeFilter(m)}
                  className={`press-feedback rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    modeFilter === m
                      ? "bg-[#ff571a] text-white"
                      : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Master List */}
            <aside
              aria-label="فهرست مرسوله‌ها"
              className="sh-card glass-panel flex flex-col gap-3 rounded-[24px] p-4 lg:col-span-4"
            >
              <div className="flex items-center gap-2 rounded-full bg-[var(--surface-subcard)] px-3 py-2">
                <Search className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جست‌وجوی شناسه یا مسیر..."
                  aria-label="جست‌وجوی مرسوله"
                  className="w-full bg-transparent text-xs focus:outline-none"
                />
              </div>

              <div className="space-y-2.5">
                {filtered.map((item) => {
                  const isAct = item.id === active.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectShipment(item.id)}
                      className={`press-feedback focus-ring-brand w-full rounded-2xl border p-3 text-start transition-colors ${
                        isAct
                          ? "border-[#ff571a]/60 bg-[var(--surface-subcard)] shadow-sm"
                          : "border-[var(--border-subtle)] bg-[var(--surface-subcard)]/70 hover:bg-[var(--surface-subcard)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <bdi dir="ltr" className="text-xs font-black text-[var(--text-primary)]">
                          {item.code}
                        </bdi>
                        <span className="rounded-full bg-[#ff571a]/12 px-2 py-0.5 text-[10px] font-bold text-[#ff571a]">
                          {item.mode}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-bold text-[var(--text-primary)]">
                        {item.title}
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        {item.origin} ← {item.destination}
                      </div>
                      <div className="mt-2.5 flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                          <div
                            className="h-full rounded-full bg-[#ff571a]"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className="tabular-nums-fa text-[10px] font-bold text-[var(--text-primary)]">
                          {item.progressFa}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Detail Sheet */}
            <section
              aria-label="جزئیات مرسوله انتخاب‌شده"
              className="sh-card glass-panel flex flex-col justify-between gap-4 rounded-[24px] p-5 lg:col-span-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <bdi dir="ltr" className="text-xl font-black text-[var(--text-primary)]">
                      {active.code}
                    </bdi>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {active.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[var(--text-secondary)]">
                    {active.title} · {active.carrier}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href="/hub"
                    className="glass-pill press-feedback inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:text-[#ff571a]"
                  >
                    <Box className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>نمایش در هاب هوشمند</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="press-feedback inline-flex items-center gap-1.5 rounded-full bg-[#ff571a] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>چاپ بارنامه</span>
                  </button>
                </div>
              </div>

              {/* Visual + Sensor Bento */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="sh-visual flex min-h-[210px] items-center justify-center rounded-2xl bg-[var(--surface-subcard)] p-4 md:col-span-7">
                  <img
                    src={active.image}
                    alt={active.title}
                    className="max-h-44 w-auto object-contain drop-shadow-md"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 md:col-span-5">
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3">
                    <Thermometer className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                    <div className="mt-2 text-[10px] text-[var(--text-muted)]">دمای محفظه</div>
                    <div dir="ltr" className="tabular-nums-fa text-end text-base font-black">
                      {active.temp}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3">
                    <Droplets className="h-4 w-4 text-sky-500" aria-hidden="true" />
                    <div className="mt-2 text-[10px] text-[var(--text-muted)]">رطوبت نسبی</div>
                    <div className="tabular-nums-fa text-base font-black">{active.humidity}</div>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3">
                    <Weight className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    <div className="mt-2 text-[10px] text-[var(--text-muted)]">وزن خالص</div>
                    <div className="tabular-nums-fa text-sm font-black">{active.weight}</div>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-3">
                    <ShieldCheck className="h-4 w-4 text-[#16a34a]" aria-hidden="true" />
                    <div className="mt-2 text-[10px] text-[var(--text-muted)]">پلمپ دیجیتال</div>
                    <bdi dir="ltr" className="block truncate text-xs font-black">
                      {active.sealId}
                    </bdi>
                  </div>
                </div>
              </div>

              {/* Route Card & Dimensions */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-glass)] md:col-span-6">
                  <img
                    src="/images/route-terrain-map.png"
                    alt="مسیر حرکت مرسوله"
                    className="h-40 w-full object-cover"
                  />
                  <div className="glass-pill absolute bottom-2.5 start-2.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
                    <MapPin className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                    <span>زمان رسیدن: {active.eta}</span>
                  </div>
                </div>

                <dl className="flex flex-col justify-between rounded-2xl bg-[var(--surface-subcard)] p-4 text-xs md:col-span-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
                    <dt className="text-[var(--text-muted)]">مبدا</dt>
                    <dd className="font-bold text-[var(--text-primary)]">{active.origin}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] py-2">
                    <dt className="text-[var(--text-muted)]">مقصد</dt>
                    <dd className="font-bold text-[var(--text-primary)]">{active.destination}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] py-2">
                    <dt className="text-[var(--text-muted)]">ابعاد کانتینر</dt>
                    <dd className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                      {active.dimensions}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <dt className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                      <Truck className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                      پیشرفت کل
                    </dt>
                    <dd className="tabular-nums-fa font-black text-[#ff571a]">
                      {active.progressFa}
                    </dd>
                  </div>
                </dl>
              </div>
            </section>
          </div>
        </main>
      </div>

      <MobileDock activeId="shipments" />
    </div>
  );
}
