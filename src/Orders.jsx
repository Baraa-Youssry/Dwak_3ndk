import React, { useEffect, useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Download,
  Eye,
  SquarePen,
  ChevronLeft,
  ChevronRight,
  ClipboardClock,
  Truck,
} from "lucide-react";
import Header from "./Header";
import "./Orders.css";

const FILTER_VALUES = ["All", "Pending", "Shipped", "Delivered"];

const FILTER_LABELS = {
  en: ["All", "Pending", "Shipped", "Delivered"],
  ar: ["الكل", "قيد الانتظار", "تم الشحن", "تم التسليم"],
};

const STATUS_LABELS = {
  en: { Pending: "Pending", Shipped: "Shipped", Delivered: "Delivered" },
  ar: { Pending: "قيد الانتظار", Shipped: "تم الشحن", Delivered: "تم التسليم" },
};

const PAGE_TEXT = {
  en: {
    title: "Order Management",
    subtitle: "Review and process your pharmacy network orders.",
    stats: { active: "Active Orders", transit: "In Transit" },
    searchPlaceholder: "Search by Order ID or Customer...",
    filters: { advanced: "Advanced Filters", export: "Export CSV" },
    table: {
      id: "Order ID",
      customer: "Customer",
      date: "Date",
      status: "Status",
      amount: "Total Amount",
      actions: "Actions",
    },
    empty: "No orders match your search.",
    pagination: (from, to, total) => `Showing ${from} to ${to} of ${total} entries`,
  },
  ar: {
    title: "إدارة الطلبات",
    subtitle: "مراجعة ومعالجة طلبات شبكة الصيدليات الخاصة بك.",
    stats: { active: "الطلبات النشطة", transit: "في الطريق" },
    searchPlaceholder: "ابحث برقم الطلب أو اسم العميل...",
    filters: { advanced: "مرشحات متقدمة", export: "تصدير CSV" },
    table: {
      id: "رقم الطلب",
      customer: "العميل",
      date: "التاريخ",
      status: "الحالة",
      amount: "إجمالي المبلغ",
      actions: "الإجراءات",
    },
    empty: "لا توجد طلبات تطابق بحثك.",
    pagination: (from, to, total) => `عرض ${from} إلى ${to} من ${total} عنصرًا`,
  },
};

const ORDERS = [
  {
    id: "#ORD-9421",
    customer: "John Doe",
    initials: "JD",
    avatar: null,
    date: "Oct 24, 2023",
    status: "Pending",
    amount: "E£124.50",
  },
  {
    id: "#ORD-9418",
    customer: "Sarah Ahmed",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB1JrHx2zUm4dUX4-zhbNvWYRGuwBmzovgJuYcNg9ozPzgSgj1_-GCdMlUyFyfkC5JtMlxqqwHhKo9ryrTfSJensUjTEfKSHph3226iqih53_p7lSP_k7JUID2r4yzgx2NbfW1UvwFVm4aLFhvuftJwrtmFZ5gdSqLK3ZzMzzM1TAjL_YHmYetq3xI2D1i9qlEiqCPafh1G0L3q_IndZYjh2iWEDqS7C6YSaVeB_ASKB0dxWhSaXdAkjYh6Nvzf1jT-_X9r4p-YIak",
    date: "Oct 23, 2023",
    status: "Shipped",
    amount: "E£89.00",
  },
  {
    id: "#ORD-9395",
    customer: "Michael Knight",
    initials: "MK",
    avatar: null,
    date: "Oct 21, 2023",
    status: "Delivered",
    amount: "E£2,450.00",
  },
  {
    id: "#ORD-9382",
    customer: "Lina Zaid",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDm_WFo-D8pbIDv0mKDbB-iTfNkb9-twxaMNnC6sCi-vngcOLqOn1q0s1mP6YiKVTgeYuHXtDdmNWyFztT-DCR5udHTdNUyakHx3uc6d7z21w1twVIr_Gbabs63IU9NC5f9Bk96r7BR0ZP3YZhBg9dyxwJa-V0p40dh6TtmRi_muyK6mxPrfy0vPMJj_zV7B_B8sfkGMJUUA5eMWyQhrYN4BTy5SQi8JMrfpIPFIHBmZVmAXfHMCo7iN0yQ12fMLd5g0st7i1Ej4P8",
    date: "Oct 20, 2023",
    status: "Delivered",
    amount: "E£45.25",
  },
  {
    id: "#ORD-9377",
    customer: "Omar Ali",
    initials: "OA",
    avatar: null,
    date: "Oct 19, 2023",
    status: "Shipped",
    amount: "E£210.00",
  },
];

const STATUS_CLASS = {
  Pending: "status-badge status-badge--pending",
  Shipped: "status-badge status-badge--shipped",
  Delivered: "status-badge status-badge--delivered",
};

const AVATAR_BG = {
  JD: "avatar-fallback--primary",
  MK: "avatar-fallback--tertiary",
  OA: "avatar-fallback--neutral",
};

export default function OrderManagement() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("language") || "en";
    }
    return "en";
  });

  const t = PAGE_TEXT[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("language", language);
  }, [language]);

  const filteredOrders = useMemo(() => {
    return ORDERS.filter((order) => {
      const matchesFilter = activeFilter === "All" || order.status === activeFilter;
      const matchesQuery =
        query.trim() === "" ||
        order.id.toLowerCase().includes(query.trim().toLowerCase()) ||
        order.customer.toLowerCase().includes(query.trim().toLowerCase());
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, query]);

  return (
    <div className="app-shell">
      <Header
        activePage="orders"
        language={language}
        onToggleLanguage={() => setLanguage(language === "ar" ? "en" : "ar")}
      />

      <main className="main-content">
        {/* Header & Stats */}
        <header className="page-header">
          <div>
            <h2 className="page-title">{t.title}</h2>
            <p className="page-subtitle">{t.subtitle}</p>
          </div>

          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-icon stat-icon--secondary">
                <ClipboardClock size={20} />
              </div>
              <div>
                <p className="stat-label">{t.stats.active}</p>
                <p className="stat-value">124</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon stat-icon--tertiary">
                <Truck size={20} />
              </div>
              <div>
                <p className="stat-label">{t.stats.transit}</p>
                <p className="stat-value">42</p>
              </div>
            </div>
          </div>
        </header>

        {/* Filters & Search */}
        <section className="panel filters-panel">
          <div className="filters-row">
            <div className="search-field">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                className="search-input"
                placeholder={t.searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="filters-actions">
              <div className="filter-tabs">
                {FILTER_VALUES.map((filter, index) => (
                  <button
                    key={filter}
                    type="button"
                    className={`filter-tab${activeFilter === filter ? " filter-tab--active" : ""}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    {FILTER_LABELS[language][index]}
                  </button>
                ))}
              </div>

              <button type="button" className="btn btn--outline">
                <SlidersHorizontal size={18} />
                <span>{t.filters.advanced}</span>
              </button>

              <button type="button" className="btn btn--dark">
                <Download size={18} />
                <span>{t.filters.export}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Orders Table */}
        <section className="panel table-panel">
          <div className="table-scroll">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>{t.table.id}</th>
                  <th>{t.table.customer}</th>
                  <th>{t.table.date}</th>
                  <th>{t.table.status}</th>
                  <th>{t.table.amount}</th>
                  <th className="col-actions">{t.table.actions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="cell-id" data-label="Order ID">
                      {order.id}
                    </td>
                    <td data-label="Customer">
                      <div className="customer-cell">
                        {order.avatar ? (
                          <img src={order.avatar} alt={order.customer} className="customer-avatar" />
                        ) : (
                          <div
                            className={`avatar-fallback ${AVATAR_BG[order.initials] || "avatar-fallback--neutral"}`}
                          >
                            {order.initials}
                          </div>
                        )}
                        <span className="customer-name">{order.customer}</span>
                      </div>
                    </td>
                    <td className="cell-date" data-label="Date">
                      {order.date}
                    </td>
                    <td data-label="Status">
                      <span className={STATUS_CLASS[order.status]}>
                        <span className="status-dot" />
                        {STATUS_LABELS[language][order.status]}
                      </span>
                    </td>
                    <td className="cell-amount" data-label="Total Amount">
                      {order.amount}
                    </td>
                    <td className="col-actions" data-label="Actions">
                      <div className="row-actions">
                        <button type="button" className="icon-btn" aria-label="View order">
                          <Eye size={18} />
                        </button>
                        <button type="button" className="icon-btn" aria-label="Edit order">
                          <SquarePen size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan={6} className="empty-row">
                      {t.empty}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination">
            <span className="pagination-info">{t.pagination(1, 5, 1240)}</span>
            <div className="pagination-controls">
              <button type="button" className="page-btn" aria-label="Previous page">
                <ChevronLeft size={18} />
              </button>
              <button type="button" className="page-btn page-btn--active">
                1
              </button>
              <button type="button" className="page-btn">
                2
              </button>
              <button type="button" className="page-btn">
                3
              </button>
              <button type="button" className="page-btn" aria-label="Next page">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}


