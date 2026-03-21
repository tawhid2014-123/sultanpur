"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/components/layout/Providers";

// ─── Types ────────────────────────────────────────────────────────
export type NoticeCategory = "all" | "academic" | "administrative" | "events" | "results";

export interface Notice {
  id: number;
  title: string;
  title_bn: string;
  description: string;
  description_bn: string;
  category: NoticeCategory;
  pdf_file: string;      // URL to the PDF
  thumbnail?: string;   // Auto-generated preview (optional)
  published_at: string;
  is_important: boolean;
  view_count: number;
  slug: string;
}

// ─── Category Config ──────────────────────────────────────────────
const CATEGORIES: { key: NoticeCategory; label: { bn: string; en: string }; icon: string; color: string }[] = [
  { key: "all",            label: { bn: "সব",          en: "All" },            icon: "📋", color: "slate"   },
  { key: "academic",      label: { bn: "একাডেমিক",   en: "Academic" },       icon: "📚", color: "blue"    },
  { key: "administrative",label: { bn: "প্রশাসনিক",  en: "Administrative" }, icon: "🏛️", color: "violet"  },
  { key: "events",        label: { bn: "অনুষ্ঠান",   en: "Events" },         icon: "🎉", color: "amber"   },
  { key: "results",       label: { bn: "ফলাফল",       en: "Results" },        icon: "📊", color: "emerald" },
];

const COLOR_MAP: Record<string, string> = {
  slate:   "bg-slate-500/10   border-slate-500/20   text-slate-400",
  blue:    "bg-blue-500/10    border-blue-500/20    text-blue-400",
  violet:  "bg-violet-500/10  border-violet-500/20  text-violet-400",
  amber:   "bg-amber-500/10   border-amber-500/20   text-amber-400",
  emerald: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
};

// ─── Mock data (replace with API calls) ───────────────────────────
const MOCK_NOTICES: Notice[] = [
  {
    id: 1, slug: "annual-exam-2025",
    title: "Annual Examination Schedule 2025",
    title_bn: "বার্ষিক পরীক্ষার সময়সূচি ২০২৫",
    description: "The annual examination for all classes will begin on December 1, 2025.",
    description_bn: "সকল শ্রেণির বার্ষিক পরীক্ষা ১ ডিসেম্বর ২০২৫ থেকে শুরু হবে।",
    category: "academic", pdf_file: "/pdfs/annual-exam-2025.pdf",
    published_at: "2025-11-01", is_important: true, view_count: 342,
  },
  {
    id: 2, slug: "sports-day-2025",
    title: "Annual Sports Day 2025",
    title_bn: "বার্ষিক ক্রীড়া দিবস ২০২৫",
    description: "Annual sports day celebration on November 15, 2025.",
    description_bn: "১৫ নভেম্বর ২০২৫ তারিখে বার্ষিক ক্রীড়া দিবস উদযাপিত হবে।",
    category: "events", pdf_file: "/pdfs/sports-day-2025.pdf",
    published_at: "2025-10-28", is_important: false, view_count: 189,
  },
  {
    id: 3, slug: "jsc-result-2025",
    title: "JSC Result Publication Notice",
    title_bn: "জেএসসি ফলাফল প্রকাশের বিজ্ঞপ্তি",
    description: "JSC results will be published on November 25, 2025.",
    description_bn: "জেএসসি ফলাফল ২৫ নভেম্বর ২০২৫ তারিখে প্রকাশিত হবে।",
    category: "results", pdf_file: "/pdfs/jsc-result-2025.pdf",
    published_at: "2025-10-20", is_important: true, view_count: 512,
  },
  {
    id: 4, slug: "admission-2026",
    title: "Class 6 Admission 2026 Notice",
    title_bn: "ষষ্ঠ শ্রেণিতে ভর্তি বিজ্ঞপ্তি ২০২৬",
    description: "Admission test for Class 6 will be held on December 20, 2025.",
    description_bn: "ষষ্ঠ শ্রেণিতে ভর্তি পরীক্ষা ২০ ডিসেম্বর ২০২৫ তারিখে অনুষ্ঠিত হবে।",
    category: "administrative", pdf_file: "/pdfs/admission-2026.pdf",
    published_at: "2025-10-15", is_important: true, view_count: 780,
  },
  {
    id: 5, slug: "class-routine-2025",
    title: "Class Routine (New Session) 2025",
    title_bn: "শ্রেণি রুটিন (নতুন সেশন) ২০২৫",
    description: "New class routine for the 2025 academic session.",
    description_bn: "২০২৫ শিক্ষাবর্ষের নতুন শ্রেণি রুটিন প্রকাশিত হয়েছে।",
    category: "academic", pdf_file: "/pdfs/class-routine-2025.pdf",
    published_at: "2025-01-05", is_important: false, view_count: 421,
  },
  {
    id: 6, slug: "teachers-meeting",
    title: "Monthly Teachers' Meeting Notice",
    title_bn: "মাসিক শিক্ষক সভার বিজ্ঞপ্তি",
    description: "Monthly teachers' meeting on the first Friday of every month.",
    description_bn: "প্রতি মাসের প্রথম শুক্রবার মাসিক শিক্ষক সভা অনুষ্ঠিত হবে।",
    category: "administrative", pdf_file: "/pdfs/teachers-meeting.pdf",
    published_at: "2025-09-28", is_important: false, view_count: 67,
  },
];

// ─── Main Component ───────────────────────────────────────────────
export function NoticeBoard({ limit }: { limit?: number }) {
  const { lang } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<NoticeCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate API fetch
  const fetchNotices = useCallback(async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate network delay
    setNotices(MOCK_NOTICES);
    setLoading(false);
  }, []);

  useEffect(() => { fetchNotices(); }, [fetchNotices]);

  const filtered = notices
    .filter((n) => activeCategory === "all" || n.category === activeCategory)
    .filter((n) => {
      const q = searchQuery.toLowerCase();
      return n.title.toLowerCase().includes(q) || n.title_bn.includes(q);
    })
    .slice(0, limit);

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label">
              {lang === "bn" ? "ঘোষণা" : "Announcements"}
            </p>
            <h2 className="section-title">
              {lang === "bn" ? "নোটিশ বোর্ড" : "Notice Board"}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {lang === "bn"
                ? "সর্বশেষ বিজ্ঞপ্তি ও নোটিশ পিডিএফসহ"
                : "Latest announcements with downloadable PDFs"}
            </p>
          </div>
          {!limit && (
            <div className="relative max-w-xs w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "bn" ? "নোটিশ খুঁজুন..." : "Search notices..."}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500/40 transition-all"
              />
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
                  isActive
                    ? `${COLOR_MAP[cat.color]} border-current`
                    : "border-white/10 bg-white/3 text-slate-500 hover:border-white/20 hover:text-slate-300"
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Notice Grid */}
        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card p-5 h-44 skeleton" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <p className="text-4xl mb-3">📭</p>
            <p>{lang === "bn" ? "কোনো নোটিশ পাওয়া যায়নি" : "No notices found"}</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((notice) => (
              <NoticeCard key={notice.id} notice={notice} lang={lang} />
            ))}
          </div>
        )}

        {/* View All */}
        {limit && (
          <div className="text-center mt-8">
            <Link href="/notices" className="btn-ghost inline-block">
              {lang === "bn" ? "সব নোটিশ দেখুন →" : "View All Notices →"}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── Notice Card ──────────────────────────────────────────────────
function NoticeCard({ notice, lang }: { notice: Notice; lang: "bn" | "en" }) {
  const cat = CATEGORIES.find((c) => c.key === notice.category);
  const colorClass = COLOR_MAP[cat?.color ?? "slate"];

  const formattedDate = new Date(notice.published_at).toLocaleDateString(
    lang === "bn" ? "bn-BD" : "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="glass-card notice-card p-5 flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[10px] font-semibold ${colorClass}`}>
            {cat?.icon} {cat?.label[lang]}
          </span>
          {notice.is_important && (
            <span className="px-2 py-0.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-semibold">
              {lang === "bn" ? "⚠️ জরুরি" : "⚠️ Important"}
            </span>
          )}
        </div>
        <span className="text-slate-600 text-xs whitespace-nowrap">
          👁 {notice.view_count}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-sm font-semibold text-slate-100 leading-snug line-clamp-2">
        {lang === "bn" ? notice.title_bn : notice.title}
      </h3>

      {/* Description */}
      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
        {lang === "bn" ? notice.description_bn : notice.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
        <span className="text-slate-600 text-xs">{formattedDate}</span>
        <div className="flex items-center gap-2">
          <Link
            href={`/notices/${notice.slug}`}
            className="text-xs text-slate-400 hover:text-slate-200 transition-colors"
          >
            {lang === "bn" ? "বিস্তারিত" : "Details"}
          </Link>
          <a
            href={notice.pdf_file}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-all"
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
            </svg>
            PDF
          </a>
        </div>
      </div>
    </div>
  );
}
