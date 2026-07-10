import { useEffect, useRef } from "react";
import { MapPin, Phone, Clock, Star } from "lucide-react";
import L from "leaflet";
import Navbar from "./Navbar";
import { useSettings } from "./SettingsContext";
import pharmacies from "./data/pharmacies.json";

const page = "min-h-screen bg-white text-slate-800 dark:bg-[#0d1117] dark:text-slate-200";
const mapBox = "lg:col-span-8 h-[450px] overflow-hidden rounded-3xl border border-slate-200 dark:border-white/[0.06]";
const listBox = "lg:col-span-4 flex max-h-[450px] flex-col gap-3 overflow-y-auto";
const card = "rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/[0.07] dark:bg-[#161b22]";
const badgeOpen = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400";
const badgeClosed = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-500";

export default function Pharmacies() {
  const settings = useSettings();
  const lang = settings.lang;
  const isAr = lang === "ar";
  const mapRef = useRef(null);
  const mapInst = useRef(null);

  const t = {
    title: isAr ? "الصيدليات القريبة" : "Nearby Pharmacies",
    subtitle: isAr
      ? "صيدليات القاهرة الكبرى المعتمدة على الخريطة."
      : "Verified Greater Cairo pharmacies on the map.",
    open: isAr ? "مفتوحة الآن" : "Open now",
    closed: isAr ? "مغلقة حالياً" : "Closed",
  };

  useEffect(() => {
    // Fix the default marker icons (Leaflet needs these URLs set manually with bundlers)
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
      iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
      shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    });

    if (mapRef.current && !mapInst.current) {
      mapInst.current = L.map(mapRef.current).setView([30.06, 31.23], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap",
      }).addTo(mapInst.current);

      pharmacies.forEach((p) => {
        const isOpen = p.status === "open";
        const marker = L.marker([p.lat, p.lng]).addTo(mapInst.current);
        marker.bindPopup(
          `<div style="min-width:160px"><b>${isAr ? p.nameAr : p.nameEn}</b><br/>${
            isAr ? p.hoursAr : p.hoursEn
          } • ${isOpen ? t.open : t.closed}</div>`
        );
      });
    }
  }, [isAr, t.open, t.closed]);

  return (
    <div className={page} dir={isAr ? "rtl" : "ltr"}>
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t.title}
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{t.subtitle}</p>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Map */}
          <div className={mapBox}>
            <div ref={mapRef} className="h-full w-full" />
          </div>

          {/* Pharmacy list */}
          <div className={listBox}>
            {pharmacies.map((p) => {
              const isOpen = p.status === "open";
              const dot = isOpen
                ? "h-1.5 w-1.5 rounded-full animate-pulse bg-emerald-500"
                : "h-1.5 w-1.5 rounded-full bg-slate-400";
              return (
                <div key={p.id} className={card}>
                  <div className="flex items-center justify-between">
                    <span className={isOpen ? badgeOpen : badgeClosed}>
                      <span className={dot} />
                      {isOpen ? t.open : t.closed}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400" />
                      {p.rating}
                    </span>
                  </div>

                  <h3 className="mt-2 font-bold text-slate-900 dark:text-white">
                    {isAr ? p.nameAr : p.nameEn}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span className="truncate">{isAr ? p.addressAr : p.addressEn}</span>
                  </p>
                  <div className="mt-2 flex items-center gap-4 border-t border-slate-100 pt-2 text-xs text-slate-500 dark:border-white/[0.05]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {isAr ? p.hoursAr : p.hoursEn}
                    </span>
                    <a
                      href={"tel:" + p.phone}
                      className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {p.phone}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
