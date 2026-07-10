import { useState } from "react";
import { Search, Pill, AlertCircle, CheckCircle2 } from "lucide-react";
import Navbar from "./Navbar";
import { useSettings } from "./SettingsContext";
import medications from "./data/medications.json";

const page = "min-h-screen bg-white text-slate-800 dark:bg-[#0d1117] dark:text-slate-200";
const card = "rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md dark:border-white/[0.07] dark:bg-[#161b22] dark:hover:border-blue-500/40";
const iconBox = "flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400";
const inputCls = "w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 ps-12 pe-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-white/[0.08] dark:bg-[#0d1117] dark:text-slate-100";
const rxYes = "mt-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400";
const rxNo = "mt-4 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400";

export default function Medications() {
  const settings = useSettings();
  const lang = settings.lang;
  const isAr = lang === "ar";
  const [query, setQuery] = useState("");

  const t = {
    title: isAr ? "بحث عن الأدوية" : "Medications Search",
    subtitle: isAr
      ? "ابحث عن الدواء بالاسم التجاري أو المادة الفعّالة."
      : "Search by brand name or active ingredient.",
    placeholder: isAr ? "بانادول، أوجمنتين..." : "Panadol, Augmentin...",
    rx: isAr ? "يتطلب روشتة" : "Prescription required",
    noRx: isAr ? "بدون روشتة" : "No prescription needed",
    noResults: isAr ? "لا توجد نتائج مطابقة." : "No matching results.",
    currency: isAr ? "ج.م" : "EGP",
    count: (n) => (isAr ? n + " دواء" : n + " medicines"),
  };

  const q = query.trim().toLowerCase();
  const results = medications.filter((m) => {
    if (q === "") return true;
    return (
      m.nameAr.includes(query) ||
      m.nameEn.toLowerCase().includes(q) ||
      m.activeIngredient.toLowerCase().includes(q) ||
      m.categoryAr.includes(query) ||
      m.categoryEn.toLowerCase().includes(q)
    );
  });

  return (
    <div className={page} dir={isAr ? "rtl" : "ltr"}>
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{t.subtitle}</p>

        {/* Search box */}
        <div className="relative mt-6">
          <Search className="absolute top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 start-4" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className={inputCls}
          />
        </div>

        <p className="mt-4 text-xs font-semibold text-slate-400 dark:text-slate-500">
          {t.count(results.length)}
        </p>

        {/* Results */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {results.map((m) => (
            <div key={m.id} className={card}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className={iconBox}>
                    <Pill className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {isAr ? m.nameAr : m.nameEn}
                  </h3>
                </div>
                <span className="shrink-0 font-extrabold text-blue-600 dark:text-blue-400">
                  {m.price} {t.currency}
                </span>
              </div>

              <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">
                {isAr ? m.categoryAr : m.categoryEn} • {m.activeIngredient}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {isAr ? m.descAr : m.descEn}
              </p>

              <span className={m.rxRequired ? rxYes : rxNo}>
                {m.rxRequired ? <AlertCircle className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                {m.rxRequired ? t.rx : t.noRx}
              </span>
            </div>
          ))}
        </div>

        {results.length === 0 && (
          <p className="mt-10 text-center text-sm text-slate-400 dark:text-slate-500">
            {t.noResults}
          </p>
        )}
      </main>
    </div>
  );
}
