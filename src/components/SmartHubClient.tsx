"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Link from "next/link";
import {
  ArrowUpLeft,
  BarChart2,
  Box,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Copy,
  Cuboid,
  FileText,
  Home,
  Image as ImageIcon,
  LayoutGrid,
  LogOut,
  Map as MapIcon,
  MapPin,
  Mic,
  Minus,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  RotateCcw,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Truck,
  Zap,
  Droplets,
} from "lucide-react";
import { useRef, useState } from "react";
import { CONTAINER_UNITS, toFaDigits } from "@/data/logistics";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  showContainers?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    text: "کانتینرهای فعال در حال جابه‌جایی و محموله‌های در مسیر را نمایش بده.",
  },
  {
    id: "m2",
    role: "assistant",
    text: "حتماً! وضعیت کانتینرهای فعال و در مسیر ناوگان در ادامه نمایش داده شده است:",
    showContainers: true,
  },
  {
    id: "m3",
    role: "user",
    text: "کانتینر اول را روی واگن اصلی بررسی و بارگیری کن.",
  },
];

export function SmartHubClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [is3DView, setIs3DView] = useState(false);
  const [hotspotOpen, setHotspotOpen] = useState(false);
  const [mapZoom, setMapZoom] = useState(1.06);
  const [searchQuery, setSearchQuery] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [promptInput, setPromptInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const activeContainer = CONTAINER_UNITS[selectedIdx];

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".hub-reveal", {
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

  const switchContainer = (nextIdx: number) => {
    setSelectedIdx(nextIdx);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      gsap.fromTo(
        ".hero-train-visual",
        { x: -18, opacity: 0.65 },
        { x: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      );
    }
  };

  const sendPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean || isThinking) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setPromptInput("");
    setIsThinking(true);

    window.setTimeout(() => {
      let reply = `پایش لحظه‌ای کانتینر ${activeContainer.code} نشان می‌دهد دما (${activeContainer.temperature}) و رطوبت (${activeContainer.humidity}) کاملاً پایدار است.`;
      if (clean.includes("دما") || clean.includes("سرد")) {
        reply = `دمای مخزن کانتینر ${activeContainer.code} روی ${activeContainer.temperature} تثبیت شده و رطوبت روی ${activeContainer.humidity} قرار دارد.`;
      } else if (clean.includes("مسیر") || clean.includes("سوخت")) {
        reply = `مسیر هوشمند از ${activeContainer.routeOrigin} به ${activeContainer.routeDest} فعال شد و ${activeContainer.fuelSaved} ثبت شده است.`;
      } else if (clean.includes("کانتینر") || clean.includes("واگن")) {
        const next = (selectedIdx + 1) % CONTAINER_UNITS.length;
        switchContainer(next);
        reply = `نمای واگن روی کانتینر ${CONTAINER_UNITS[next].code} تنظیم شد؛ وضعیت فعلی: ${CONTAINER_UNITS[next].status}.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          text: reply,
        },
      ]);
      setIsThinking(false);
    }, 650);
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 md:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        {/* Top Bar with centered AI Search Pill matching 1.png */}
        <TopNavBar
          activeId="hub"
          variant="hub"
          searchValue={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={(val) => sendPrompt(val)}
        />

        {/* Sub-Header Row matching 1.png */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="text-xl font-black text-[#ff571a]">هوش مصنوعی</span>
            <span className="text-sm font-bold text-[#ff571a]" aria-hidden="true">
              ←
            </span>
            <h1 className="text-base font-extrabold text-[var(--text-primary)] sm:text-lg">
              هاب لجستیک هوشمند
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)]">
              <Truck className="h-3.5 w-3.5 text-[var(--text-primary)] rtl-flip" aria-hidden="true" />
              <span>نمای کانتینر</span>
            </div>

            <button
              type="button"
              onClick={() => setIs3DView((v) => !v)}
              aria-pressed={is3DView}
              className={`press-feedback focus-ring-brand inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                is3DView
                  ? "bg-[#ff571a] text-white shadow-md shadow-[#ff571a]/30"
                  : "glass-pill text-[var(--text-primary)]"
              }`}
            >
              <Cuboid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{is3DView ? "نمای جانبی" : "نمای سه‌بعدی"}</span>
            </button>
          </div>
        </div>

        {/* Main 3-Zone Hub Grid: Rail (Start/Right in RTL) + Visual Canvas + AI Agent (End/Left in RTL) */}
        <div className="grid flex-1 grid-cols-1 gap-3.5 px-4 pb-4 sm:px-6 lg:grid-cols-12">
          {/* START RAIL + CENTER CANVAS */}
          <div className="flex gap-3 lg:col-span-8">
            {/* Slim Floating Icon Rail (matching 1.png left rail, placed at RTL start/right!) */}
            <aside
              aria-label="نوار ابزار هاب"
              className="hidden flex-col items-center justify-between py-2 sm:flex"
            >
              <div className="flex flex-col items-center gap-2 rounded-full p-1.5 glass-pill">
                <Link
                  href="/hub"
                  aria-label="نمای اصلی هاب"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full bg-[#ff571a] text-white shadow-md shadow-[#ff571a]/35"
                >
                  <Home className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/"
                  aria-label="مرکز فرمان"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/fleet"
                  aria-label="زمان‌بندی و ناوگان"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => sendPrompt("وضعیت مصرف انرژی و سوخت را بررسی کن")}
                  aria-label="مصرف انرژی"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  href="/fleet"
                  aria-label="رهگیری حمل‌ونقل"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <Truck className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
                <Link
                  href="/analytics"
                  aria-label="تحلیل عملکرد"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <BarChart2 className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/reports"
                  aria-label="گزارش‌های موجودی"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="flex flex-col items-center gap-2 rounded-full p-1.5 glass-pill">
                <Link
                  href="/reports"
                  aria-label="تنظیمات ناوگان"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[var(--text-primary)]"
                >
                  <Settings className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/"
                  aria-label="بازگشت به فرمان"
                  className="press-feedback flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-secondary)] hover:bg-black/5 hover:text-[#ff571a]"
                >
                  <LogOut className="h-4 w-4 rtl-flip" aria-hidden="true" />
                </Link>
              </div>
            </aside>

            {/* MAIN VISUAL STAGE */}
            <div className="relative flex flex-1 flex-col justify-between gap-3.5">
              {/* Top Hero Stage: Rail Containers + 2x2 Glass KPI Bento + Controls */}
              <div className="relative min-h-[340px] overflow-hidden rounded-[24px] bg-gradient-to-b from-black/[0.02] to-black/[0.05] p-3 dark:from-white/[0.02] dark:to-white/[0.04] sm:min-h-[360px]">
                {/* Hero Railcar Image */}
                <div className="pointer-events-none absolute inset-0 flex items-end justify-end overflow-hidden">
                  <div
                    className="hero-train-visual relative h-full w-full transition-transform duration-500 ease-out"
                    style={{
                      transform: `scale(${zoom}) ${is3DView ? "perspective(1100px) rotateY(8deg) rotateX(3deg)" : ""}`,
                    }}
                  >
                    <img
                      src="/images/rail-containers.png"
                      alt="واگن ریلی با کانتینرهای دوقلوی هوشمند تراکو"
                      className="h-full w-full object-contain object-bottom"
                    />
                    {/* Stenciled industrial code badge matching 1.png */}
                    <div
                      dir="ltr"
                      className="pointer-events-none absolute bottom-14 end-[14%] hidden text-start font-mono text-[11px] font-black tracking-widest text-white/35 sm:block"
                    >
                      {activeContainer.code}
                    </div>
                  </div>
                </div>

                {/* Interactive Dark `+` Hotspot on upper container */}
                <div className="relative z-20 flex h-full flex-col justify-between">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    {/* 2x2 Frosted Glass KPI Bento (1.png) */}
                    <div className="hub-reveal grid w-full max-w-[300px] grid-cols-2 gap-2.5">
                      <div className="glass-panel-strong rounded-2xl p-3">
                        <div className="flex items-center justify-between text-[var(--text-secondary)]">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="mt-2.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          سلامت کانتینر
                        </div>
                        <div className="tabular-nums-fa text-lg font-black text-[var(--text-primary)]">
                          {activeContainer.health}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {activeContainer.healthNote}
                        </div>
                      </div>

                      <div className="glass-panel-strong rounded-2xl p-3">
                        <div className="flex items-center justify-between text-[var(--text-secondary)]">
                          <Thermometer className="h-4 w-4" aria-hidden="true" />
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="mt-2.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          دما
                        </div>
                        <div
                          dir="ltr"
                          className="tabular-nums-fa text-end text-lg font-black text-[var(--text-primary)]"
                        >
                          {activeContainer.temperature}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {activeContainer.tempNote}
                        </div>
                      </div>

                      <div className="glass-panel-strong rounded-2xl p-3">
                        <div className="flex items-center justify-between text-[var(--text-secondary)]">
                          <Droplets className="h-4 w-4" aria-hidden="true" />
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="mt-2.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          رطوبت
                        </div>
                        <div className="tabular-nums-fa text-lg font-black text-[var(--text-primary)]">
                          {activeContainer.humidity}
                        </div>
                        <div className="text-[10px] text-[var(--text-muted)]">
                          {activeContainer.humidityNote}
                        </div>
                      </div>

                      <div className="glass-panel-strong rounded-2xl p-3">
                        <div className="flex items-center justify-between text-[var(--text-secondary)]">
                          <Calendar className="h-4 w-4" aria-hidden="true" />
                          <ArrowUpLeft className="h-3.5 w-3.5" aria-hidden="true" />
                        </div>
                        <div className="mt-2.5 text-[11px] font-medium text-[var(--text-secondary)]">
                          آخرین بازرسی
                        </div>
                        <div className="tabular-nums-fa text-xs font-black text-[var(--text-primary)]">
                          {activeContainer.lastInspection}
                        </div>
                        <div className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                          {activeContainer.inspectionNote}
                        </div>
                      </div>
                    </div>

                    {/* Interactive Hotspot + on the container */}
                    <div className="relative mt-16 me-16 sm:mt-20 sm:me-28">
                      <button
                        type="button"
                        onClick={() => setHotspotOpen((o) => !o)}
                        aria-label="بازرسی جزئیات بخش بالایی کانتینر"
                        aria-expanded={hotspotOpen}
                        className="press-feedback focus-ring-brand flex h-10 w-10 items-center justify-center rounded-full bg-[#141821]/90 text-white shadow-xl ring-4 ring-white/40 hover:bg-[#ff571a]"
                      >
                        <Plus
                          className={`h-4 w-4 transition-transform duration-200 ${
                            hotspotOpen ? "rotate-45" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {hotspotOpen && (
                        <div className="glass-panel-strong absolute top-12 end-0 z-30 w-56 rounded-2xl p-3 text-xs">
                          <div className="font-extrabold text-[var(--text-primary)]">
                            پلمپ هوشمند و حسگر لرزش
                          </div>
                          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                            پلمپ الکترونیکی فعال است. وزن خالص بار: ۲۴٫۸ تن.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Floating Zoom / Reset / Container Carousel Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <div className="glass-pill inline-flex items-center gap-1 rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
                        aria-label="کوچک‌نمایی"
                        className="press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-subcard-muted)]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setZoom((z) => Math.min(1.35, Number((z + 0.1).toFixed(2))))}
                        aria-label="بزرگ‌نمایی"
                        className="press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-subcard-muted)]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setZoom(1);
                          setIs3DView(false);
                        }}
                        className="press-feedback inline-flex items-center gap-1 rounded-full bg-[var(--surface-subcard)] px-2.5 py-1 text-[11px] font-bold text-[var(--text-primary)] shadow-xs"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        <span>بازنشانی نما</span>
                      </button>
                    </div>

                    <div className="glass-pill inline-flex items-center gap-1 rounded-full p-1">
                      <button
                        type="button"
                        onClick={() =>
                          switchContainer(
                            (selectedIdx - 1 + CONTAINER_UNITS.length) % CONTAINER_UNITS.length
                          )
                        }
                        aria-label="کانتینر قبلی"
                        className="press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-subcard-muted)]"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="tabular-nums-fa px-2 text-[11px] font-bold text-[var(--text-secondary)]">
                        {toFaDigits(selectedIdx + 1)} از {toFaDigits(CONTAINER_UNITS.length)}
                      </span>
                      <button
                        type="button"
                        onClick={() => switchContainer((selectedIdx + 1) % CONTAINER_UNITS.length)}
                        aria-label="کانتینر بعدی"
                        className="press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--surface-subcard-muted)]"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Pair: Container Details + AI Route Optimization */}
              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-12">
                {/* Container Details Card */}
                <section
                  aria-label="جزئیات کانتینر"
                  className="hub-reveal glass-panel rounded-[24px] p-4 md:col-span-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/[0.04] text-[var(--text-secondary)] dark:bg-white/[0.08]">
                        <Box className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                        جزئیات کانتینر
                      </h2>
                    </div>
                    <button
                      type="button"
                      aria-label="گزینه‌های کانتینر"
                      onClick={() => switchContainer((selectedIdx + 1) % CONTAINER_UNITS.length)}
                      className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-black/5"
                    >
                      <MoreVertical className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3">
                    <div className="text-[10px] font-medium text-[var(--text-muted)]">
                      شناسه کانتینر
                    </div>
                    <bdi
                      dir="ltr"
                      className="block text-base font-black text-[var(--text-primary)]"
                    >
                      {activeContainer.code}
                    </bdi>
                  </div>

                  <div className="my-2 flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-black/[0.025] p-2 dark:bg-white/[0.04]">
                    <img
                      src={activeContainer.image}
                      alt={`کانتینر ${activeContainer.code}`}
                      className="h-full w-auto object-contain"
                    />
                  </div>

                  <dl className="space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
                      <dt className="text-[var(--text-muted)]">نوع</dt>
                      <dd className="font-bold text-[var(--text-primary)]">
                        {activeContainer.type}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
                      <dt className="text-[var(--text-muted)]">وضعیت</dt>
                      <dd className="inline-flex items-center gap-1.5 font-bold text-[#16a34a]">
                        <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
                        {activeContainer.status}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
                      <dt className="text-[var(--text-muted)]">موقعیت</dt>
                      <dd className="font-bold text-[var(--text-primary)]">
                        {activeContainer.location}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between">
                      <dt className="text-[var(--text-muted)]">زمان در مسیر</dt>
                      <dd className="tabular-nums-fa font-bold text-[var(--text-primary)]">
                        {activeContainer.inTransit}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* AI Route Optimization Map Card */}
                <section
                  aria-label="بهینه‌سازی هوشمند مسیر"
                  className="hub-reveal glass-panel flex flex-col justify-between rounded-[24px] p-4 md:col-span-7"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-black/[0.04] text-[var(--text-secondary)] dark:bg-white/[0.08]">
                        <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <h2 className="text-[13px] font-extrabold text-[var(--text-primary)]">
                        بهینه‌سازی هوشمند مسیر
                      </h2>
                    </div>
                    <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                      {activeContainer.routeOrigin} ← {activeContainer.routeDest}
                    </span>
                  </div>

                  <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-2xl border border-white/70">
                    <img
                      src="/images/route-terrain-map.png"
                      alt="نقشه سه‌بعدی مسیر ریلی بهینه‌سازی‌شده"
                      className="h-full w-full object-cover transition-transform duration-500"
                      style={{ transform: `scale(${mapZoom})` }}
                    />

                    {/* Top Floating Optimization Pills */}
                    <div className="absolute top-3 start-3 flex flex-col gap-1.5">
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold text-[var(--text-primary)]">
                        <Sparkles className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                        بهینه‌سازی هوش مصنوعی
                      </span>
                      <span className="glass-pill tabular-nums-fa inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold text-[var(--text-primary)]">
                        <Zap className="h-3 w-3 text-[#16a34a]" aria-hidden="true" />
                        {activeContainer.fuelSaved}
                      </span>
                    </div>

                    {/* Pulsing Destination Pin */}
                    <div className="absolute top-7 end-8 flex flex-col items-center">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff571a] text-white shadow-lg ring-4 ring-white/80">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>

                    {/* Map Zoom Controls */}
                    <div className="glass-pill absolute bottom-3 inset-x-0 mx-auto inline-flex w-fit items-center gap-1 rounded-full p-1">
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.max(1.02, Number((z - 0.08).toFixed(2))))}
                        aria-label="کوچک‌نمایی نقشه"
                        className="press-feedback flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/5"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setMapZoom((z) => Math.min(1.4, Number((z + 0.08).toFixed(2))))}
                        aria-label="بزرگ‌نمایی نقشه"
                        className="press-feedback flex h-6 w-6 items-center justify-center rounded-full hover:bg-black/5"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* END COLUMN (Left side in RTL): AI AGENT PANEL */}
          <aside
            aria-label="دستیار هوشمند"
            className="hub-reveal glass-panel flex flex-col justify-between rounded-[24px] p-4 lg:col-span-4"
          >
            <div>
              {/* Agent Header */}
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#ff571a]" aria-hidden="true" />
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    دستیار هوشمند
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setMessages(INITIAL_MESSAGES)}
                    aria-label="شروع گفت‌وگوی جدید"
                    className="glass-pill press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="تنظیمات دستیار"
                    className="glass-pill press-feedback flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <MoreVertical className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="my-2.5 text-center text-[10px] font-medium text-[var(--text-muted)]">
                امروز، ۱۵:۳۲
              </div>

              {/* Conversation Thread */}
              <div className="thin-scroll max-h-[380px] space-y-3 overflow-y-auto pe-1">
                {messages.map((msg) =>
                  msg.role === "user" ? (
                    <div key={msg.id} className="flex flex-col items-start gap-1">
                      <div className="flex items-start gap-2">
                        <img
                          src="/images/avatar-supervisor.png"
                          alt="ناظر ناوگان"
                          className="mt-1 h-7 w-7 shrink-0 rounded-full object-cover"
                        />
                        <div className="rounded-2xl rounded-ts-sm bg-gradient-to-br from-[#ff571a]/10 to-purple-500/10 px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)]">
                          {msg.text}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 ps-9 text-[var(--text-muted)]">
                        <button
                          type="button"
                          onClick={() => navigator.clipboard?.writeText(msg.text)}
                          aria-label="کپی پیام"
                          className="hover:text-[var(--text-primary)]"
                        >
                          <Copy className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPromptInput(msg.text)}
                          aria-label="ویرایش پیام"
                          className="hover:text-[var(--text-primary)]"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="space-y-2.5">
                      <div className="flex items-start gap-2">
                        <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[conic-gradient(from_140deg,#ff571a,#ffb86b,#c084fc,#60a5fa,#ff571a)] text-white shadow-sm">
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <div className="flex-1 rounded-2xl bg-[var(--surface-subcard)] p-3 text-xs leading-relaxed text-[var(--text-primary)] shadow-xs">
                          <p>{msg.text}</p>

                          {msg.showContainers && (
                            <div className="mt-3">
                              <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold text-[var(--text-secondary)]">
                                <Sparkles className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                                <span>کانتینرهای اخیر</span>
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                {CONTAINER_UNITS.slice(0, 2).map((unit, idx) => (
                                  <button
                                    key={unit.id}
                                    type="button"
                                    onClick={() => switchContainer(idx)}
                                    className={`press-feedback rounded-xl border p-2 text-start transition-colors ${
                                      selectedIdx === idx
                                        ? "border-[#ff571a]/50 bg-[#ff571a]/[0.08]"
                                        : "border-[var(--border-subtle)] bg-[var(--surface-subcard)] hover:border-[#ff571a]/30"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-1">
                                      <bdi
                                        dir="ltr"
                                        className="truncate text-[10px] font-extrabold text-[var(--text-primary)]"
                                      >
                                        {unit.shortCode}
                                      </bdi>
                                      <span className="shrink-0 rounded-full bg-[var(--surface-subcard-muted)] px-1.5 py-0.5 text-[9px] font-semibold text-[var(--text-secondary)]">
                                        {unit.status}
                                      </span>
                                    </div>
                                    <div className="my-1.5 flex h-12 items-center justify-center">
                                      <img
                                        src={unit.image}
                                        alt={unit.code}
                                        className="h-full w-auto object-contain"
                                      />
                                    </div>
                                    <div className="flex items-center justify-between text-[9px] text-[var(--text-muted)]">
                                      <span>{unit.routeOrigin}</span>
                                      <span>{unit.status}</span>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                )}

                {isThinking && (
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="h-6 w-6 animate-spin rounded-full bg-[conic-gradient(from_140deg,#ff571a,#ffb86b,#c084fc,#60a5fa,#ff571a)]" />
                    <span>دستیار در حال تحلیل ناوگان است...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Suggested Prompts + Iridescent Composer (matching 1.png) */}
            <div className="mt-3 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {["گزارش دما و رطوبت", "بهینه‌سازی مسیر", "تغییر واگن"].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => sendPrompt(chip)}
                    className="press-feedback rounded-full bg-black/[0.04] px-2.5 py-1 text-[10px] font-semibold text-[var(--text-secondary)] hover:bg-[#ff571a]/12 hover:text-[#ff571a] dark:bg-white/[0.06]"
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(promptInput);
                }}
                className="ai-composer-ring rounded-[20px] p-3 shadow-sm"
              >
                <div className="mb-1.5 flex items-center justify-between text-[10px]">
                  <span className="inline-flex items-center gap-1 font-bold text-[var(--text-secondary)]">
                    <Sparkles className="h-3 w-3 text-[#ff571a]" aria-hidden="true" />
                    دستیار تراکو
                  </span>
                  <span className="rounded-full bg-[#ff571a]/10 px-2 py-0.5 font-semibold text-[#ff571a]">
                    هوش مصنوعی
                  </span>
                </div>

                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="هر سؤالی درباره کانتینرها دارید بپرسید..."
                  aria-label="پرسش از دستیار هوشمند"
                  className="w-full bg-transparent py-1 text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />

                <div className="mt-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                    <button
                      type="button"
                      onClick={() => sendPrompt("یک کانتینر جدید به فهرست اضافه کن")}
                      aria-label="افزودن مورد"
                      className="press-feedback flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.04] hover:text-[var(--text-primary)] dark:bg-white/[0.07]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => sendPrompt("نمای سه‌بعدی کانتینر را تحلیل کن")}
                      aria-label="تحلیل تصویر"
                      className="press-feedback flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.04] hover:text-[var(--text-primary)] dark:bg-white/[0.07]"
                    >
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => sendPrompt("گزارش سریع مسیر بندرعباس")}
                      aria-label="ورودی صوتی"
                      className="press-feedback flex h-7 w-7 items-center justify-center rounded-full bg-black/[0.04] hover:text-[var(--text-primary)] dark:bg-white/[0.07]"
                    >
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="submit"
                    aria-label="ارسال پیام"
                    className="press-feedback focus-ring-brand flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#ff6a2b] to-[#f24405] text-white shadow-md shadow-[#ff571a]/35"
                  >
                    <Send className="h-3.5 w-3.5 rtl-flip" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </div>
          </aside>
        </div>
      </div>

      <MobileDock activeId="hub" />
    </div>
  );
}
