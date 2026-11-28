import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardList,
  Clock,
  LogOut,
  MapPin,
  Plus,
  Search,
  Settings,
  Star,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useFixly } from '../context/FixlyContext';

const STATUS_META = {
  received: { label: 'جديد', cls: 'bg-amber-50 text-amber-700' },
  confirmed: { label: 'تم التأكيد', cls: 'bg-primary-subtle text-primary' },
  on_the_way: { label: 'في الطريق', cls: 'bg-blue-50 text-blue-700' },
  in_progress: { label: 'قيد التنفيذ', cls: 'bg-accent-soft text-accent-hover' },
  completed: { label: 'مكتمل', cls: 'bg-emerald-50 text-emerald-700' },
};

export default function AdminOrdersPage() {
  const { bookings, technicians, assignTechnician, advanceOrderStatus } = useFixly();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOrder, setModalOrder] = useState(null);
  const [selectedTechId, setSelectedTechId] = useState(technicians[0]?.id || 'tech-904');
  const [adminNotes, setAdminNotes] = useState('');
  const [notifyWhatsapp, setNotifyWhatsapp] = useState(true);
  const [notifySms, setNotifySms] = useState(true);

  const filteredOrders = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.id.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q) ||
        b.customerPhone.includes(q) ||
        b.title.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, statusFilter, searchQuery]);

  const pendingCount = bookings.filter((b) => b.status === 'received').length;
  const totalRevenue = bookings.reduce((s, b) => s + b.total, 0);

  const openAssignModal = (order) => {
    setModalOrder(order);
    setSelectedTechId(order.technicianId || technicians[0]?.id || 'tech-904');
    setAdminNotes(order.adminNotes || '');
  };

  const handleConfirmAssign = async () => {
    if (!modalOrder || !selectedTechId) return;
    await assignTechnician(modalOrder.id, selectedTechId, adminNotes);
    setModalOrder(null);
  };

  return (
    <div className="min-h-screen bg-surface-muted flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-l border-slate-200 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <p className="text-base font-black text-slate-900">فيكسلي</p>
                <p className="text-[11px] text-slate-400">منظومة الصيانة الفورية</p>
              </div>
            </Link>
            <span className="px-2.5 py-0.5 rounded-full bg-accent-soft text-accent-hover text-[11px] font-bold">
              لوحة التحكم
            </span>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {[
              { label: 'الطلبات', icon: ClipboardList, active: true },
              { label: 'الخدمات والأسعار', icon: Wrench, to: '/services/ac' },
              { label: 'العملاء والمستخدمون', icon: Users, to: '/my-orders' },
              { label: 'الفنيين والفرق', icon: UserCheck, to: '/technician' },
              { label: 'التقارير والإحصائيات', icon: BarChart3 },
              { label: 'الإعدادات', icon: Settings },
            ].map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-50 whitespace-nowrap"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                    item.active
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              )
            )}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-slate-100 space-y-3">
          <div className="bg-surface-muted rounded-xl p-3">
            <p className="text-xs font-extrabold text-slate-900">م. أحمد علي</p>
            <p className="text-[11px] text-slate-400">مدير العمليات التشغيلية</p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 text-xs font-bold text-rose-600 hover:text-rose-700 px-2"
          >
            <LogOut className="w-4 h-4" />
            <span>العودة لواجهة العملاء</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 min-w-[220px] max-w-md flex items-center gap-2 bg-surface-muted border border-slate-200 rounded-xl px-3.5 py-2">
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث برقم الطلب، اسم العميل أو الهاتف..."
              className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              النظام يعمل بكفاءة
            </span>
            <Link
              to="/booking"
              className="inline-flex items-center gap-1.5 bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition"
            >
              <Plus className="w-4 h-4" />
              <span>إنشاء طلب صيانة</span>
            </Link>
            <button
              type="button"
              className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center relative"
              aria-label="الإشعارات"
            >
              <Bell className="w-4 h-4" />
              {pendingCount > 0 && (
                <span className="w-2 h-2 rounded-full bg-accent absolute top-2 right-2" />
              )}
            </button>
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-6">
          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatsCard
              title="طلبات اليوم"
              value={bookings.length}
              subtitle="جميع الطلبات المسجلة"
              icon={ClipboardList}
              tone="primary"
            />
            <StatsCard
              title="بانتظار تعيين فني"
              value={pendingCount}
              subtitle="يتطلب إجراء فوري"
              icon={Clock}
              tone="accent"
            />
            <StatsCard
              title="فنيون متاحون الآن"
              value={technicians.filter((t) => t.isAvailableNow).length}
              subtitle={`من أصل ${technicians.length} فنيين`}
              icon={UserCheck}
              tone="emerald"
            />
            <StatsCard
              title="إجمالي قيمة الطلبات"
              value={`${totalRevenue} ج.م`}
              subtitle="شامل الطلبات النشطة"
              icon={Wallet}
              tone="amber"
            />
          </div>

          {/* Orders Table */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-extrabold text-slate-900">إدارة الطلبات وتوزيع الفنيين</h2>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'all', label: 'الكل' },
                  { key: 'received', label: 'جديد' },
                  { key: 'confirmed', label: 'تم التأكيد' },
                  { key: 'in_progress', label: 'قيد التنفيذ' },
                  { key: 'completed', label: 'مكتمل' },
                ].map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setStatusFilter(f.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                      statusFilter === f.key
                        ? 'bg-primary text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs sm:text-sm">
                <thead className="bg-slate-50 text-slate-500 font-bold">
                  <tr>
                    <th className="py-3.5 px-4">رقم الطلب</th>
                    <th className="py-3.5 px-4">الخدمة والعميل</th>
                    <th className="py-3.5 px-4">المنطقة والموعد</th>
                    <th className="py-3.5 px-4">الفني المعين</th>
                    <th className="py-3.5 px-4">الحالة</th>
                    <th className="py-3.5 px-4">الإجمالي</th>
                    <th className="py-3.5 px-4">الإجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.map((order) => {
                    const tech = technicians.find((t) => t.id === order.technicianId);
                    const meta = STATUS_META[order.status] || STATUS_META.received;

                    return (
                      <tr key={order.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-4 px-4 font-black text-slate-900 tabular-nums" dir="ltr">
                          #{order.id}
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-bold text-slate-900">{order.title}</p>
                          <p className="text-xs text-slate-400">
                            {order.customerName} • <span dir="ltr">{order.customerPhone}</span>
                          </p>
                        </td>
                        <td className="py-4 px-4">
                          <p className="font-semibold text-slate-700">{order.district}</p>
                          <p className="text-xs text-slate-400">{order.dateLabel}</p>
                        </td>
                        <td className="py-4 px-4">
                          {tech ? (
                            <div className="flex items-center gap-2">
                              <img
                                src={tech.avatar}
                                alt={tech.name}
                                className="w-7 h-7 rounded-full object-cover"
                              />
                              <span className="font-bold text-slate-800">{tech.name}</span>
                            </div>
                          ) : (
                            <span className="text-xs font-bold text-amber-600">غير معين</span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${meta.cls}`}>
                            {meta.label}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-black text-slate-900 tabular-nums">
                          {order.total} ج.م
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openAssignModal(order)}
                              className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition"
                            >
                              {tech ? 'تغيير الفني' : 'تعيين فني'}
                            </button>
                            {order.status !== 'completed' && (
                              <button
                                type="button"
                                onClick={() => advanceOrderStatus(order.id)}
                                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                              >
                                تقدم
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Assign Technician Modal */}
      {modalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden animate-in fade-in">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-100 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-subtle text-primary flex items-center justify-center shrink-0">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                      تعيين فني معتمد للطلب
                    </h3>
                    <span
                      className="px-2.5 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-black tabular-nums"
                      dir="ltr"
                    >
                      #{modalOrder.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    اختر الفني الميداني الأنسب لتنفيذ الخدمة بأعلى جودة وسرعة استجابة
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOrder(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="bg-surface-muted rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-extrabold text-slate-900">{modalOrder.title}</span>
                <div className="flex items-center gap-3 text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-accent" />
                    {modalOrder.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {modalOrder.district}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-extrabold text-slate-900">
                    الفنيون المتاحون في النطاق الجغرافي ({technicians.length} فنيين)
                  </span>
                  <span className="text-[11px] text-slate-400">الترتيب حسب الأقرب مسافة</span>
                </div>

                {technicians.map((tech) => {
                  const selected = selectedTechId === tech.id;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setSelectedTechId(tech.id)}
                      className={`w-full rounded-2xl p-3.5 border text-right flex items-center justify-between gap-3 transition ${
                        selected
                          ? 'bg-primary-subtle/60 border-primary ring-2 ring-primary/15'
                          : 'bg-white border-slate-200 hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          checked={selected}
                          onChange={() => setSelectedTechId(tech.id)}
                          className="accent-primary"
                        />
                        <img
                          src={tech.avatar}
                          alt={tech.name}
                          className="w-11 h-11 rounded-xl object-cover"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold text-slate-900">{tech.name}</span>
                            {tech.isBestChoice && (
                              <span className="px-2 py-0.5 rounded-full bg-accent-soft text-accent-hover text-[10px] font-bold">
                                الخيار الأفضل
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500">{tech.specialty}</p>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5 tabular-nums">
                            <span className="inline-flex items-center gap-0.5 font-bold text-amber-600">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              {tech.rating} ({tech.reviewsCount})
                            </span>
                            <span>•</span>
                            <span>أنجز اليوم: {tech.completedToday} طلب</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-left shrink-0">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                            tech.isAvailableNow
                              ? 'bg-primary-subtle text-primary'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {tech.distanceText}
                        </span>
                        <p className="text-[10px] text-slate-400 mt-1">{tech.availabilityText}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  تعليمات تشغيلية وملاحظات خاصة بالفني (اختياري)
                </label>
                <input
                  type="text"
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="مثال: يرجى إحضار سلم بطول 3 أمتار وأسطوانة فريون R410A أصلية..."
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-primary"
                />
              </div>

              <div className="bg-surface-muted rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">إشعار العميل والفني تلقائياً</p>
                  <p className="text-[11px] text-slate-400">
                    إرسال تفاصيل الفني ورابط التتبع عبر WhatsApp و SMS
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold text-slate-700">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifyWhatsapp}
                      onChange={(e) => setNotifyWhatsapp(e.target.checked)}
                      className="accent-primary"
                    />
                    <span>واتساب</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifySms}
                      onChange={(e) => setNotifySms(e.target.checked)}
                      className="accent-primary"
                    />
                    <span>SMS</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 sm:p-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
              <span className="text-[11px] text-slate-500">
                سيتحول الطلب مباشرة إلى حالة "تم التأكيد"
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setModalOrder(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50"
                >
                  إلغاء
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAssign}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-extrabold shadow-sm"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>تأكيد وتعيين الفني</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
