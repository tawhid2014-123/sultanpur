"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/app/components/layout/Providers";

const NAV_LINKS = [
  { href: "/", label: { bn: "হোম", en: "Home" } },
  { href: "/notices", label: { bn: "নোটিশ বোর্ড", en: "Notice Board" } },
  { href: "/routine", label: { bn: "রুটিন", en: "Routine" } },
  { href: "/results", label: { bn: "ফলাফল", en: "Results" } },
  { href: "/teachers", label: { bn: "শিক্ষক মণ্ডলী", en: "Teachers" } },
  { href: "/gallery", label: { bn: "গ্যালারি", en: "Gallery" } },
  { href: "/about", label: { bn: "আমাদের সম্পর্কে", en: "About Us" } },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();
  const { lang, toggleLang } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // CMD+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
      if (e.key === "Escape") setCmdOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "glass-nav shadow-lg shadow-black/20" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/20 transition-all">
                <span className="text-emerald-400 text-lg font-bold">স</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-slate-100 leading-tight">
                  {lang === "bn" ? "সুলতানপুর উচ্চ বিদ্যালয়" : "Sultanpur High School"}
                </p>
                <p className="text-[10px] text-emerald-400 tracking-wider">
                  {lang === "bn" ? "খলিলপুর বাজার, রাজবাড়ী" : "Khalilpur Bazar, Rajbari"}
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    pathname === link.href
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                  }`}
                >
                  {link.label[lang]}
                </Link>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2">
              {/* CMD+K Search Button */}
              <button
                onClick={() => setCmdOpen(true)}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 text-xs hover:border-emerald-500/30 transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span>{lang === "bn" ? "খুঁজুন" : "Search"}</span>
                <kbd className="hidden md:inline px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono">⌘K</kbd>
              </button>

              {/* Language Toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-slate-300 hover:border-emerald-500/30 hover:text-emerald-400 transition-all"
              >
                {lang === "bn" ? "EN" : "বাং"}
              </button>

              {/* Admin Login */}
              <Link
                href="/admin"
                className="hidden sm:block px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold hover:bg-emerald-500/20 transition-all"
              >
                {lang === "bn" ? "প্রশাসক" : "Admin"}
              </Link>

              {/* Mobile Menu */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden glass-nav border-t border-white/5 px-4 py-3">
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    pathname === link.href
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  {link.label[lang]}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* CMD+K Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-[15vh] px-4"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-xl glass-card glow-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 p-4 border-b border-white/10">
              <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "bn" ? "নোটিশ, রুটিন বা শিক্ষক খুঁজুন..." : "Search notices, routines, teachers..."}
                className="flex-1 bg-transparent text-slate-100 placeholder-slate-500 text-sm outline-none"
              />
              <kbd className="px-2 py-1 rounded bg-white/5 text-[10px] text-slate-500 font-mono">ESC</kbd>
            </div>

            <div className="p-2 max-h-72 overflow-y-auto">
              {searchQuery === "" ? (
                <div className="p-4 text-center text-slate-500 text-sm">
                  {lang === "bn" ? "টাইপ করুন এবং সার্চ করুন..." : "Start typing to search..."}
                </div>
              ) : (
                <CommandResults query={searchQuery} lang={lang} />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Quick command palette results (mock — connect to API in production)
function CommandResults({ query, lang }: { query: string; lang: "bn" | "en" }) {
  const mockResults = [
    { type: "notice", title: { bn: "বার্ষিক পরীক্ষার নোটিশ ২০২৫", en: "Annual Exam Notice 2025" }, href: "/notices/annual-exam-2025" },
    { type: "routine", title: { bn: "এসএসসি রুটিন ২০২৫", en: "SSC Routine 2025" }, href: "/routine" },
    { type: "teacher", title: { bn: "মো. করিম স্যার — গণিত", en: "Md. Karim Sir — Mathematics" }, href: "/teachers" },
  ].filter((r) =>
    r.title.en.toLowerCase().includes(query.toLowerCase()) ||
    r.title.bn.includes(query)
  );

  const typeIcons: Record<string, string> = {
    notice: "📋",
    routine: "📅",
    teacher: "👨‍🏫",
  };

  if (mockResults.length === 0) {
    return <p className="p-4 text-center text-slate-500 text-sm">{lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি" : "No results found"}</p>;
  }

  return (
    <div className="flex flex-col gap-1">
      {mockResults.map((r, i) => (
        <Link
          key={i}
          href={r.href}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all"
        >
          <span className="text-lg">{typeIcons[r.type]}</span>
          <div>
            <p className="text-sm text-slate-200">{r.title[lang]}</p>
            <p className="text-xs text-slate-500 capitalize">{r.type}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
