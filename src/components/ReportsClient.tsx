"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Download, FileSpreadsheet, Filter, Search } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { REPORT_MANIFESTS } from "@/data/logistics";
import { MobileDock } from "./MobileDock";
import { TopNavBar } from "./TopNavBar";

gsap.registerPlugin(useGSAP);

export function ReportsClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [filterStatus, setFilterStatus] = useState<string>("همه");
  const [query, setQuery] = useState("");
  const [exportedNote, setExportedNote] = useState(false);

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".rep-row", {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: rootRef }
  );

  const filtered = REPORT_MANIFESTS.filter((row) => {
    const matchesStatus = filterStatus === "همه" || row.status === filterStatus;
    const matchesQuery =
      !query.trim() ||
      row.code.toLowerCase().includes(query.toLowerCase()) ||
      row.corridor.includes(query) ||
      row.carrier.includes(query);
    return matchesStatus && matchesQuery;
  });

  const exportCsv = () => {
    const header = "کد مرسوله,مسیر,ناوگان,وزن,وضعیت,ریسک تأخیر,به‌روزرسانی";
    const lines = filtered.map((r) =>
      [r.code, r.corridor, r.carrier, r.weight, r.status, r.delayRisk, r.updatedAt].join(",")
    );
    const blob = new Blob(["\uFEFF" + [header, ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "trucko-manifests.csv";
    a.click();
    URL.revokeObjectURL(url);
    setExportedNote(true);
    window.setTimeout(() => setExportedNote(false), 2500);
  };

  return (
    <div
      ref={rootRef}
      className="min-h-screen bg-[var(--surface-canvas)] p-2 pb-20 sm:p-3.5 lg:pb-3.5"
    >
      <div className="mx-auto flex min-h-[calc(100vh-1.75rem)] max-w-[1440px] flex-col overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)]">
        <TopNavBar activeId="reports" variant="command" />

        <main className="flex-1 space-y-4 px-4 pt-2 pb-6 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff571a]/12 text-[#ff571a]">
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  گزارش‌ها و بارنامه‌های عملیاتی
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  مدیریت اسناد ترخیص، وزن محموله‌ها و خروجی اکسل
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={exportCsv}
              className="press-feedback focus-ring-brand inline-flex items-center gap-2 rounded-full bg-[#ff571a] px-4 py-2 text-xs font-bold text-white shadow-md shadow-[#ff571a]/30"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{exportedNote ? "فایل CSV آماده شد" : "دریافت خروجی CSV"}</span>
            </button>
          </div>

          {/* Filters */}
          <div className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-[22px] p-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="ms-1 inline-flex items-center gap-1 text-xs font-bold text-[var(--text-secondary)]">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                وضعیت:
              </span>
              {["همه", "در مسیر", "تحویل‌شده", "ترخیص گمرکی", "نیاز به بازبینی"].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilterStatus(st)}
                  className={`press-feedback rounded-full px-3 py-1.5 text-xs font-semibold ${
                    filterStatus === st
                      ? "bg-[#ff571a] text-white"
                      : "bg-[var(--surface-subcard-muted)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="flex w-full items-center gap-2 rounded-full bg-[var(--surface-subcard)] px-3 py-1.5 sm:w-64">
              <Search className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جست‌وجوی کد یا مسیر..."
                aria-label="جست‌وجو در گزارش‌ها"
                className="w-full bg-transparent text-xs focus:outline-none"
              />
            </div>
          </div>

          {/* Semantic RTL Table */}
          <div className="glass-panel overflow-x-auto rounded-[24px] p-4">
            <table className="w-full min-w-[680px] border-collapse text-start text-xs">
              <caption className="sr-only">فهرست بارنامه‌های فعال تراکو</caption>
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[11px] font-bold text-[var(--text-muted)]">
                  <th scope="col" className="pb-3 pe-3 text-start">کد محموله</th>
                  <th scope="col" className="pb-3 px-3 text-start">مسیر حرکت</th>
                  <th scope="col" className="pb-3 px-3 text-start">ناوگان</th>
                  <th scope="col" className="pb-3 px-3 text-start">وزن خالص</th>
                  <th scope="col" className="pb-3 px-3 text-start">وضعیت</th>
                  <th scope="col" className="pb-3 px-3 text-start">ریسک تأخیر</th>
                  <th scope="col" className="pb-3 ps-3 text-end">به‌روزرسانی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    className="rep-row transition-colors hover:bg-[var(--surface-subcard)]"
                  >
                    <td className="py-3.5 pe-3 font-extrabold text-[var(--text-primary)]">
                      <Link href="/shipments" className="hover:text-[#ff571a] transition-colors">
                        <bdi dir="ltr">{row.code}</bdi>
                      </Link>
                    </td>
                    <td className="px-3 py-3.5 font-semibold text-[var(--text-primary)]">
                      {row.corridor}
                    </td>
                    <td className="px-3 py-3.5 text-[var(--text-secondary)]">{row.carrier}</td>
                    <td className="tabular-nums-fa px-3 py-3.5 font-bold text-[var(--text-primary)]">
                      {row.weight}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold ${
                          row.status === "تحویل‌شده"
                            ? "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400"
                            : row.status === "نیاز به بازبینی"
                              ? "bg-red-500/12 text-red-600 dark:text-red-400"
                              : "bg-[#ff571a]/12 text-[#ff571a]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="tabular-nums-fa px-3 py-3.5 font-semibold text-[var(--text-secondary)]">
                      {row.delayRisk}
                    </td>
                    <td className="ps-3 py-3.5 text-end text-[var(--text-muted)]">
                      {row.updatedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      <MobileDock activeId="reports" />
    </div>
  );
}
