import React, { useEffect, useState } from "react";
import {
  LayoutDashboard,
  PackageSearch,
  Users,
  BarChart3,
  Settings,
  Plus,
  Home,
  ReceiptText,
  ShoppingBasket,
  User,
  Stethoscope,
  Moon,
  Sun,
  Languages,
} from "lucide-react";
import "./Orders.css";

const SIDEBAR_LINKS = [
  { key: "dashboard", ar: "لوحة التحكم", en: "Dashboard", icon: LayoutDashboard },
  { key: "orders", ar: "الطلبات", en: "Orders", icon: PackageSearch },
  { key: "subscribers", ar: "المشتركين", en: "Subscribers", icon: Users },
  { key: "reports", ar: "التقارير", en: "Reports", icon: BarChart3 },
  { key: "settings", ar: "الإعدادات", en: "Settings", icon: Settings },
];

const MOBILE_LINKS = [
  { key: "home", ar: "الرئيسية", en: "Home", icon: Home },
  { key: "orders", ar: "طلباتي", en: "My Orders", icon: ReceiptText },
  { key: "cart", ar: "السلة", en: "Cart", icon: ShoppingBasket },
  { key: "account", ar: "حسابي", en: "Account", icon: User },
];

const ADMIN_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAHrXFmLK7idsJpYYm1GNZJJ7u-41MX5lIW5r14W_IgxTaXsr1MdMzk51R6MfnKbKAYGdUKxXGVNTfKhPYCWghtgrN21kA0TA0OkcbECsAMHSG9xcuPWzzSEFnQLzrYGENIFqDpFGW-SOpR1yS3EySttOwmmmbYRIy42933au4mRVS-4xswZkf8czf3Ylm7XSt1bxgl15J540IYObgoN8tvDJVqjvG4ka2-3rRomiPcdql2s-9z97B_D1-pGLzmvMmBV2ex5CuRirA";

export default function Header({ activePage = "orders", onAddProduct, language, onToggleLanguage }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "light";
    }
    return "light";
  });

  const isArabic = language === "ar";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-language", language || "en");
    localStorage.setItem("language", language || "en");
  }, [language]);

  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Stethoscope size={20} color="#fff" />
          </div>
          <h1 className="brand-name">دواك عندك</h1>
        </div>

        <div className="sidebar-user">
          <img src={ADMIN_AVATAR} alt="Admin" className="sidebar-avatar" />
          <div>
            <p className="sidebar-user-name">{isArabic ? "لوحة المسؤول" : "Admin Panel"}</p>
            <p className="sidebar-user-role">{isArabic ? "إدارة النظام" : "System Management"}</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {SIDEBAR_LINKS.map(({ key, ar, en, icon: Icon }) => (
            <a
              key={key}
              href="#"
              className={`sidebar-link${activePage === key ? " sidebar-link--active" : ""}`}
            >
              <Icon size={20} strokeWidth={2} />
              <span>{isArabic ? ar : en}</span>
            </a>
          ))}
        </nav>

        <div className="sidebar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === "light" ? "Dark" : "Light"}</span>
          </button>

          <button type="button" className="lang-toggle" onClick={onToggleLanguage}>
            <Languages size={14} />
            <span>{isArabic ? "EN" : "AR"}</span>
          </button>
        </div>

        <button type="button" className="sidebar-cta" onClick={onAddProduct}>
          <Plus size={20} />
          <span>{isArabic ? "إضافة منتج" : "Add Product"}</span>
        </button>
      </aside>

      <nav className="mobile-nav">
        {MOBILE_LINKS.map(({ key, ar, en, icon: Icon }) => (
          <a
            key={key}
            href="#"
            className={`mobile-nav-link${activePage === key ? " mobile-nav-link--active" : ""}`}
          >
            <Icon size={22} strokeWidth={activePage === key ? 2.5 : 2} />
            <span>{isArabic ? ar : en}</span>
          </a>
        ))}
      </nav>
    </>
  );
}