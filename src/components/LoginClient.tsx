"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowLeft, KeyRound, Lock, Phone, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

gsap.registerPlugin(useGSAP);

export function LoginClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [authMode, setAuthMode] = useState<"password" | "otp">("password");
  const [identifier, setIdentifier] = useState("+98 912 345 6789");
  const [secret, setSecret] = useState("••••••••");

  useGSAP(
    () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      gsap.from(".login-card", {
        y: 20,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: rootRef }
  );

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div
      ref={rootRef}
      className="flex min-h-screen items-center justify-center bg-[var(--surface-canvas)] p-3 sm:p-6"
    >
      <div className="relative grid w-full max-w-[1160px] grid-cols-1 overflow-hidden rounded-[28px] border border-[var(--border-glass)] bg-[var(--surface-frame)] shadow-[var(--shadow-glass)] lg:grid-cols-12">
        {/* Background Diorama Subtle Texture */}
        <img
          src="/images/warehouse-iso.png"
          alt=""
          aria-hidden="true"
          style={{ filter: "var(--warehouse-filter)" }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />

        {/* Visual Showcase Side */}
        <div className="login-card relative z-10 hidden flex-col justify-between p-8 lg:col-span-7 lg:flex">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff571a] text-white shadow-md shadow-[#ff571a]/35">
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
              <span className="text-xl font-black text-[var(--text-primary)]">تراکو</span>
            </div>

            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-[#16a34a]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              شبکه پایش فعال
            </span>
          </div>

          <div className="my-6 glass-panel rounded-[24px] p-5">
            <img
              src="/images/rail-containers.png"
              alt="ناوگان ریلی تراکو"
              className="mx-auto h-52 w-auto object-contain"
            />
            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5">
                <div className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                  ۱۲٬۳۲۱
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">محموله امروز</div>
              </div>
              <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5">
                <div className="tabular-nums-fa text-base font-black text-[#ff571a]">۹۶٫۴٪</div>
                <div className="text-[10px] text-[var(--text-muted)]">تحویل به‌موقع</div>
              </div>
              <div className="rounded-2xl bg-[var(--surface-subcard)] p-2.5">
                <div className="tabular-nums-fa text-base font-black text-[var(--text-primary)]">
                  ۶۴
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">انبار فعال</div>
              </div>
            </div>
          </div>

          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            سامانه یکپارچه فرمان لجستیک، پایش کانتینر و مدیریت هوشمند ناوگان
          </p>
        </div>

        {/* Auth Form Panel */}
        <div className="login-card relative z-10 flex items-center justify-center p-5 sm:p-8 lg:col-span-5">
          <div className="glass-panel-strong w-full rounded-[26px] p-6">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h1 className="text-lg font-black text-[var(--text-primary)]">
                  ورود به پنل فرمان
                </h1>
                <p className="text-xs text-[var(--text-secondary)]">
                  اطلاعات اپراتور ناوگان را وارد کنید
                </p>
              </div>
              <ThemeToggle />
            </div>

            {/* Mode Switch */}
            <div className="mb-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-[var(--surface-subcard-muted)] p-1">
              <button
                type="button"
                onClick={() => setAuthMode("password")}
                className={`press-feedback rounded-xl py-2 text-xs font-bold ${
                  authMode === "password"
                    ? "bg-[#ff571a] text-white shadow-sm"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                رمز عبور
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("otp")}
                className={`press-feedback rounded-xl py-2 text-xs font-bold ${
                  authMode === "otp"
                    ? "bg-[#ff571a] text-white shadow-sm"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                کد یک‌بارمصرف
              </button>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="operator-phone"
                  className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
                >
                  شماره موبایل یا کد پرسنلی
                </label>
                <div className="flex items-center gap-2 rounded-2xl bg-[var(--surface-subcard)] px-3.5 py-2.5 ring-1 ring-[var(--border-subtle)] focus-within:ring-[#ff571a]">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  <input
                    id="operator-phone"
                    type="text"
                    dir="ltr"
                    autoComplete="username"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    className="w-full bg-transparent text-start text-xs font-bold text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="operator-secret"
                  className="mb-1.5 block text-xs font-bold text-[var(--text-primary)]"
                >
                  {authMode === "password" ? "رمز عبور" : "کد تأیید پیامکی"}
                </label>
                <div className="flex items-center gap-2 rounded-2xl bg-[var(--surface-subcard)] px-3.5 py-2.5 ring-1 ring-[var(--border-subtle)] focus-within:ring-[#ff571a]">
                  {authMode === "password" ? (
                    <Lock className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  ) : (
                    <KeyRound className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  )}
                  <input
                    id="operator-secret"
                    type={authMode === "password" ? "password" : "text"}
                    dir="ltr"
                    autoComplete={authMode === "password" ? "current-password" : "one-time-code"}
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                    className="w-full bg-transparent text-start text-xs font-bold text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="press-feedback focus-ring-brand flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#ff571a] to-[#ff7d47] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#ff571a]/30"
              >
                <span>ورود به داشبورد تراکو</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            <button
              type="button"
              onClick={() => router.push("/")}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface-subcard)] py-2.5 text-xs font-bold text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)] hover:text-[#ff571a]"
            >
              <img
                src="/images/avatar-supervisor.png"
                alt="آرش مرادی"
                className="h-5 w-5 rounded-full object-cover"
              />
              <span>ورود سریع به عنوان آرش مرادی</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
