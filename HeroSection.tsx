"use client";

import Link from "next/link";
import { useLanguage } from "@/app/components/layout/Providers";

const STATS = [
  { value: "৫৪+", valueEn: "54+", label: { bn: "বছরের ইতিহাস", en: "Years of Legacy" } },
  { value: "১০০০+", valueEn: "1000+", label: { bn: "শিক্ষার্থী", en: "Students" } },
  { value: "৫০+", valueEn: "50+", label: { bn: "শিক্ষক-শিক্ষিকা", en: "Teachers" } },
  { value: "৯৮%", valueEn: "98%", label: { bn: "পাসের হার", en: "Pass Rate" } },
];

export function HeroSection() {
  const { lang } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-16 hero-gradient grid-pattern overflow-hidden">
      {/* Decorative orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #10b981, transparent)" }} />
      <div className="absolute bottom-20 left-5 w-64 h-64 rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #0ea5e9, transparent)" }} />

      {/* Floating accent lines */}
      <div className="absolute top-1/3 left-0 w-px h-32 bg-gradient-to-b from-transparent via-emerald-500/40 to-transparent" />
      <div className="absolute top-1/4 right-0 w-px h-48 bg-gradient-to-b from-transparent via-sky-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 text-xs font-semibold tracking-wider">
                {lang === "bn" ? "ডিজিটাল ক্যাম্পাস · ১৯৭০ থেকে সেবায়" : "Digital Campus · Serving Since 1970"}
              </span>
            </div>

            {/* School Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              {lang === "bn" ? (
                <>
                  <span className="text-slate-100">সুলতানপুর</span>
                  <br />
                  <span className="glow-text" style={{ color: "#10b981" }}>
                    উচ্চ বিদ্যালয়
                  </span>
                </>
              ) : (
                <>
                  <span className="text-slate-100">Sultanpur</span>
                  <br />
                  <span className="glow-text" style={{ color: "#10b981" }}>
                    High School
                  </span>
                </>
              )}
            </h1>

            <p className="text-slate-400 text-base sm:text-lg mb-8 max-w-md leading-relaxed">
              {lang === "bn"
                ? "খলিলপুর বাজার, রাজবাড়ী — শিক্ষা, মেধা ও মূল্যবোধের সমন্বয়ে একটি আধুনিক বিদ্যাপীঠ।"
                : "Khalilpur Bazar, Rajbari — A modern institution blending education, intellect, and values."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <Link href="/notices" className="btn-primary text-white">
                {lang === "bn" ? "📋 নোটিশ দেখুন" : "📋 View Notices"}
              </Link>
              <Link href="/results" className="btn-ghost">
                {lang === "bn" ? "📊 ফলাফল" : "📊 Results"}
              </Link>
              <Link href="/routine" className="btn-ghost">
                {lang === "bn" ? "📅 রুটিন" : "📅 Routine"}
              </Link>
            </div>

            {/* Quick Search Hint */}
            <p className="mt-6 text-slate-600 text-xs">
              {lang === "bn" ? "💡 দ্রুত সার্চের জন্য " : "💡 Press "}
              <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-slate-400 font-mono text-xs">Ctrl+K</kbd>
              {lang === "bn" ? " চাপুন" : " for quick search"}
            </p>
          </div>

          {/* Right: Glassmorphic Info Card */}
          <div className="fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="glass-card glow-border p-6">
              {/* Card header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="section-label">{lang === "bn" ? "স্ট্যাটাস" : "Status"}</p>
                  <h3 className="text-lg font-bold text-slate-100">
                    {lang === "bn" ? "বিদ্যালয়ের তথ্য" : "School Overview"}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 text-xs font-medium">
                    {lang === "bn" ? "সক্রিয়" : "Active"}
                  </span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                {STATS.map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-4 border border-white/5 bg-white/3"
                    style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                  >
                    <p className="text-2xl font-bold text-emerald-400">
                      {lang === "bn" ? stat.value : stat.valueEn}
                    </p>
                    <p className="text-slate-400 text-xs mt-1">{stat.label[lang]}</p>
                  </div>
                ))}
              </div>

              {/* Quick Links */}
              <div className="space-y-2">
                {[
                  { icon: "📋", label: { bn: "সর্বশেষ নোটিশ", en: "Latest Notice" }, href: "/notices", badge: "নতুন" },
                  { icon: "📊", label: { bn: "এসএসসি ফলাফল ২০২৫", en: "SSC Result 2025" }, href: "/results", badge: null },
                  { icon: "📅", label: { bn: "পরীক্ষার রুটিন", en: "Exam Routine" }, href: "/routine", badge: null },
                ].map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:border-emerald-500/20 hover:bg-emerald-500/5 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-sm text-slate-300 group-hover:text-slate-100 transition-colors">
                        {item.label[lang]}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold">
                          {item.badge}
                        </span>
                      )}
                      <svg className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Decorative mini card */}
            <div className="mt-3 glass-card px-4 py-3 flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sm">
                🏛️
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-400">
                  {lang === "bn" ? "স্বীকৃতি · মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর, ঢাকা বোর্ড" : "Affiliated · Secondary Education Board, Dhaka"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <span className="text-slate-600 text-xs">{lang === "bn" ? "স্ক্রোল করুন" : "Scroll"}</span>
        <svg className="w-4 h-4 text-slate-600 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
