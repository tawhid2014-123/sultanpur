"use client";

import { useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Line, Radar, Doughnut } from "react-chartjs-2";
import { useLanguage } from "@/app/components/layout/Providers";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement, PointElement,
  RadialLinearScale, ArcElement, Title, Tooltip, Legend, Filler
);

// ─── Types ────────────────────────────────────────────────────────
interface SubjectResult {
  subject: string;
  subject_bn: string;
  marks: number;
  full_marks: number;
  grade: string;
  gpa: number;
}

interface StudentInsight {
  student_id: string;
  full_name: string;
  full_name_bn: string;
  roll: number;
  class_name: string;
  exam_name: string;
  results: SubjectResult[];
  total_marks: number;
  total_full_marks: number;
  gpa: number;
  position: number;
}

// ─── Mock Student Data ────────────────────────────────────────────
const MOCK_STUDENT: StudentInsight = {
  student_id: "SHS-2025-042",
  full_name: "Riya Sultana",
  full_name_bn: "রিয়া সুলতানা",
  roll: 7,
  class_name: "Class 10 (Science)",
  exam_name: "Annual Examination 2025",
  gpa: 4.75,
  position: 3,
  total_marks: 543,
  total_full_marks: 700,
  results: [
    { subject: "Bengali",        subject_bn: "বাংলা",             marks: 82, full_marks: 100, grade: "A+", gpa: 5.00 },
    { subject: "English",        subject_bn: "ইংরেজি",            marks: 74, full_marks: 100, grade: "A",  gpa: 4.00 },
    { subject: "Mathematics",    subject_bn: "গণিত",              marks: 90, full_marks: 100, grade: "A+", gpa: 5.00 },
    { subject: "Science",        subject_bn: "বিজ্ঞান",           marks: 85, full_marks: 100, grade: "A+", gpa: 5.00 },
    { subject: "Social Studies", subject_bn: "সমাজবিজ্ঞান",      marks: 68, full_marks: 100, grade: "A",  gpa: 4.00 },
    { subject: "Religion",       subject_bn: "ধর্ম ও নৈতিক শিক্ষা",marks: 88, full_marks: 100, grade: "A+", gpa: 5.00 },
    { subject: "ICT",            subject_bn: "তথ্য ও যোগাযোগ প্রযুক্তি",marks: 56, full_marks: 100, grade: "B",  gpa: 3.00 },
  ],
};

const GRADE_COLORS: Record<string, string> = {
  "A+": "#10b981",
  "A":  "#0ea5e9",
  "A-": "#8b5cf6",
  "B":  "#f59e0b",
  "C":  "#f97316",
  "D":  "#ef4444",
  "F":  "#6b7280",
};

export function ResultsAnalytics() {
  const { lang } = useLanguage();
  const [studentId, setStudentId] = useState("");
  const [roll, setRoll] = useState("");
  const [student, setStudent] = useState<StudentInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = async () => {
    if (!roll && !studentId) return;
    setLoading(true);
    setNotFound(false);
    await new Promise((r) => setTimeout(r, 800));
    // In production: fetch from API
    // const res = await fetch(`/api/v1/students/?roll=${roll}&class=10`);
    setStudent(MOCK_STUDENT);
    setLoading(false);
  };

  const percentage = student
    ? Math.round((student.total_marks / student.total_full_marks) * 100)
    : 0;

  // Chart data
  const barData = {
    labels: student?.results.map((r) => lang === "bn" ? r.subject_bn : r.subject) ?? [],
    datasets: [{
      label: lang === "bn" ? "প্রাপ্ত নম্বর" : "Marks Obtained",
      data: student?.results.map((r) => r.marks) ?? [],
      backgroundColor: student?.results.map((r) => GRADE_COLORS[r.grade] + "99") ?? [],
      borderColor: student?.results.map((r) => GRADE_COLORS[r.grade]) ?? [],
      borderWidth: 2,
      borderRadius: 8,
    }],
  };

  const radarData = {
    labels: student?.results.map((r) => lang === "bn" ? r.subject_bn : r.subject) ?? [],
    datasets: [{
      label: lang === "bn" ? "জিপিএ" : "GPA",
      data: student?.results.map((r) => r.gpa) ?? [],
      backgroundColor: "rgba(16,185,129,0.15)",
      borderColor: "#10b981",
      borderWidth: 2,
      pointBackgroundColor: "#10b981",
    }],
  };

  const doughnutData = {
    labels: student?.results.map((r) => r.grade).filter((g, i, a) => a.indexOf(g) === i) ?? [],
    datasets: [{
      data: student
        ? Object.entries(
            student.results.reduce<Record<string, number>>((acc, r) => {
              acc[r.grade] = (acc[r.grade] ?? 0) + 1;
              return acc;
            }, {})
          ).map(([, v]) => v)
        : [],
      backgroundColor: ["#10b981", "#0ea5e9", "#8b5cf6", "#f59e0b", "#ef4444"],
      borderWidth: 0,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#0d1424",
        borderColor: "#1e293b",
        borderWidth: 1,
        titleColor: "#f1f5f9",
        bodyColor: "#94a3b8",
      },
    },
    scales: {
      y: {
        grid: { color: "rgba(148,163,184,0.05)" },
        ticks: { color: "#475569" },
        max: 100,
      },
      x: {
        grid: { display: false },
        ticks: { color: "#475569", font: { size: 10 } },
      },
    },
  };

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="section-label">{lang === "bn" ? "ফলাফল পোর্টাল" : "Results Portal"}</p>
          <h2 className="section-title">
            {lang === "bn" ? "শিক্ষার্থী ইনসাইটস" : "Student Insights"}
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            {lang === "bn"
              ? "রোল নম্বর দিয়ে ফলাফল ও পারফরম্যান্স গ্রাফ দেখুন"
              : "Enter roll number to view results with performance analytics"}
          </p>
        </div>

        {/* Search Panel */}
        <div className="glass-card p-5 mb-8 max-w-xl">
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                {lang === "bn" ? "রোল নম্বর" : "Roll Number"}
              </label>
              <input
                type="number"
                value={roll}
                onChange={(e) => setRoll(e.target.value)}
                placeholder="e.g. 7"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-emerald-500/40 transition-all"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-1 block">
                {lang === "bn" ? "শিক্ষার্থী আইডি (ঐচ্ছিক)" : "Student ID (optional)"}
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="SHS-2025-042"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-emerald-500/40 transition-all"
              />
            </div>
          </div>
          <button
            onClick={handleSearch}
            disabled={loading || (!roll && !studentId)}
            className="btn-primary w-full text-white disabled:opacity-50"
          >
            {loading
              ? (lang === "bn" ? "খোঁজা হচ্ছে..." : "Searching...")
              : (lang === "bn" ? "ফলাফল দেখুন →" : "View Results →")}
          </button>
        </div>

        {/* Results Dashboard */}
        {student && (
          <div className="fade-in space-y-6">
            {/* Student Summary Card */}
            <div className="glass-card p-5 glow-border">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-sky-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl font-bold text-emerald-400">
                    {student.full_name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100">
                      {lang === "bn" ? student.full_name_bn : student.full_name}
                    </h3>
                    <p className="text-slate-500 text-xs">
                      {lang === "bn" ? "রোল: " : "Roll: "}{student.roll} ·{" "}
                      {student.class_name} · {student.student_id}
                    </p>
                    <p className="text-slate-600 text-xs mt-0.5">{student.exam_name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-wrap">
                  {[
                    { label: { bn: "মোট নম্বর", en: "Total Marks" }, value: `${student.total_marks}/${student.total_full_marks}` },
                    { label: { bn: "শতাংশ",     en: "Percentage"  }, value: `${percentage}%` },
                    { label: { bn: "জিপিএ",      en: "GPA"         }, value: student.gpa.toFixed(2) },
                    { label: { bn: "অবস্থান",    en: "Position"    }, value: `#${student.position}` },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <p className="text-xl font-bold text-emerald-400">{stat.value}</p>
                      <p className="text-xs text-slate-500">{stat.label[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-3 gap-5">
              {/* Bar Chart */}
              <div className="glass-card p-5 lg:col-span-2">
                <p className="text-sm font-semibold text-slate-300 mb-4">
                  {lang === "bn" ? "বিষয়ভিত্তিক নম্বর" : "Marks by Subject"}
                </p>
                <Bar data={barData} options={chartOptions as any} />
              </div>

              {/* Grade Doughnut */}
              <div className="glass-card p-5">
                <p className="text-sm font-semibold text-slate-300 mb-4">
                  {lang === "bn" ? "গ্রেড বিতরণ" : "Grade Distribution"}
                </p>
                <Doughnut
                  data={doughnutData}
                  options={{
                    responsive: true,
                    plugins: {
                      legend: { position: "bottom", labels: { color: "#94a3b8", font: { size: 11 } } },
                      tooltip: { backgroundColor: "#0d1424", borderColor: "#1e293b", borderWidth: 1 },
                    },
                    cutout: "65%",
                  }}
                />
              </div>

              {/* Radar Chart */}
              <div className="glass-card p-5 lg:col-span-3">
                <p className="text-sm font-semibold text-slate-300 mb-4">
                  {lang === "bn" ? "দক্ষতা রাডার" : "Performance Radar"}
                </p>
                <div className="max-w-sm mx-auto">
                  <Radar
                    data={radarData}
                    options={{
                      responsive: true,
                      scales: {
                        r: {
                          min: 0, max: 5,
                          ticks: { color: "#475569", stepSize: 1 },
                          grid: { color: "rgba(148,163,184,0.08)" },
                          pointLabels: { color: "#94a3b8", font: { size: 10 } },
                          angleLines: { color: "rgba(148,163,184,0.08)" },
                        },
                      },
                      plugins: {
                        legend: { display: false },
                        tooltip: { backgroundColor: "#0d1424" },
                      },
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Subject Table */}
            <div className="glass-card overflow-hidden">
              <div className="p-4 border-b border-white/5">
                <h3 className="text-sm font-semibold text-slate-300">
                  {lang === "bn" ? "বিস্তারিত ফলাফল" : "Detailed Results"}
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/5">
                      {[
                        { bn: "বিষয়",       en: "Subject"      },
                        { bn: "পূর্ণ নম্বর", en: "Full Marks"   },
                        { bn: "প্রাপ্ত",     en: "Obtained"     },
                        { bn: "গ্রেড",       en: "Grade"        },
                        { bn: "জিপিএ",       en: "GPA"          },
                        { bn: "পারফরম্যান্স", en: "Performance" },
                      ].map((h) => (
                        <th key={h.en} className="px-4 py-3 text-left text-xs text-slate-500 font-medium">
                          {h[lang]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {student.results.map((r, i) => {
                      const pct = Math.round((r.marks / r.full_marks) * 100);
                      return (
                        <tr key={i} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                          <td className="px-4 py-3 text-slate-200 font-medium">
                            {lang === "bn" ? r.subject_bn : r.subject}
                          </td>
                          <td className="px-4 py-3 text-slate-500">{r.full_marks}</td>
                          <td className="px-4 py-3 text-slate-200 font-semibold">{r.marks}</td>
                          <td className="px-4 py-3">
                            <span
                              className="px-2 py-0.5 rounded-lg text-xs font-bold"
                              style={{
                                background: GRADE_COLORS[r.grade] + "20",
                                color: GRADE_COLORS[r.grade],
                                border: `1px solid ${GRADE_COLORS[r.grade]}40`,
                              }}
                            >
                              {r.grade}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-300">{r.gpa.toFixed(2)}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${pct}%`,
                                    background: GRADE_COLORS[r.grade],
                                  }}
                                />
                              </div>
                              <span className="text-xs text-slate-500 w-9 text-right">{pct}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Print Button */}
            <div className="flex justify-end gap-3">
              <button
                onClick={() => window.print()}
                className="btn-ghost text-sm"
              >
                🖨️ {lang === "bn" ? "প্রিন্ট করুন" : "Print Result"}
              </button>
              <button className="btn-primary text-white text-sm">
                📄 {lang === "bn" ? "PDF ডাউনলোড" : "Download PDF"}
              </button>
            </div>
          </div>
        )}

        {notFound && (
          <div className="text-center py-16 text-slate-500">
            <p className="text-4xl mb-3">🔍</p>
            <p>{lang === "bn" ? "কোনো ফলাফল পাওয়া যায়নি" : "No result found for this student"}</p>
          </div>
        )}
      </div>
    </section>
  );
}
