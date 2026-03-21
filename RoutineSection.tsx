"use client";

import { useState } from "react";
import { useLanguage } from "@/app/components/layout/Providers";

const DAYS = {
  bn: ["শনিবার", "রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার"],
  en: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
};

const PERIODS = [
  { period: 1, time: "8:00–8:45"   },
  { period: 2, time: "8:45–9:30"   },
  { period: 3, time: "9:30–10:15"  },
  { period: 4, time: "10:15–10:30", isBreak: true },
  { period: 5, time: "10:30–11:15" },
  { period: 6, time: "11:15–12:00" },
  { period: 7, time: "12:00–12:45" },
];

// Routine data per class (Class 10 example)
const ROUTINE: Record<string, Record<number, (string | null)[]>> = {
  "10": {
    1: ["Bengali",  "Math",     "English",  null,    "Science",   "Social",  "Religion" ],
    2: ["Math",     "Science",  "Bengali",  null,    "English",   "ICT",     "Math"     ],
    3: ["English",  "Bengali",  "Math",     null,    "Religion",  "Science", "Social"   ],
    4: ["Science",  "English",  "Social",   null,    "Math",      "Bengali", "ICT"      ],
    5: ["Social",   "Religion", "Science",  null,    "Bengali",   "Math",    "English"  ],
    6: ["ICT",      "Social",   "Religion", null,    "Math",      "English", "Science"  ],
  },
};

const SUBJECT_COLORS: Record<string, string> = {
  "Bengali":   "#10b981",
  "Math":      "#0ea5e9",
  "English":   "#8b5cf6",
  "Science":   "#f59e0b",
  "Social":    "#ec4899",
  "Religion":  "#14b8a6",
  "ICT":       "#f97316",
};

const CLASSES = [
  { id: "6",  label: { bn: "ষষ্ঠ শ্রেণি",   en: "Class 6"  } },
  { id: "7",  label: { bn: "সপ্তম শ্রেণি",  en: "Class 7"  } },
  { id: "8",  label: { bn: "অষ্টম শ্রেণি",   en: "Class 8"  } },
  { id: "9",  label: { bn: "নবম শ্রেণি",    en: "Class 9"  } },
  { id: "10", label: { bn: "দশম শ্রেণি",    en: "Class 10" } },
];

export function RoutineSection() {
  const { lang } = useLanguage();
  const [selectedClass, setSelectedClass] = useState("10");
  const [highlightSubject, setHighlightSubject] = useState<string | null>(null);

  const routine = ROUTINE[selectedClass] ?? ROUTINE["10"];
  const days = DAYS[lang];

  const subjects = Object.keys(SUBJECT_COLORS);

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{lang === "bn" ? "সময়সূচি" : "Schedule"}</p>
            <h2 className="section-title">
              {lang === "bn" ? "শ্রেণি রুটিন" : "Class Routine"}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {lang === "bn" ? "শনিবার থেকে বৃহস্পতিবার · ৮:০০ AM – ১২:৪৫ PM" : "Saturday to Thursday · 8:00 AM – 12:45 PM"}
            </p>
          </div>
          <a
            href={`/pdfs/routine-class-${selectedClass}.pdf`}
            className="btn-primary text-white text-sm"
            download
          >
            ⬇ {lang === "bn" ? "PDF ডাউনলোড" : "Download PDF"}
          </a>
        </div>

        {/* Class Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CLASSES.map((cls) => (
            <button
              key={cls.id}
              onClick={() => setSelectedClass(cls.id)}
              className={`px-4 py-2 rounded-xl border text-sm font-semibold transition-all ${
                selectedClass === cls.id
                  ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-400"
                  : "border-white/10 bg-white/3 text-slate-500 hover:border-white/20 hover:text-slate-300"
              }`}
            >
              {cls.label[lang]}
            </button>
          ))}
        </div>

        {/* Subject Legend + Filter */}
        <div className="flex flex-wrap gap-2 mb-5">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setHighlightSubject(highlightSubject === sub ? null : sub)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-all ${
                highlightSubject === sub
                  ? "border-current opacity-100"
                  : highlightSubject
                  ? "opacity-30 border-white/10"
                  : "border-white/10 opacity-80"
              }`}
              style={{ color: SUBJECT_COLORS[sub] }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: SUBJECT_COLORS[sub] }}
              />
              {sub}
            </button>
          ))}
          {highlightSubject && (
            <button
              onClick={() => setHighlightSubject(null)}
              className="px-2.5 py-1 rounded-lg border border-white/10 text-slate-500 text-[11px]"
            >
              ✕ {lang === "bn" ? "সব দেখান" : "Show all"}
            </button>
          )}
        </div>

        {/* Routine Table — scrollable on mobile */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs min-w-[640px]">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="px-3 py-3 text-left text-slate-500 font-medium w-24">
                    {lang === "bn" ? "পিরিয়ড" : "Period"}
                  </th>
                  <th className="px-3 py-3 text-left text-slate-500 font-medium w-24">
                    {lang === "bn" ? "সময়" : "Time"}
                  </th>
                  {days.map((day) => (
                    <th key={day} className="px-3 py-3 text-left text-slate-500 font-medium">
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERIODS.map(({ period, time, isBreak }) => {
                  if (isBreak) {
                    return (
                      <tr key="break" className="border-b border-white/5 bg-white/2">
                        <td colSpan={8} className="px-3 py-2 text-center text-slate-600 text-[10px] font-semibold tracking-wider">
                          ── {lang === "bn" ? "বিরতি (১৫ মিনিট)" : "Break (15 minutes)"} ──
                        </td>
                      </tr>
                    );
                  }

                  const daySubjects: (string | null)[] = days.map((_, di) => {
                    const dayIndex = di + 1;
                    const periodSubjects = routine[dayIndex];
                    if (!periodSubjects) return null;
                    // Map period number considering break
                    const adjustedPeriod = period > 3 ? period - 1 : period;
                    return periodSubjects[adjustedPeriod - 1] ?? null;
                  });

                  return (
                    <tr key={period} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                      <td className="px-3 py-2.5 text-slate-600 font-semibold">P{period}</td>
                      <td className="px-3 py-2.5 text-slate-600 whitespace-nowrap">{time}</td>
                      {daySubjects.map((sub, di) => {
                        const color = sub ? SUBJECT_COLORS[sub] : null;
                        const dim = highlightSubject && sub !== highlightSubject;

                        return (
                          <td
                            key={di}
                            className={`px-3 py-2.5 transition-opacity ${dim ? "opacity-20" : ""}`}
                          >
                            {sub ? (
                              <span
                                className="inline-block px-2 py-0.5 rounded-lg font-semibold text-[10px] whitespace-nowrap"
                                style={{
                                  background: color + "20",
                                  color: color ?? "#94a3b8",
                                  border: `1px solid ${color}40`,
                                }}
                              >
                                {sub}
                              </span>
                            ) : (
                              <span className="text-slate-700">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Assembly note */}
        <p className="text-slate-600 text-xs mt-3 text-center">
          ⏰ {lang === "bn"
            ? "প্রতিদিন ৭:৫০ AM-এ সমাবেশ শুরু হয়। জাতীয় সঙ্গীত বাধ্যতামূলক।"
            : "Assembly begins at 7:50 AM daily. National anthem is mandatory."}
        </p>
      </div>
    </section>
  );
}
