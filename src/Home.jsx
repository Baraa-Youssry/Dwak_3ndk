import { useEffect, useState, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Moon, Sun, Search, MapPin, Pill, FileText, Store,
  Truck, Loader2, UploadCloud, FileCheck, AlertCircle,
  Phone, CheckCircle2, ChevronRight, Layers,
  Sparkles, X, ShieldCheck, Clock, ShoppingCart, LayoutDashboard,
} from "lucide-react";
import L from "leaflet";
import "./home.css";

/* ══════════════════════════════════════════════
   DATABASE — Egyptian Medicines
══════════════════════════════════════════════ */
const MEDICINES_DATABASE = [
  {
    id: "panadol_extra",
    nameAr: "بانادول إكسترا",
    nameEn: "Panadol Extra",
    price: 12.50,
    rxRequired: false,
    activeIngredient: "Paracetamol + Caffeine",
    category: "مسكن ألم",
    desc: "لتخفيف آلام الصداع، الأسنان، والحرارة. الكافيين يسرّع الامتصاص ويزيد الفعالية.",
    stock: { seif: true,  ezaby: true,  ramses: false, dawaa: true  },
  },
  {
    id: "augmentin_625",
    nameAr: "أوجمنتين 625 ملغ",
    nameEn: "Augmentin 625mg",
    price: 89.50,
    rxRequired: true,
    activeIngredient: "Amoxicillin + Clavulanic Acid",
    category: "مضاد حيوي",
    desc: "مضاد حيوي مركب واسع المدى لالتهابات الجهاز التنفسي والجلد والمسالك البولية.",
    stock: { seif: true,  ezaby: false, ramses: true,  dawaa: true  },
  },
  {
    id: "brufen_400",
    nameAr: "بروفين 400 ملغ",
    nameEn: "Brufen 400mg",
    price: 7.75,
    rxRequired: false,
    activeIngredient: "Ibuprofen",
    category: "مضاد التهاب",
    desc: "مضاد للالتهاب وخافض الحرارة. يُستخدم لآلام المفاصل والعضلات والصداع.",
    stock: { seif: true,  ezaby: true,  ramses: true,  dawaa: false },
  },
  {
    id: "nexium_40",
    nameAr: "نيكسيوم 40 ملغ",
    nameEn: "Nexium 40mg",
    price: 145.00,
    rxRequired: true,
    activeIngredient: "Esomeprazole",
    category: "أمراض الجهاز الهضمي",
    desc: "يُقلل إفراز حمض المعدة لعلاج قرحة المعدة والارتجاع المريئي الحاد.",
    stock: { seif: true,  ezaby: false, ramses: false, dawaa: true  },
  },
  {
    id: "concor_5",
    nameAr: "كونكور 5 ملغ",
    nameEn: "Concor 5mg",
    price: 54.00,
    rxRequired: true,
    activeIngredient: "Bisoprolol Fumarate",
    category: "أمراض القلب",
    desc: "حاصر بيتا لعلاج ارتفاع ضغط الدم وقصور القلب واضطرابات الإيقاع.",
    stock: { seif: false, ezaby: true,  ramses: true,  dawaa: true  },
  },
  {
    id: "gaviscon",
    nameAr: "جافيسكون شراب",
    nameEn: "Gaviscon Liquid",
    price: 38.50,
    rxRequired: false,
    activeIngredient: "Sodium Alginate + Calcium Carbonate",
    category: "حموضة وحرقان",
    desc: "يُخفف حرقان المعدة والحموضة بسرعة بتكوين طبقة واقية طافية.",
    stock: { seif: true,  ezaby: true,  ramses: true,  dawaa: true  },
  },
  {
    id: "glucophage_1000",
    nameAr: "جلوكوفاج 1000 ملغ",
    nameEn: "Glucophage 1000mg",
    price: 42.00,
    rxRequired: true,
    activeIngredient: "Metformin HCl",
    category: "السكري",
    desc: "العلاج الأول لمرضى السكري نوع 2. يُخفض السكر ويحسّن حساسية الأنسولين.",
    stock: { seif: true,  ezaby: true,  ramses: false, dawaa: true  },
  },
  {
    id: "voltaren",
    nameAr: "فولتارين إيمولجيل",
    nameEn: "Voltaren Emulgel",
    price: 63.00,
    rxRequired: false,
    activeIngredient: "Diclofenac Diethylamine",
    category: "مسكن موضعي",
    desc: "مضاد التهاب موضعي لآلام الروماتيزم والأوتار والإصابات الرياضية.",
    stock: { seif: false, ezaby: true,  ramses: true,  dawaa: false },
  },
];

/* ══════════════════════════════════════════════
   DATABASE — Egyptian Pharmacies (Cairo)
══════════════════════════════════════════════ */
const BASE_PHARMACIES = [
  {
    id: "seif",
    name: "صيدليات سيف — المهندسين",
    lat: 30.0618, lng: 31.2103,
    status: "open",
    phone: "16267",
    delivery: true,
    hours: "٢٤ ساعة",
    address: "ش. جامعة الدول العربية، المهندسين، الجيزة",
    rating: 4.8,
  },
  {
    id: "ezaby",
    name: "صيدليات العزبي — الزمالك",
    lat: 30.0626, lng: 31.2197,
    status: "open",
    phone: "16229",
    delivery: true,
    hours: "٢٤ ساعة",
    address: "ش. 26 يوليو، الزمالك، القاهرة",
    rating: 4.7,
  },
  {
    id: "ramses",
    name: "صيدلية رمسيس — وسط البلد",
    lat: 30.0642, lng: 31.2461,
    status: "closed",
    phone: "+20 2 2575 3333",
    delivery: false,
    hours: "٨ ص – ١٢ م",
    address: "ميدان رمسيس، وسط القاهرة",
    rating: 4.3,
  },
  {
    id: "dawaa",
    name: "صيدليات الدواء — مدينة نصر",
    lat: 30.0568, lng: 31.3301,
    status: "open",
    phone: "+20 2 2405 1111",
    delivery: true,
    hours: "٢٤ ساعة",
    address: "ش. عباس العقاد، مدينة نصر، القاهرة",
    rating: 4.6,
  },
];

/* ══════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════ */
function calcDist(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/* ══════════════════════════════════════════════
   APP
══════════════════════════════════════════════ */
export default function App() {

  /* ── Theme ── */
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("dawak_theme") ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("dark", theme === "dark");
    localStorage.setItem("dawak_theme", theme);
  }, [theme]);

  const isDark = theme === "dark";
  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  /* ── Search ── */
  const [query, setQuery]           = useState("");
  const [showDrop, setShowDrop]     = useState(false);
  const [medicine, setMedicine]     = useState(null);
  const searchRef                   = useRef(null);

  const suggestions = query.trim()
    ? MEDICINES_DATABASE.filter(m =>
        m.nameAr.includes(query) ||
        m.nameEn.toLowerCase().includes(query.toLowerCase()) ||
        m.activeIngredient.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const pickMed = (m) => { setMedicine(m); setQuery(m.nameAr); setShowDrop(false); };
  const clearMed = () => { setMedicine(null); setQuery(""); setShowDrop(false); };

  // Close dropdown on outside click
  useEffect(() => {
    const fn = (e) => { if (searchRef.current && !searchRef.current.contains(e.target)) setShowDrop(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  /* ── Geolocation ── */
  const [coords, setCoords]           = useState(null);
  const [gpsStatus, setGpsStatus]     = useState("idle");
  const [gpsLabel, setGpsLabel]       = useState("تحديد موقعي");
  const [pharmacies, setPharmacies]   = useState(BASE_PHARMACIES);

  const handleLocate = () => {
    if (!navigator.geolocation) { setGpsStatus("error"); setGpsLabel("المتصفح لا يدعم GPS"); return; }
    setGpsStatus("loading"); setGpsLabel("جارٍ تحديد الموقع...");
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude: lat, longitude: lng } }) => {
        setCoords({ latitude: lat, longitude: lng });
        const updated = BASE_PHARMACIES
          .map(p => { const d = calcDist(lat, lng, p.lat, p.lng); return { ...p, distance: d, distLabel: `${d.toFixed(1)} كم` }; })
          .sort((a, b) => a.distance - b.distance);
        setPharmacies(updated);
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=ar`);
          const d = await r.json();
          setGpsLabel(d?.address?.suburb || d?.address?.quarter || d?.address?.city || "موقعك الحالي");
        } catch { setGpsLabel(`${lat.toFixed(3)}, ${lng.toFixed(3)}`); }
        setGpsStatus("success");
      },
      (err) => { setGpsStatus("error"); setGpsLabel(err.code === 1 ? "رُفض إذن الموقع" : "تعذّر تحديد الموقع"); }
    );
  };

  /* ── Leaflet Map ── */
  const mapRef      = useRef(null);
  const mapInst     = useRef(null);
  const markers     = useRef([]);

  useEffect(() => {
    delete L.Icon.Default.prototype._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
      iconUrl:       "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
      shadowUrl:     "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    });
  }, []);

  useEffect(() => {
    if (mapRef.current && !mapInst.current) {
      mapInst.current = L.map(mapRef.current, { zoomControl: false }).setView([30.058, 31.229], 12);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mapInst.current);
      L.control.zoom({ position: "bottomleft" }).addTo(mapInst.current);
    }
    return () => { if (mapInst.current) { mapInst.current.remove(); mapInst.current = null; } };
  }, []);

  useEffect(() => {
    if (!mapInst.current) return;
    markers.current.forEach(m => m.remove());
    markers.current = [];
    const pts = [];

    if (coords) {
      const um = L.marker([coords.latitude, coords.longitude], {
        icon: L.divIcon({ className: "", html: `<div class="user-location-pulse"></div>`, iconSize: [16,16], iconAnchor: [8,8] }),
      }).addTo(mapInst.current).bindPopup("<b>موقعك الحالي</b>");
      pts.push(um); markers.current.push(um);
    }

    pharmacies.forEach(p => {
      const col = p.status === "open" ? "#10b981" : "#64748b";
      const mk = L.marker([p.lat, p.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div style="background:${col};width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2.5px solid white;box-shadow:0 4px 14px rgba(0,0,0,0.3);">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          </div>`,
          iconSize: [38,38], iconAnchor: [19,19],
        }),
      }).addTo(mapInst.current)
        .bindPopup(`<div style="min-width:190px;text-align:right;font-family:'Cairo',sans-serif;padding:4px">
          <b style="font-size:13px;color:#1e293b">${p.name}</b>
          <p style="margin:5px 0 0;font-size:11px;color:#64748b">${p.address}</p>
          <p style="margin:5px 0 0;font-size:11px;color:#2563eb;font-weight:700">${p.hours}</p>
        </div>`);
      mk.pharmacyId = p.id;
      pts.push(mk); markers.current.push(mk);
    });

    if (pts.length) mapInst.current.fitBounds(L.featureGroup(pts).getBounds().pad(0.15));
  }, [coords, pharmacies]);

  const focusPharmacy = (p) => {
    if (!mapInst.current) return;
    mapInst.current.setView([p.lat, p.lng], 15, { animate: true });
    markers.current.find(m => m.pharmacyId === p.id)?.openPopup();
  };

  /* ── Prescription OCR ── */
  const [upStatus, setUpStatus]   = useState("idle");
  const [upProg, setUpProg]       = useState(0);
  const [upFile, setUpFile]       = useState("");
  const [ocrMed, setOcrMed]       = useState(null);

  const runOcr = (name) => {
    setUpFile(name); setUpStatus("uploading"); setUpProg(0); setOcrMed(null);
    const iv = setInterval(() => {
      setUpProg(p => {
        if (p >= 100) {
          clearInterval(iv);
          setOcrMed(Math.random() > 0.5
            ? MEDICINES_DATABASE.find(m => m.id === "augmentin_625")
            : MEDICINES_DATABASE.find(m => m.id === "nexium_40")
          );
          setUpStatus("success");
          return 100;
        }
        return p + 7;
      });
    }, 160);
  };

  const applyOcr = () => { if (ocrMed) { pickMed(ocrMed); window.scrollTo({ top: 0, behavior: "smooth" }); } };

  /* ════════════════════════
     RENDER
  ════════════════════════ */
  return (
    <div className="min-h-screen font-sans transition-colors duration-300
        bg-white text-slate-800
        dark:bg-[#0d1117] dark:text-slate-200">
      <div dir="rtl">

        {/* ╔═══════════════════════════════╗
            ║         NAVBAR                ║
            ╚═══════════════════════════════╝ */}
        <header className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300
            border-slate-200/70 bg-white/85
            dark:border-white/[0.06] dark:bg-[#161b22]/90">
          <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3.5">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                <Pill className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-lg font-extrabold tracking-tight leading-none text-slate-900 dark:text-white">دواك عندك</span>
                <span className="block text-[10px] font-semibold leading-none text-blue-500 dark:text-blue-400 mt-0.5">صيدليات مصر</span>
              </div>
            </div>

            {/* Nav links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
              {[["البحث عن دواء","#search-section"],["الصيدليات","#map-section"],["رفع روشتة","#upload-section"]].map(([l,h])=>(
                <a key={l} href={h} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{l}</a>
              ))}
              <span className="h-4 w-px bg-slate-200 dark:bg-white/10" />
              {[["الباقات","/subscriptions"],["طلباتي","/orders"]].map(([l,h])=>(
                <NavLink key={h} to={h} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{l}</NavLink>
              ))}
              <NavLink to="/dashboard" className="inline-flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <LayoutDashboard className="h-4 w-4" />
                لوحة التحكم
              </NavLink>
            </nav>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors
                  border-slate-200 bg-slate-50 text-slate-500
                  dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"/>
                مُحدَّث الآن
              </div>

              <Link
                to="/cart"
                aria-label="السلة"
                className="relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105
                    border-slate-200 bg-white text-slate-600 hover:bg-slate-100
                    dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/10"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                  3
                </span>
              </Link>

              <button
                id="theme-toggle"
                onClick={toggleTheme}
                aria-label="تبديل المظهر"
                className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:scale-105
                    border-slate-200 bg-white text-slate-600 hover:bg-slate-100
                    dark:border-white/10 dark:bg-white/[0.06] dark:text-amber-400 dark:hover:bg-white/10"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </header>

        {/* ╔═══════════════════════════════╗
            ║           HERO                ║
            ╚═══════════════════════════════╝ */}
        <section id="search-section" className="relative overflow-hidden">
          {/* Background gradient blobs */}
          <div className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[100px] dark:bg-blue-600/15"/>
          <div className="pointer-events-none absolute top-20 -left-20 h-80 w-80 rounded-full bg-indigo-500/8 blur-[80px] dark:bg-indigo-500/12"/>

          <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-14 text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold mb-7
                border-blue-200/60 bg-blue-50 text-blue-700
                dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
              <Sparkles className="h-3.5 w-3.5"/>
              ٤ صيدليات معتمدة في القاهرة الكبرى • تحديث المخزون فوري
            </div>

            {/* Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight leading-[1.15] sm:text-5xl lg:text-[3.75rem]
                text-slate-900 dark:text-white">
              ابحث عن دوائك في<br/>
              <span className="bg-gradient-to-l from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                الصيدليات المصرية
              </span>{" "}القريبة
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-500 dark:text-slate-400">
              أدخل اسم الدواء أو المادة الفعّالة — وسيُظهر النظام فوراً الصيدليات المتوفر بها الدواء مع بُعدها عنك على خريطة تفاعلية.
            </p>

            {/* Search card */}
            <div ref={searchRef} className="relative mx-auto mt-10 max-w-2xl">
              <div className="rounded-3xl border shadow-2xl shadow-slate-200/80 p-3 transition-colors duration-300
                  border-slate-200 bg-white/90 backdrop-blur-sm
                  dark:border-white/[0.08] dark:bg-[#1c2128]/90 dark:shadow-black/40">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  {/* Input */}
                  <div className="relative flex-1">
                    <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500"/>
                    <input
                      id="medicine-search"
                      type="text"
                      value={query}
                      onChange={e => { setQuery(e.target.value); setShowDrop(true); }}
                      onFocus={() => setShowDrop(true)}
                      placeholder="بانادول، أوجمنتين، جلوكوفاج..."
                      className="w-full rounded-2xl border py-3.5 pr-11 pl-10 text-sm outline-none transition-all
                          border-slate-200 bg-slate-50 text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10
                          dark:border-white/[0.08] dark:bg-[#0d1117] dark:text-slate-100 dark:placeholder:text-slate-600 dark:focus:border-blue-500"
                    />
                    {query && (
                      <button onClick={clearMed} className="absolute left-3 top-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full transition
                          bg-slate-200 text-slate-500 hover:bg-slate-300
                          dark:bg-slate-700 dark:text-slate-400 dark:hover:bg-slate-600">
                        <X className="h-3 w-3"/>
                      </button>
                    )}
                  </div>

                  {/* GPS */}
                  <button
                    id="gps-btn"
                    onClick={handleLocate}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-medium transition-all
                        border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-blue-300
                        dark:border-white/[0.08] dark:bg-[#0d1117] dark:text-slate-300 dark:hover:bg-white/[0.06]"
                  >
                    {gpsStatus === "loading"
                      ? <Loader2 className="h-4 w-4 animate-spin text-blue-500"/>
                      : <MapPin className={`h-4 w-4 ${gpsStatus === "success" ? "text-emerald-500" : "text-blue-500"}`}/>
                    }
                    <span className="max-w-[110px] truncate">{gpsLabel}</span>
                  </button>
                </div>

                {/* Dropdown */}
                {showDrop && suggestions.length > 0 && (
                  <div className="absolute right-0 left-0 mt-2 max-h-64 overflow-y-auto rounded-2xl border shadow-2xl z-50
                      border-slate-100 bg-white
                      dark:border-white/[0.08] dark:bg-[#1c2128]">
                    {suggestions.map(m => (
                      <button key={m.id} onClick={() => pickMed(m)}
                        className="flex w-full items-center justify-between px-4 py-3.5 text-right transition
                            hover:bg-slate-50 dark:hover:bg-white/[0.04]">
                        <div className="flex items-center gap-3">
                          <Pill className="h-4 w-4 shrink-0 text-blue-500"/>
                          <div>
                            <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{m.nameAr}</div>
                            <div className="text-xs text-slate-400 dark:text-slate-500">{m.nameEn} • {m.activeIngredient}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-blue-600 dark:text-blue-400">{m.price} ج.م</span>
                          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold
                              bg-slate-100 text-slate-500
                              dark:bg-white/[0.06] dark:text-slate-400">
                            {m.category}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ╔═══════════════════════════════╗
            ║      MEDICINE DETAIL          ║
            ╚═══════════════════════════════╝ */}
        {medicine && (
          <section className="mx-auto max-w-7xl px-6 pb-8">
            <div className="relative overflow-hidden rounded-3xl border shadow-lg transition-colors duration-300
                border-blue-100 bg-gradient-to-br from-blue-50 via-white to-white
                dark:border-blue-500/10 dark:from-blue-500/[0.07] dark:via-[#161b22] dark:to-[#161b22]">
              <div className="absolute top-0 right-0 h-full w-1 bg-gradient-to-b from-blue-600 to-indigo-500 dark:from-blue-500 dark:to-indigo-400"/>

              <button onClick={clearMed}
                className="absolute top-4 left-4 flex h-8 w-8 items-center justify-center rounded-full transition
                    bg-slate-100 text-slate-500 hover:bg-slate-200
                    dark:bg-white/[0.06] dark:text-slate-400 dark:hover:bg-white/10">
                <X className="h-4 w-4"/>
              </button>

              <div className="flex flex-col gap-6 p-7 pr-10 md:flex-row md:items-start md:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full px-3 py-1 text-xs font-bold
                        bg-blue-100 text-blue-700
                        dark:bg-blue-500/15 dark:text-blue-300">
                      {medicine.category}
                    </span>
                    {medicine.rxRequired
                      ? <span className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold
                            border-red-200 bg-red-50 text-red-600
                            dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                          <AlertCircle className="h-3 w-3"/> يتطلب روشتة طبية
                        </span>
                      : <span className="rounded-full px-3 py-1 text-xs font-bold
                            bg-emerald-100 text-emerald-700
                            dark:bg-emerald-500/15 dark:text-emerald-400">
                          ✓ بدون روشتة
                        </span>
                    }
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                    {medicine.nameAr}{" "}
                    <span className="text-base font-normal text-slate-400 dark:text-slate-500">({medicine.nameEn})</span>
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">المادة الفعالة: </span>
                    {medicine.activeIngredient}
                  </p>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">{medicine.desc}</p>
                </div>

                <div className="shrink-0 rounded-2xl border p-5 text-center shadow-sm md:w-52 transition-colors
                    border-slate-100 bg-white dark:border-white/[0.06] dark:bg-[#0d1117]">
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 block">السعر الرسمي</span>
                  <span className="mt-1 block text-4xl font-extrabold text-blue-600 dark:text-blue-400">{medicine.price.toFixed(2)}</span>
                  <span className="text-sm font-bold text-slate-400 dark:text-slate-500">جنيه مصري</span>
                  <div className="mt-4 flex items-center gap-1.5 justify-center rounded-xl p-2 text-[10px] transition-colors
                      bg-slate-50 text-slate-400 dark:bg-white/[0.03] dark:text-slate-500">
                    <ShieldCheck className="h-3 w-3 text-blue-500 shrink-0"/>
                    خاضع لتسعيرة وزارة الصحة
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ╔═══════════════════════════════╗
            ║      MAP + PHARMACIES         ║
            ╚═══════════════════════════════╝ */}
        <section id="map-section" className="mx-auto max-w-7xl px-6 py-6">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">الصيدليات القريبة منك</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-500">
                {medicine
                  ? `الصيدليات المتوفر بها «${medicine.nameAr}» — مرتبة حسب الأقرب`
                  : "اضغط على «تحديد موقعي» لترتيب الصيدليات حسب المسافة"}
              </p>
            </div>
            {coords && (
              <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold
                  border-emerald-200 bg-emerald-50 text-emerald-700
                  dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5"/>
                تم حساب المسافة بدقة GPS
              </span>
            )}
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Map */}
            <div className="lg:col-span-8 relative h-[420px] lg:h-[540px] overflow-hidden rounded-3xl border shadow-xl transition-colors
                border-slate-200 bg-white dark:border-white/[0.06] dark:bg-[#161b22]">
              <div className="absolute top-4 right-4 z-40 flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-md backdrop-blur-sm transition-colors
                  border-slate-100 bg-white/95 text-slate-700
                  dark:border-white/[0.08] dark:bg-[#1c2128]/95 dark:text-slate-300">
                <Layers className="h-4 w-4 text-blue-500"/>
                خريطة الصيدليات — القاهرة الكبرى
              </div>
              <div ref={mapRef} className="w-full h-full"/>
            </div>

            {/* Pharmacy list */}
            <div className="lg:col-span-4 flex flex-col gap-3 max-h-[540px] overflow-y-auto pl-1 scrollbar-thin">
              {pharmacies.map(p => {
                const isOpen = p.status === "open";
                const inStock = medicine ? medicine.stock[p.id] : true;
                return (
                  <div key={p.id} onClick={() => focusPharmacy(p)}
                    className={`pharmacy-card group cursor-pointer rounded-2xl border p-4 transition-colors
                        ${isOpen
                          ? "border-slate-200 bg-white hover:border-blue-400 dark:border-white/[0.07] dark:bg-[#1c2128] dark:hover:border-blue-500"
                          : "border-slate-200 bg-slate-50/70 dark:border-white/[0.04] dark:bg-white/[0.02]"
                        }
                        ${!inStock ? "opacity-50" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold
                          ${isOpen
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "bg-slate-100 text-slate-500 dark:bg-white/[0.05] dark:text-slate-500"
                          }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${isOpen ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`}/>
                        {isOpen ? "مفتوحة الآن" : "مغلقة حالياً"}
                      </span>
                      {p.distLabel
                        ? <span className="rounded-lg px-2 py-1 text-xs font-bold
                              bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                            {p.distLabel}
                          </span>
                        : <span className="text-[10px] text-slate-400 dark:text-slate-600">القاهرة</span>
                      }
                    </div>

                    <h3 className="mt-2 font-bold text-slate-900 group-hover:text-blue-600 dark:text-slate-100 dark:group-hover:text-blue-400 transition-colors">
                      {p.name}
                    </h3>

                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400 dark:text-slate-600">
                      <MapPin className="h-3 w-3 shrink-0"/>
                      <span className="truncate">{p.address}</span>
                    </p>

                    <div className="mt-3 flex items-center justify-between border-t pt-3 transition-colors
                        border-slate-100 dark:border-white/[0.05]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500">
                          <Truck className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600"/>
                          {p.delivery ? "توصيل" : "ذاتي"}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-500">
                          <Clock className="h-3.5 w-3.5 text-slate-400 dark:text-slate-600"/>
                          {p.hours}
                        </span>
                      </div>

                      {medicine && (
                        <span className={`inline-flex items-center gap-1 text-xs font-bold
                            ${inStock ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-500"}`}>
                          {inStock
                            ? <><CheckCircle2 className="h-3.5 w-3.5"/>متوفر</>
                            : <><AlertCircle className="h-3.5 w-3.5"/>نفذ</>
                          }
                        </span>
                      )}
                    </div>

                    {/* Hover actions */}
                    <div className="mt-3 grid grid-cols-2 gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <a href={`tel:${p.phone}`} onClick={e => e.stopPropagation()}
                        className="flex items-center justify-center gap-1 rounded-xl border py-2 text-xs font-medium transition-colors
                            border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100
                            dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-slate-400 dark:hover:bg-white/[0.07]">
                        <Phone className="h-3 w-3"/> اتصال
                      </a>
                      <button onClick={e => { e.stopPropagation(); focusPharmacy(p); }}
                        className="flex items-center justify-center gap-1 rounded-xl bg-blue-600 py-2 text-xs font-medium text-white hover:bg-blue-500 transition-colors">
                        <MapPin className="h-3 w-3"/> عرض
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ╔═══════════════════════════════╗
            ║     PRESCRIPTION UPLOAD       ║
            ╚═══════════════════════════════╝ */}
        <section id="upload-section" className="mx-auto max-w-7xl px-6 py-8">
          <div className="overflow-hidden rounded-3xl border shadow-xl transition-colors duration-300
              border-slate-200 bg-white dark:border-white/[0.06] dark:bg-[#161b22]">
            <div className="grid md:grid-cols-12">

              {/* Info */}
              <div className="md:col-span-5 p-8 md:p-10 border-b md:border-b-0 md:border-l transition-colors
                  border-slate-100 bg-gradient-to-b from-blue-50/60 to-transparent
                  dark:border-white/[0.05] dark:from-blue-500/[0.07] dark:to-transparent">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl mb-5
                    bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <FileText className="h-6 w-6"/>
                </div>
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">روشتتك في ثانية</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  التقط صورة للروشتة الطبية وارفعها. يقوم نظام الذكاء الاصطناعي بقراءة خط الطبيب وتحليل الأدوية تلقائياً، ثم البحث عن توفرها في الصيدليات المجاورة فوراً.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-slate-500 dark:text-slate-400">
                  {["قراءة ذكية لخط الأطباء اليدوي والرقمي","مطابقة فورية مع مخزون الصيدليات","خصوصية تامة — لا يُحتفظ بالبيانات"].map(t=>(
                    <li key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400"/>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Upload */}
              <div className="md:col-span-7 p-8 md:p-10 flex items-center justify-center">
                <div className="w-full max-w-md">
                  <label htmlFor="rx-upload"
                    className={`relative block w-full rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200 cursor-pointer
                        ${upStatus === "idle"
                          ? "border-slate-300 hover:border-blue-400 hover:bg-blue-50/30 dark:border-white/[0.1] dark:hover:border-blue-500 dark:hover:bg-blue-500/[0.05]"
                          : "border-blue-500/50 bg-blue-50/40 dark:border-blue-500/30 dark:bg-blue-500/[0.07]"
                        }`}>
                    <input id="rx-upload" type="file" accept="image/*,application/pdf" className="sr-only"
                      onChange={e => { if (e.target.files?.[0]) runOcr(e.target.files[0].name); }}/>

                    {upStatus === "idle" && (
                      <>
                        <UploadCloud className="mx-auto h-12 w-12 mb-3 text-slate-400 dark:text-slate-600"/>
                        <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                          اسحب الروشتة هنا أو{" "}
                          <span className="text-blue-600 dark:text-blue-400 hover:underline">اضغط للتصفح</span>
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">JPG • PNG • PDF — حتى 10 ميجا</p>
                        <button type="button"
                          onClick={e => { e.preventDefault(); runOcr("sample_prescription.png"); }}
                          className="mt-6 inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition-colors
                              border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-100
                              dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/[0.15]">
                          <Sparkles className="h-3.5 w-3.5"/>
                          جرّب روشتة عينة تجريبية
                        </button>
                      </>
                    )}

                    {upStatus === "uploading" && (
                      <>
                        <Loader2 className="mx-auto h-12 w-12 animate-spin text-blue-500 mb-3"/>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">جارٍ تحليل الروشتة...</p>
                        <p className="text-xs text-slate-400 dark:text-slate-600 mt-1">{upFile}</p>
                        <div className="mt-5 h-2 w-full max-w-xs mx-auto rounded-full overflow-hidden bg-slate-200 dark:bg-white/[0.08]">
                          <div className="h-full rounded-full progress-bar transition-all duration-300" style={{ width: `${upProg}%` }}/>
                        </div>
                        <span className="mt-2 block text-xs font-bold text-blue-600 dark:text-blue-400">{upProg}%</span>
                      </>
                    )}

                    {upStatus === "success" && (
                      <>
                        <FileCheck className="mx-auto h-12 w-12 text-emerald-500 mb-3"/>
                        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">تم تحليل الروشتة بنجاح!</p>
                        {ocrMed && (
                          <div className="mt-5 rounded-xl border p-4 text-right transition-colors
                              border-emerald-200/60 bg-emerald-50/60
                              dark:border-emerald-500/20 dark:bg-emerald-500/[0.08]">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              الدواء المستخلص من الروشتة
                            </span>
                            <span className="mt-1 block text-base font-extrabold text-slate-900 dark:text-white">{ocrMed.nameAr}</span>
                            <span className="text-xs text-slate-400 dark:text-slate-500">{ocrMed.nameEn} • {ocrMed.activeIngredient}</span>
                            <button type="button" onClick={e => { e.preventDefault(); applyOcr(); }}
                              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-500 transition-colors shadow-md shadow-blue-600/20">
                              بحث عن الدواء في الصيدليات
                              <ChevronRight className="h-4 w-4 rotate-180"/>
                            </button>
                          </div>
                        )}
                        <button type="button" onClick={e => { e.preventDefault(); setUpStatus("idle"); setOcrMed(null); }}
                          className="mt-4 block text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                          رفع روشتة أخرى
                        </button>
                      </>
                    )}
                  </label>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ╔═══════════════════════════════╗
            ║       SERVICES CARDS          ║
            ╚═══════════════════════════════╝ */}
        <section className="mx-auto max-w-7xl px-6 pb-10">
          <h2 className="mb-6 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">خدمات سريعة</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { icon: <FileText className="h-6 w-6"/>, bg: "bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400", title:"رفع روشتة طبية", desc:"ارفع الروشتة وسيتعرف عليها الذكاء الاصطناعي فوراً ويطابقها مع الأدوية المتوفرة في أقرب الصيدليات." },
              { icon: <Store className="h-6 w-6"/>, bg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400", title:"أقرب صيدلية مفتوحة", desc:"اعرف الصيدليات المفتوحة حولك الآن مع المسافة الحقيقية ورقم الاتصال المباشر لكل فرع." },
              { icon: <Search className="h-6 w-6"/>, bg: "bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400", title:"بحث ذكي عن الدواء", desc:"ابحث بالاسم التجاري أو المادة الفعّالة وتأكد من المخزون قبل الخروج. يدعم البدائل والأسماء العلمية." },
            ].map(({ icon, bg, title, desc }) => (
              <div key={title} className="group rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                  border-slate-200 bg-white dark:border-white/[0.06] dark:bg-[#1c2128]">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${bg}`}>{icon}</div>
                <h3 className="font-bold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-500">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ╔═══════════════════════════════╗
            ║           FOOTER              ║
            ╚═══════════════════════════════╝ */}
        <footer className="border-t transition-colors duration-300
            border-slate-200 bg-white dark:border-white/[0.06] dark:bg-[#161b22]/60">
          <div className="mx-auto max-w-7xl flex flex-col gap-4 px-6 py-10 text-xs
              text-slate-500 dark:text-slate-600
              md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-6">
              {["الموثوقية والسرية الطبية","سياسة الخصوصية","شروط الخدمة","الدعم الفني"].map(l=>(
                <a key={l} href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{l}</a>
              ))}
            </div>
            <p className="font-medium">© ٢٠٢٦ دواك عندك — صيدليات مصر. جميع الحقوق محفوظة.</p>
          </div>
        </footer>

      </div>
    </div>
  );
}
