import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './admin.css';

const allOrders = [
  {
    id: 'MV-84920',
    client: 'أحمد السديري',
    email: 'ahmed@example.com',
    date: '12 أكتوبر 2024',
    status: 'shipped',
    statusLabel: 'تم الشحن',
    amount: '340.00',
    avatarColor: '#1e7bff',
    initials: 'أ',
  },
  {
    id: 'MV-84921',
    client: 'سارة الغامدي',
    email: 'sara.g@test.com',
    date: '12 أكتوبر 2024',
    status: 'delivered',
    statusLabel: 'قد توصيل',
    amount: '1,120.50',
    avatarColor: '#8250df',
    initials: 'س',
  },
  {
    id: 'MV-84922',
    client: 'خالد منصور',
    email: 'khaled.m@domain.sa',
    date: '11 أكتوبر 2024',
    status: 'cancelled',
    statusLabel: 'ملغى',
    amount: '85.00',
    avatarColor: '#2ea043',
    initials: 'خ',
  },
  {
    id: 'MV-84923',
    client: 'ليلى القحطاني',
    email: 'layla.q@med.sa',
    date: '11 أكتوبر 2024',
    status: 'shipped',
    statusLabel: 'تم التوصيل',
    amount: '542.25',
    avatarColor: '#e3b341',
    initials: 'ل',
  },
  {
    id: 'MV-84924',
    client: 'محمد العتيبي',
    email: 'mo@test.sa',
    date: '10 أكتوبر 2024',
    status: 'processing',
    statusLabel: 'قيد المعالجة',
    amount: '210.00',
    avatarColor: '#f85149',
    initials: 'م',
  },
  {
    id: 'MV-84925',
    client: 'نورة الزهراني',
    email: 'noura@clinic.sa',
    date: '10 أكتوبر 2024',
    status: 'delivered',
    statusLabel: 'تم التوصيل',
    amount: '755.00',
    avatarColor: '#58a6ff',
    initials: 'ن',
  },
];

const stats = [
  { label: 'إجمالي الطلبات', value: '1,284', change: '+12%', dir: 'up', icon: '🛍️', colorClass: 'stat-icon-blue' },
  { label: 'قيد المعالجة', value: '43', change: '-4%', dir: 'down', icon: '📋', colorClass: 'stat-icon-yellow' },
  { label: 'تم التوصيل', value: '892', change: '+28%', dir: 'up', icon: '✅', colorClass: 'stat-icon-green' },
  { label: 'إجمالي المبيعات', value: '42,500 ج.م', change: '+8%', dir: 'up', icon: '📷', colorClass: 'stat-icon-purple' },
];

const navLinks = [
  { label: 'الصفحة الرئيسية', active: false },
  { label: 'الصيدليات', active: false },
  { label: 'الأدوية', active: false },
  { label: 'المخزون', active: true },
];

const ITEMS_PER_PAGE = 4;

export default function InventoryPage() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light';
    }
    return true;
  });
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [actionMenu, setActionMenu] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.remove('light-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.add('light-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const filtered = allOrders.filter(
    (o) =>
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.client.includes(search) ||
      o.email.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="admin" dir="rtl" lang="ar" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Topbar */}
      <header className="topbar topbar-full">
        <div className="topbar-search" style={{ marginRight: 0 }}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="ابحث..."
            id="orders-search-top"
            style={{ direction: 'rtl', paddingRight: '12px', paddingLeft: '34px' }}
          />
        </div>

        <button
          className="btn btn-ghost"
          id="back-to-dashboard-btn"
          onClick={() => navigate('/dashboard')}
          style={{ fontSize: 12, padding: '6px 12px', marginRight: 8 }}
        >
          ← لوحة التحكم
        </button>

        <div style={{ flex: 1 }} />

        <nav className="topbar-nav-links">
          {navLinks.map((link, i) => (
            <button
              key={i}
              className={`topbar-nav-link ${link.active ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div
          className="topbar-brand"
          style={{ borderRight: 'none', borderLeft: '1px solid var(--border-color)', paddingRight: 0, paddingLeft: 16, marginLeft: 8 }}
        >
          دواك عندك
        </div>

        <button
          className="topbar-icon-btn"
          id="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="تبديل الوضع الليلي"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

      {/* Main Content */}
      <main className="orders-main fade-in" style={{ flex: 1 }}>

        {/* Page Header */}
        <div className="page-header" style={{ marginBottom: 20 }}>
          <div className="page-actions">
            <button className="btn btn-secondary" id="orders-filter-btn">
              ☰ تصفية
            </button>
            <button className="btn btn-primary" id="new-order-btn">
              + إضافة عنصر
            </button>
          </div>
          <div className="page-title-group">
            <h1 className="page-title">إدارة المخزون</h1>
            <p className="page-subtitle">مراقبة وتتبع جميع عناصر المخزون لـ "دواك عندك"</p>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-grid" style={{ marginBottom: 24 }}>
          {stats.map((s, i) => (
            <div className="stat-card" key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              <div className="stat-card-top">
                <span className={`stat-change ${s.dir}`}>{s.change}</span>
                <div className={`stat-icon ${s.colorClass}`}>{s.icon}</div>
              </div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div className="panel">
          <div className="panel-header">
            <div className="table-search">
              <span className="table-search-icon">🔍</span>
              <input
                type="text"
                placeholder="...بحث برقم الطلب"
                id="orders-table-search"
                value={search}
                onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              />
            </div>
            <h2 className="panel-title">سجل المخزون الأخير</h2>
          </div>

          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{ textAlign: 'left' }}>الإجراءات</th>
                  <th>المبلغ</th>
                  <th>الحالة</th>
                  <th>التاريخ</th>
                  <th>العميل</th>
                  <th>رقم الطلب</th>
                </tr>
              </thead>
              <tbody>
                {paginated.map((order, i) => (
                  <tr key={i} style={{ animationDelay: `${i * 0.04}s` }}>
                    <td style={{ textAlign: 'left' }}>
                      <div style={{ position: 'relative' }}>
                        <button
                          className="action-btn"
                          id={`order-action-${order.id}`}
                          onClick={() => setActionMenu(actionMenu === order.id ? null : order.id)}
                        >
                          ⋮
                        </button>
                        {actionMenu === order.id && (
                          <div style={{
                            position: 'absolute',
                            left: 0,
                            top: '36px',
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-md)',
                            padding: '6px 0',
                            zIndex: 50,
                            minWidth: 140,
                            boxShadow: 'var(--shadow-lg)',
                          }}>
                            {['عرض التفاصيل', 'تعديل الطلب', 'إلغاء الطلب'].map((action, ai) => (
                              <button
                                key={ai}
                                style={{
                                  display: 'block',
                                  width: '100%',
                                  padding: '8px 14px',
                                  background: 'none',
                                  border: 'none',
                                  color: ai === 2 ? 'var(--accent-red)' : 'var(--text-primary)',
                                  fontSize: 13,
                                  textAlign: 'right',
                                  cursor: 'pointer',
                                  direction: 'rtl',
                                }}
                                onMouseEnter={e => e.target.style.background = 'var(--accent-blue-dim)'}
                                onMouseLeave={e => e.target.style.background = 'none'}
                                onClick={() => setActionMenu(null)}
                              >
                                {action}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </td>
                    <td style={{ fontFamily: 'Inter', fontWeight: 600 }}>{Number(order.amount).toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م</td>
                    <td>
                      <span className={`badge badge-${order.status}`}>{order.statusLabel}</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', fontSize: 13 }}>{order.date}</td>
                    <td>
                      <div className="user-cell">
                        <div className="user-info">
                          <div className="user-name">{order.client}</div>
                          <div className="user-email">{order.email}</div>
                        </div>
                        <div
                          className="user-avatar-placeholder"
                          style={{ background: order.avatarColor }}
                        >
                          {order.initials}
                        </div>
                      </div>
                    </td>
                    <td className="order-id">#{order.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="table-footer">
            <div className="pagination">
              <button
                className="page-btn"
                id="prev-page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
              >
                ›
              </button>
              {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  className={`page-btn ${currentPage === p ? 'active' : ''}`}
                  id={`page-btn-${p}`}
                  onClick={() => setCurrentPage(p)}
                >
                  {p}
                </button>
              ))}
              <button
                className="page-btn"
                id="next-page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
              >
                ‹
              </button>
            </div>
            <div className="pagination-info">
              عرض {Math.min(paginated.length, ITEMS_PER_PAGE)} من {filtered.length} طلب
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="page-footer">
        <div>© 2024 دواك عندك، منصة طبية معتمدة لخدمتك.</div>
        <div className="footer-links">
          <a href="#">الموثوقية الطبية</a>
          <a href="#">سياسة الخصوصية</a>
          <a href="#">اتصل بنا</a>
        </div>
        <div>دواك عندك</div>
      </footer>
    </div>
  );
}
