"use client";

import Link from "next/link";
import { useLanguage } from "@/app/components/layout/Providers";

const FOOTER_LINKS = {
  quick: [
    { href: "/notices",  label: { bn: "নোটিশ বোর্ড",     en: "Notice Board"  } },
    { href: "/routine",  label: { bn: "রুটিন",             en: "Routine"       } },
    { href: "/results",  label: { bn: "ফলাফল",             en: "Results"       } },
    { href: "/teachers", label: { bn: "শিক্ষক মণ্ডলী",    en: "Teachers"      } },
    { href: "/gallery",  label: { bn: "গ্যালারি",          en: "Gallery"       } },
  ],
  contact: [
    { icon: "📍", text: { bn: "খলিলপুর বাজার, রাজবাড়ী, বাংলাদেশ", en: "Khalilpur Bazar, Rajbari, Bangladesh" } },
    { icon: "📞", text: { bn: "+৮৮০-XXXX-XXXXXX",                    en: "+880-XXXX-XXXXXX" } },
    { icon: "✉️", text: { bn: "sultanpurhs@edu.bd",                   en: "sultanpurhs@edu.bd" } },
  ],
};

export function Footer() {
  const { lang } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#040810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <span className="text-emerald-400 text-xl font-bold">স</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-100">
                  {lang === "bn" ? "সুলতানপুর উচ্চ বিদ্যালয়" : "Sultanpur High School"}
                </h3>
                <p className="text-xs text-slate-500">Est. 1970</p>
              </div>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              {lang === "bn"
                ? "আমরা শিক্ষার্থীদের মেধা ও মানসিক বিকাশে প্রতিশ্রুতিবদ্ধ। একটি কাগজমুক্ত ডিজিটাল ক্যাম্পাসের দিকে আমাদের অগ্রযাত্রা।"
                : "Committed to nurturing student intellect and character. Marching towards a fully paperless digital campus."}
            </p>

            {/* Established badge */}
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/3 border border-white/8">
              <span className="text-slate-400 text-xs">🏛️</span>
              <span className="text-slate-500 text-xs">
                {lang === "bn" ? "ঢাকা শিক্ষা বোর্ড অনুমোদিত" : "Affiliated with Dhaka Education Board"}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-slate-300 font-semibold text-sm mb-4">
              {lang === "bn" ? "দ্রুত লিঙ্ক" : "Quick Links"}
            </h4>
            <ul className="space-y-2">
              {FOOTER_LINKS.quick.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-500 text-sm hover:text-emerald-400 transition-colors"
                  >
                    {link.label[lang]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-slate-300 font-semibold text-sm mb-4">
              {lang === "bn" ? "যোগাযোগ" : "Contact"}
            </h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.contact.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-sm mt-0.5">{item.icon}</span>
                  <span className="text-slate-500 text-xs leading-relaxed">{item.text[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-slate-600 text-xs text-center sm:text-left">
              © {year} {lang === "bn" ? "সুলতানপুর উচ্চ বিদ্যালয়। সর্বস্বত্ব সংরক্ষিত।" : "Sultanpur High School. All rights reserved."}
            </p>

            {/* ★ Developer Credit — Hardcoded as required ★ */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card glow-border">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-sky-500 flex items-center justify-center text-[10px] font-bold text-white">
                T
              </div>
              <div className="text-xs">
                <span className="text-slate-500">
                  {lang === "bn" ? "নকশা ও নির্মাণ " : "Designed & Built by "}
                </span>
                <a
                  href="https://github.com/tawhid-tasin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Tawhid Islam Tasin
                </a>
                <span className="text-slate-600 ml-1">— Lead Architect</span>
              </div>
            </div>
          </div>

          {/* Tech Stack credit */}
          <p className="text-center text-slate-700 text-[10px] mt-4 tracking-wider">
            POWERED BY NEXT.JS 14 · DJANGO REST FRAMEWORK · POSTGRESQL · TAILWIND CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
