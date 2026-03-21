"use client";

import Image from "next/image";
import { useLanguage } from "@/app/components/layout/Providers";
import { useTeachers, type Teacher } from "@/lib/api";
import { useState } from "react";

const DESIGNATION_ORDER: Record<string, number> = {
  headmaster: 0,
  assistant_head: 1,
  senior_teacher: 2,
  teacher: 3,
  assistant_teacher: 4,
};

const DESIGNATION_LABELS: Record<string, { bn: string; en: string }> = {
  headmaster:       { bn: "প্রধান শিক্ষক",          en: "Head Master"           },
  assistant_head:   { bn: "সহকারী প্রধান শিক্ষক",   en: "Asst. Head Master"     },
  senior_teacher:   { bn: "সিনিয়র শিক্ষক",          en: "Senior Teacher"        },
  teacher:          { bn: "শিক্ষক",                  en: "Teacher"               },
  assistant_teacher:{ bn: "সহকারী শিক্ষক",           en: "Assistant Teacher"     },
};

// Mock data for development (remove when backend is connected)
const MOCK_TEACHERS: Teacher[] = [
  { id:1, full_name:"Md. Abdul Karim",  full_name_bn:"মো. আব্দুল করিম",  designation:"headmaster",       subject:"Bengali",    subject_bn:"বাংলা",       order:0, photo:undefined, email:"karim@sultanpurhs.edu.bd" },
  { id:2, full_name:"Nasima Begum",     full_name_bn:"নাসিমা বেগম",       designation:"assistant_head",   subject:"English",    subject_bn:"ইংরেজি",       order:1, photo:undefined, email:"" },
  { id:3, full_name:"Md. Rafiqul Islam",full_name_bn:"মো. রফিকুল ইসলাম", designation:"senior_teacher",   subject:"Mathematics",subject_bn:"গণিত",         order:2, photo:undefined, email:"" },
  { id:4, full_name:"Fatema Khatun",    full_name_bn:"ফাতেমা খাতুন",     designation:"teacher",          subject:"Science",    subject_bn:"বিজ্ঞান",      order:3, photo:undefined, email:"" },
  { id:5, full_name:"Md. Jakir Hossain",full_name_bn:"মো. জাকির হোসেন",  designation:"teacher",          subject:"Social Science",subject_bn:"সমাজবিজ্ঞান",order:4, photo:undefined, email:"" },
  { id:6, full_name:"Shirin Akter",     full_name_bn:"শিরিন আক্তার",     designation:"teacher",          subject:"Religion",   subject_bn:"ধর্ম",         order:5, photo:undefined, email:"" },
  { id:7, full_name:"Md. Helal Uddin",  full_name_bn:"মো. হেলাল উদ্দিন", designation:"assistant_teacher",subject:"Arts",       subject_bn:"চারু ও কারুকলা",order:6, photo:undefined, email:"" },
  { id:8, full_name:"Rokeya Khanam",    full_name_bn:"রোকেয়া খানম",     designation:"assistant_teacher",subject:"Home Science",subject_bn:"গার্হস্থ্য বিজ্ঞান",order:7, photo:undefined, email:"" },
];

export function TeachersGrid() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState("");

  // Try API, fall back to mock
  const { data, isLoading } = useTeachers(search || undefined);
  const teachers: Teacher[] = data?.results ?? MOCK_TEACHERS;

  const filtered = teachers
    .filter((t) =>
      search === "" ||
      t.full_name.toLowerCase().includes(search.toLowerCase()) ||
      t.full_name_bn.includes(search) ||
      t.subject.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => (DESIGNATION_ORDER[a.designation] ?? 9) - (DESIGNATION_ORDER[b.designation] ?? 9));

  // Group by designation
  const grouped = filtered.reduce<Record<string, Teacher[]>>((acc, t) => {
    const key = t.designation;
    if (!acc[key]) acc[key] = [];
    acc[key].push(t);
    return acc;
  }, {});

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="section-label">{lang === "bn" ? "আমাদের শিক্ষকগণ" : "Our Educators"}</p>
            <h2 className="section-title">
              {lang === "bn" ? "শিক্ষক মণ্ডলী" : "Teaching Staff"}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              {lang === "bn"
                ? `মোট ${filtered.length} জন শিক্ষক-শিক্ষিকা`
                : `${filtered.length} dedicated educators`}
            </p>
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === "bn" ? "শিক্ষক খুঁজুন..." : "Search teachers..."}
            className="w-full sm:max-w-xs bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500/40 transition-all"
          />
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass-card h-52 skeleton" />
            ))}
          </div>
        ) : (
          Object.entries(DESIGNATION_ORDER)
            .filter(([key]) => grouped[key]?.length)
            .map(([desig]) => (
              <div key={desig} className="mb-10">
                {/* Group label */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-sm font-semibold text-emerald-400">
                    {DESIGNATION_LABELS[desig]?.[lang] ?? desig}
                  </span>
                  <div className="flex-1 h-px bg-white/5" />
                  <span className="text-xs text-slate-600">{grouped[desig].length}</span>
                </div>

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {grouped[desig].map((teacher) => (
                    <TeacherCard key={teacher.id} teacher={teacher} lang={lang} />
                  ))}
                </div>
              </div>
            ))
        )}
      </div>
    </section>
  );
}

function TeacherCard({ teacher, lang }: { teacher: Teacher; lang: "bn" | "en" }) {
  const initials = teacher.full_name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  const desigLabel = DESIGNATION_LABELS[teacher.designation]?.[lang] ?? teacher.designation;
  const isHead = teacher.designation === "headmaster";

  return (
    <div className={`glass-card p-5 flex flex-col items-center text-center gap-3 notice-card ${
      isHead ? "glow-border" : ""
    }`}>
      {/* Avatar */}
      <div className={`relative w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 ${
        isHead
          ? "ring-2 ring-emerald-500/40"
          : "bg-white/5 border border-white/10"
      }`}>
        {teacher.photo ? (
          <Image src={teacher.photo} alt={teacher.full_name} fill className="object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-sky-500/10">
            <span className="text-xl font-bold text-emerald-400">{initials}</span>
          </div>
        )}
        {isHead && (
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-[10px]">
            ★
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <h3 className="text-sm font-semibold text-slate-100 leading-tight">
          {lang === "bn" ? teacher.full_name_bn : teacher.full_name}
        </h3>
        <p className="text-xs text-emerald-400 mt-0.5">
          {lang === "bn" ? teacher.subject_bn || teacher.subject : teacher.subject}
        </p>
        <p className="text-[10px] text-slate-600 mt-1">{desigLabel}</p>
      </div>

      {/* Email */}
      {teacher.email && (
        <a
          href={`mailto:${teacher.email}`}
          className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors truncate w-full"
        >
          {teacher.email}
        </a>
      )}
    </div>
  );
}
