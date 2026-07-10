import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './admin.css';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { month: 'يناير', orders: 32000 },
  { month: 'فبراير', orders: 48000 },
  { month: 'مارس', orders: 38000 },
  { month: 'أبريل', orders: 55000 },
  { month: 'مايو', orders: 72000 },
  { month: 'يونيو', orders: 90000 },
  { month: 'يوليو', orders: 60000 },
];

const pharmacies = [
  { name: 'صيدلية الشفاء', sub: 'الرياض، قطا', orders: 450, growth: '12%', color: '#1e7bff', initials: 'ص' },
  { name: 'صيدلية النهدي', sub: 'جدة، السلامة', orders: 382, growth: '8%', color: '#2ea043', initials: 'ن' },
  { name: 'صيدلية الدواء', sub: 'الدمام، الشاطئ', orders: 290, growth: '-', color: '#8250df', initials: 'د' },
];

const recentOrders = [
  { id: 'ORD-8924', client: 'أحمد عبدالله', pharmacy: 'صيدلية الشفاء', date: 'منذ 10 دقائق', amount: '145.00', status: 'processing', statusLabel: 'في التجهيز' },
  { id: 'ORD-8923', client: 'سارة محمد', pharmacy: 'صيدلية النهدي', date: 'منذ 45 دقيقة', amount: '89.50', status: 'transit', statusLabel: 'في الطريق' },
  { id: 'ORD-8922', client: 'خالد سعد', pharmacy: 'صيدلية الدواء', date: 'منذ ساعتين', amount: '320.00', status: 'completed', statusLabel: 'مكتمل' },
  { id: 'ORD-8921', client: 'منى صالح', pharmacy: 'صيدلية الشفاء', date: 'منذ 3 ساعات', amount: '45.00', status: 'cancelled', statusLabel: 'ملغي' },
];

const navLinks = [
  { label: 'الصفحة الرئيسية', to: '/', active: false },
  { label: 'الصيدليات', to: '/subscriptions', active: false },
  { label: 'الأدوية', to: '/inventory', active: false },
];

const sidebarItems = [
  { icon: '⊞', label: 'لوحة القيادة', active: true, section: null },
  { icon: '🛒', label: 'طلبات', active: false, section: null },
  { icon: '🏥', label: 'صيدليات', active: false, section: null },
  { icon: '📦', label: 'مخزون', active: false, section: null },
  { icon: '💳', label: 'مالية', active: false, section: null },
  { icon: '📊', label: 'تقارير', active: false, section: null },
  { icon: '👥', label: 'مستخدمين', active: false, section: 'قواعد' },
  { icon: '⚙️', label: 'النظام', active: false, section: null },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '8px',
        padding: '10px 14px',
        fontSize: '13px',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-md)',
        direction: 'rtl',
      }}>
        <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
        <div style={{ color: '#58a6ff' }}>
          {payload[0].value.toLocaleString('ar-EG')} ج.م
        </div>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') !== 'light';
    }
    return true;
  });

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

  return (
    <div className="app-layout admin" dir="rtl" lang="ar">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">دواك عندك</div>
        <nav className="sidebar-nav">
          {sidebarItems.map((item, i) => (
            <div key={i}>
              {item.section && (
                <div className="sidebar-section-title">{item.section}</div>
              )}
              <button
                className={`sidebar-link ${item.active ? 'active' : ''}`}
                onClick={() => {
                  if (item.label === 'مخزون' || item.label === 'المخزون') navigate('/inventory');
                  if (item.label === 'لوحة القيادة') navigate('/dashboard');
                  if (item.label === 'طلبات') navigate('/orders');
                  if (item.label === 'صيدليات') navigate('/subscriptions');
                }}
              >
                <span className="sidebar-icon">{item.icon}</span>
                {item.label}
              </button>
            </div>
          ))}
        </nav>
      </aside>

      {/* Topbar */}
      <header className="topbar">
        <div className="topbar-search">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="ابحث..." id="dashboard-search" />
        </div>

        <nav className="topbar-nav-links">
          {navLinks.map((link, i) => (
            <button
              key={i}
              className={`topbar-nav-link ${link.active ? 'active' : ''}`}
              onClick={() => navigate(link.to)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="topbar-brand" style={{ marginRight: '8px' }}>دواك عندك</div>

        <button
          className="topbar-icon-btn"
          id="dark-mode-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="تبديل الوضع الليلي"
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <div
          className="topbar-icon-btn"
          style={{ background: 'var(--accent-blue)', borderColor: 'var(--accent-blue)', color: '#fff', fontSize: 12, fontWeight: 700 }}
        >
          A
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content fade-in">

        {/* Page Header */}
        <div className="page-header">
          <div className="page-actions">
            <button className="btn btn-secondary" id="export-report-btn">
              📥 تصدير التقرير
            </button>
            <button className="btn btn-secondary" id="filter-month-btn">
              📅 هذا الشهر
            </button>
          </div>
          <div className="page-title-group">
            <h1 className="page-title">نظرة عامة</h1>
            <p className="page-subtitle">مرحباً بك في لوحة تحكم الإدارة.</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card" style={{ animationDelay: '0s' }}>
            <div className="stat-card-top">
              <div className="stat-change up">▲ +12.5%</div>
              <div className="stat-icon stat-icon-blue">🛒</div>
            </div>
            <div className="stat-label">إجمالي الطلبات</div>
            <div className="stat-value">1,248</div>
            <div className="stat-compare">مقارنة بالشهر الماضي</div>
          </div>

          <div className="stat-card" style={{ animationDelay: '0.05s' }}>
            <div className="stat-card-top">
              <div className="stat-change up">▲ +4.2%</div>
              <div className="stat-icon stat-icon-green">🏥</div>
            </div>
            <div className="stat-label">الصيدليات النشطة</div>
            <div className="stat-value">156</div>
            <div className="stat-compare">مقارنة بالشهر الماضي</div>
          </div>

          <div className="stat-card" style={{ animationDelay: '0.1s' }}>
            <div className="stat-card-top">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-start' }}>
                <span className="alert-badge danger">▲ 8 عناصر</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>تحتاج إعادة طلب</span>
              </div>
              <div className="stat-icon stat-icon-yellow">⚠️</div>
            </div>
            <div className="stat-label">تنبيهات المخزون</div>
            <div className="stat-value">23</div>
            <div className="stat-compare">&nbsp;</div>
          </div>

          <div className="stat-card" style={{ animationDelay: '0.15s' }}>
            <div className="stat-card-top">
              <div className="stat-change up">▲ +18.3%</div>
              <div className="stat-icon stat-icon-purple">📈</div>
            </div>
            <div className="stat-label">الإيرادات</div>
            <div className="stat-value">45.2K</div>
            <div className="stat-compare">مقارنة بالشهر الماضي</div>
          </div>
        </div>

        {/* Chart + Pharmacies */}
        <div className="grid-3-1" style={{ marginBottom: 24 }}>
          {/* Chart */}
          <div className="panel">
            <div className="panel-header">
              <button className="action-btn" id="chart-menu-btn">⋮</button>
              <h2 className="panel-title">تحليل الطلبات والإيرادات</h2>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1e7bff" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#1e7bff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(42,51,70,0.6)" strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: '#8b949e', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#8b949e', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                  orientation="right"
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="orders"
                  stroke="#1e7bff"
                  strokeWidth={2.5}
                  fill="url(#colorOrders)"
                  dot={false}
                  activeDot={{ r: 5, fill: '#1e7bff', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Best Pharmacies */}
          <div className="panel">
            <div className="panel-header">
              <button className="btn btn-ghost" style={{ fontSize: 12, padding: '5px 10px' }} id="view-all-pharmacies">
                عرض الكل
              </button>
              <h2 className="panel-title">أفضل الصيدليات</h2>
            </div>
            <div className="pharmacy-list">
              {pharmacies.map((ph, i) => (
                <div className="pharmacy-item" key={i}>
                  <div className="pharmacy-stats">
                    <div className="pharmacy-orders">{ph.orders} طلب</div>
                    <div className="pharmacy-growth">{ph.growth !== '-' ? `↑ ${ph.growth}` : ph.growth}</div>
                  </div>
                  <div className="pharmacy-info">
                    <div className="pharmacy-name">{ph.name}</div>
                    <div className="pharmacy-sub">{ph.sub}</div>
                  </div>
                  <div className="pharmacy-avatar" style={{ background: ph.color }}>
                    {ph.initials}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="panel" style={{ marginBottom: 24 }}>
          <div className="panel-header">
            <button className="action-btn" id="orders-filter-btn">☰</button>
            <h2 className="panel-title">أحدث الطلبات</h2>
          </div>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>الحالة</th>
                  <th>المبلغ</th>
                  <th>التاريخ</th>
                  <th>الصيدلية</th>
                  <th>العميل</th>
                  <th>رقم الطلب</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order, i) => (
                  <tr key={i}>
                    <td>
                      <span className={`badge badge-${order.status}`}>{order.statusLabel}</span>
                    </td>
                    <td style={{ fontFamily: 'Inter', fontWeight: 600 }}>{Number(order.amount).toLocaleString('ar-EG', { minimumFractionDigits: 2 })} ج.م</td>
                    <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{order.date}</td>
                    <td>{order.pharmacy}</td>
                    <td style={{ fontWeight: 600 }}>{order.client}</td>
                    <td className="order-id">{order.id}#</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Row action icons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 0 }}>
          </div>
        </div>

        {/* Footer */}
        <footer className="page-footer" style={{ margin: '0 -28px', padding: '16px 28px' }}>
          <div>© 2024 دواك عندك، منصة طبية معتمدة لخدمتك.</div>
          <div className="footer-links">
            <a href="#">الموثوقية الطبية</a>
            <a href="#">سياسة الخصوصية</a>
            <a href="#">اتصل بنا</a>
          </div>
          <div>دواك عندك</div>
        </footer>
      </main>
    </div>
  );
}
