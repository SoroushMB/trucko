"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowUp,
  BatteryCharging,
  Check,
  Clock,
  Fuel,
  Gauge,
  Layers,
  MapPin,
  PackageCheck,
  Route,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { DOCK_BAYS, FLOW_ROUTES, PERFORMANCE_BARS } from "@/data/logistics";
import { DottedWorldMap } from "./DottedWorldMap";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

export function FlowClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedRouteIdx, setSelectedRouteIdx] = useState(0);
  const route = FLOW_ROUTES[selectedRouteIdx];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".flow-card", {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".flow-bar", {
        scaleY: 0,
        transformOrigin: "bottom center",
        duration: 0.65,
        stagger: 0.05,
        ease: "power3.out",
      });

      gsap.to(".flow-pulse", {
        scale: 1.55,
        opacity: 0,
        duration: 1.7,
        repeat: -1,
        ease: "power2.out",
      });
    },
    { scope: rootRef }
  );

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="flow" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          {/* Page Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff571a]/12 text-[#ff571a]">
                <Route className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  جریان زنده لجستیک و کریدورها
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  پایش لحظه‌ای مسیرهای ترانزیتی، اسکله‌های بارگیری و گلوگاه‌های گمرکی
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FLOW_ROUTES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRouteIdx(idx)}
                  className={`press-feedback focus-ring-brand rounded-full px-3.5 py-1.5 text-xs font-bold ${
                    selectedRouteIdx === idx
                      ? "bg-[#ff571a] text-white shadow-md shadow-[#ff571a]/30"
                      : "glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <bdi dir="ltr">{item.code}</bdi>
                </button>
              ))}
            </div>
          </div>

          {/* Row 1: Corridor Map + Live Loading Dock Bays */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Corridor Live Map */}
            <section
              aria-label="نقشه کریدور فعال"
              className="flow-card glass-panel relative flex flex-col justify-between overflow-hidden rounded-[24px] p-5 lg:col-span-7"
            >
              <DottedWorldMap className="pointer-events-none absolute inset-0 m-auto h-[85%] w-[95%] text-[var(--text-secondary)] opacity-55" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="inline-flex items-center gap-2">
                    <span className="rounded-full bg-[#ff571a]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#ff571a]">
                      {route.status}
                    </span>
                    <bdi dir="ltr" className="text-sm font-black text-[var(--text-primary)]">
                      {route.code}
                    </bdi>
                  </div>
                  <h2 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                    {route.title}
                  </h2>
                </div>

                <Link
                  href="/shipments"
                  className="glass-pill press-feedback focus-ring-brand inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-[var(--text-primary)] hover:text-[#ff571a]"
                >
                  <PackageCheck className="h-3.5 w-3.5 text-[#ff571a]" aria-hidden="true" />
                  <span>مشاهده بارنامه کامل</span>
                </Link>
              </div>

              {/* Animated SVG Route Arc */}
              <div className="relative z-10 my-5 flex flex-col items-stretch justify-between gap-3 rounded-2xl bg-[var(--surface-subcard)] p-4 shadow-xs sm:flex-row sm:items-center sm:gap-2">
                <div className="text-start">
                  <div className="text-[10px] text-[var(--text-muted)]">مبدا حرکت</div>
                  <div className="text-xs font-extrabold text-[var(--text-primary)]">
                    {route.origin}
                  </div>
                </div>

                <div className="relative mx-2 flex-1 min-h-[44px]">
                  <svg viewBox="0 0 260 44" className="h-11 w-full overflow-visible" aria-hidden="true">
                    <path
                      d="M 10 28 Q 130 2 250 28"
                      fill="none"
                      stroke="rgba(148,163,184,0.35)"
                      strokeDasharray="5 5"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 10 28 Q 130 2 250 28"
                      fill="none"
                      stroke="#ff571a"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray="280"
                      strokeDashoffset={280 - (280 * route.progress) / 100}
                    />
                  </svg>
                  <div className="absolute top-1.5 inset-x-0 mx-auto flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ff571a] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-md">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="flow-pulse absolute inset-0 rounded-full bg-white" />
                      <span className="relative h-2 w-2 rounded-full bg-white" />
                    </span>
                    <span>{route.hub}</span>
                  </div>
                </div>

                <div className="text-end">
                  <div className="text-[10px] text-[var(--text-muted)]">مقصد نهایی</div>
                  <div className="text-xs font-extrabold text-[var(--text-primary)]">
                    {route.destination}
                  </div>
                </div>
              </div>

              {/* Progress + Telemetry */}
              <div className="relative z-10 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="bg-hatch-subtle relative h-5 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)] p-0.5">
                    <div
                      className="flex h-full items-center justify-end rounded-full bg-gradient-to-l from-[#ff571a] to-[#ff8c52] px-1 transition-all duration-500"
                      style={{ width: `${route.progress}%` }}
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#ff571a] shadow-xs">
                        <Truck className="h-2.5 w-2.5 rtl-flip" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                  <span className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                    {route.progressFa}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5 text-start">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                      <Gauge className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                      <span>سرعت میانگین</span>
                    </div>
                    <div className="tabular-nums-fa mt-1 text-xs font-extrabold text-[var(--text-primary)]">
                      {route.speed}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5 text-start">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                      <Fuel className="h-3 w-3 text-[#16a34a]" aria-hidden="true" />
                      <span>بهینه‌سازی سوخت</span>
                    </div>
                    <div className="tabular-nums-fa mt-1 text-xs font-extrabold text-[var(--text-primary)]">
                      {route.fuelSaved}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5 text-start">
                    <div className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                      <Clock className="h-3 w-3 text-[#ffae2b]" aria-hidden="true" />
                      <span>وضعیت پایش</span>
                    </div>
                    <div className="mt-1 text-xs font-extrabold text-[#16a34a]">آنلاین و پایدار</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Live Dock Bays Card with blue semi-trucks */}
            <section
              aria-label="اسکله‌های بارگیری زنده"
              className="flow-card glass-panel flex flex-col justify-between rounded-[24px] p-5 lg:col-span-5"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)]">
                      <Truck className="h-4 w-4 rtl-flip" aria-hidden="true" />
                    </span>
                    <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                      اسکله‌های بارگیری زنده
                    </h2>
                  </div>
                  <span className="tabular-nums-fa inline-flex items-center gap-1 text-xs font-bold text-[#16a34a]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    ۱٬۳۴۹ جایگاه آزاد
                  </span>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)]">
                  <img
                    src="/images/logistics-flow-trucks.jpg"
                    alt="نمای سه‌بعدی اسکله‌های بارگیری ناوگان تراکو"
                    className="h-36 w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-3.5 space-y-2.5">
                {DOCK_BAYS.map((bay) => (
                  <div
                    key={bay.id}
                    className="rounded-2xl bg-[var(--surface-subcard)] p-3 shadow-xs"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="font-extrabold text-[var(--text-primary)]">
                        {bay.bayName}{" "}
                        <bdi dir="ltr" className="ms-1 text-[11px] font-bold text-[#ff571a]">
                          {bay.truckCode}
                        </bdi>
                      </div>
                      <span className="text-[10px] font-semibold text-[var(--text-muted)]">
                        {bay.eta}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      {bay.cargoTitle}
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface-subcard-muted)]">
                        <div
                          className="h-full rounded-full bg-gradient-to-l from-[#ff571a] to-[#ffae2b]"
                          style={{ width: `${bay.progress}%` }}
                        />
                      </div>
                      <span className="tabular-nums-fa text-[11px] font-extrabold text-[var(--text-primary)]">
                        {bay.progressLabel}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Row 2: Checkpoints Timeline + Throughput Bars */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <section
              aria-label="ایستگاه‌های رهگیری مسیر"
              className="flow-card glass-panel rounded-[24px] p-5 lg:col-span-6"
            >
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                  زنجیره ایستگاه‌ها و گمرک
                </h2>
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  مسیر انتخاب‌شده
                </span>
              </div>

              <ol className="relative space-y-3 pe-1">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 bottom-5 start-[21px] w-px border-s border-dashed border-slate-400/50"
                />
                {route.checkpoints.map((cp) => (
                  <li
                    key={cp.place}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface-subcard)] p-3"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          cp.done
                            ? "bg-[#ff571a] text-white"
                            : "bg-[var(--surface-subcard-muted)] text-[var(--text-muted)]"
                        }`}
                      >
                        {cp.done ? (
                          <Check className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                        )}
                      </span>
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {cp.place}
                      </span>
                    </div>
                    <span className="tabular-nums-fa text-[11px] font-bold text-[var(--text-secondary)]">
                      ساعت {cp.time}
                    </span>
                  </li>
                ))}
              </ol>
            </section>

            <section
              aria-label="توان عملیاتی نوار نقاله و ناوگان"
              className="flow-card glass-panel flex flex-col justify-between rounded-[24px] p-5 lg:col-span-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BatteryCharging className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    توان عملیاتی کریدورها
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#16a34a]">
                  <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                  +۱۲٫۴٪ رشد جابه‌جایی
                </span>
              </div>

              <div className="my-3 grid grid-cols-12 items-center gap-3">
                <div className="col-span-5 overflow-hidden rounded-2xl border border-[var(--border-glass)]">
                  <img
                    src="/images/route-terrain-map.png"
                    alt="مسیر ریلی کریدور کوهستانی"
                    className="h-36 w-full object-cover"
                  />
                </div>
                <div className="col-span-7 grid grid-cols-6 items-end gap-2">
                  {PERFORMANCE_BARS.map((bar, idx) => (
                    <div key={bar.month} className="flex flex-col items-center gap-1.5">
                      <div className="bg-hatch-subtle flex h-28 w-full max-w-[26px] items-end rounded-full bg-[var(--surface-subcard-muted)] p-0.5">
                        <div
                          className={`flow-bar w-full rounded-full ${
                            idx % 2 === 0
                              ? "bg-gradient-to-t from-[#ff571a] to-[#ff7d47]"
                              : "bg-gradient-to-t from-[#ff9f1a] to-[#ffc247]"
                          }`}
                          style={{ height: `${bar.shipments}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-[var(--text-muted)]">
                        {bar.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <MobileDock activeId="flow" />
    </div>
  );
}
