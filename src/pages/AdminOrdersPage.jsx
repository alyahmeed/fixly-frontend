import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Loader2,
  LogOut,
  MapPin,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
} from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { useFixly } from '../context/FixlyContext';
import { adminApi } from '../services/adminApi';

const STATUS_META = {
  pending: { label: 'جديد', cls: 'bg-amber-50 text-amber-700' },
  assigned: { label: 'تم التعيين', cls: 'bg-primary-subtle text-primary' },
  on_the_way: { label: 'في الطريق', cls: 'bg-blue-50 text-blue-700' },
  in_progress: { label: 'قيد التنفيذ', cls: 'bg-accent-soft text-accent-hover' },
  completed: { label: 'مكتمل', cls: 'bg-emerald-50 text-emerald-700' },
  cancelled: { label: 'ملغى', cls: 'bg-rose-50 text-rose-700' },
};

export default function AdminOrdersPage() {
  const { user, logout, categories } = useFixly();
  const navigate = useNavigate();

  const [tab, setTab] = useState('orders');
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState(null);
  const [technicians, setTechnicians] = useState([]);
  const [users, setUsers] = useState([]);
  const [adminServices, setAdminServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOrder, setModalOrder] = useState(null);
  const [selectedTechId, setSelectedTechId] = useState('');
  const [assigning, setAssigning] = useState(false);

  // Add service modal
  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    category: '',
    price: '',
    duration: '45 دقيقة',
    description: '',
  });
  const [savingService, setSavingService] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [ordersData, statsData, allUsers, servicesData] = await Promise.all([
        adminApi.getBookings({ status: statusFilter, q: searchQuery }),
        adminApi.getStats(),
        adminApi.getUsers(),
        adminApi.getServices(),
      ]);
      setBookings(ordersData);
      setStats(statsData);
      setUsers(allUsers);
      setTechnicians(allUsers.filter((u) => u.role === 'technician' && u.isActive));
      setAdminServices(servicesData);
    } catch (err) {
      setError(err.message || 'تعذر تحميل بيانات لوحة الإدارة');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData();
  };

  const openAssignModal = (order) => {
    setModalOrder(order);
    setSelectedTechId(order.technician?._id || technicians[0]?._id || '');
  };

  const handleConfirmAssign = async () => {
    if (!modalOrder || !selectedTechId) return;
    setAssigning(true);
    setError('');
    try {
      const updated = await adminApi.assignTechnician(modalOrder._id, selectedTechId);
      setBookings((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
      setModalOrder(null);
      const freshStats = await adminApi.getStats();
      setStats(freshStats);
    } catch (err) {
      setError(err.message || 'تعذر تعيين الفني');
    } finally {
      setAssigning(false);
    }
  };

  const handleToggleUser = async (targetUser) => {
    try {
      const updated = await adminApi.toggleUserStatus(targetUser._id, !targetUser.isActive);
      const nextUsers = users.map((u) => (u._id === updated._id ? updated : u));
      setUsers(nextUsers);
      setTechnicians(nextUsers.filter((u) => u.role === 'technician' && u.isActive));
    } catch (err) {
      setError(err.message || 'تعذر تحديث حالة المستخدم');
    }
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    if (!newService.name.trim() || !newService.price) return;
    setSavingService(true);
    setError('');
    try {
      const catId = newService.category || categories[0]?.id;
      await adminApi.createService({
        name: newService.name.trim(),
        category: catId,
        price: Number(newService.price),
        duration: newService.duration.trim() || '45 دقيقة',
        description: newService.description.trim(),
        available: true,
      });
      setServiceModalOpen(false);
      setNewService({ name: '', category: '', price: '', duration: '45 دقيقة', description: '' });
      const fresh = await adminApi.getServices();
      setAdminServices(fresh);
    } catch (err) {
      setError(err.message || 'تعذر إضافة الخدمة');
    } finally {
      setSavingService(false);
    }
  };

  const handleToggleServiceAvailable = async (service) => {
    try {
      const updated = await adminApi.updateService(service._id, { available: !service.available });
      setAdminServices((prev) =>
        prev.map((s) => (s._id === updated._id ? { ...s, available: updated.available } : s))
      );
    } catch (err) {
      setError(err.message || 'تعذر تحديث حالة الخدمة');
    }
  };

  const handleDeleteService = async (id) => {
    try {
      await adminApi.deleteService(id);
      setAdminServices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err.message || 'تعذر حذف الخدمة');
    }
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
                <p className="text-[11px] text-slate-400">لوحة الإدارة</p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="lg:hidden p-2 rounded-lg text-rose-600 hover:bg-rose-50"
              aria-label="تسجيل الخروج"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            <button
              type="button"
              onClick={() => setTab('orders')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                tab === 'orders' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              <span>الطلبات</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('services')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                tab === 'services' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Wrench className="w-4 h-4" />
              <span>الخدمات والأسعار</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('customers')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                tab === 'customers' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>العملاء</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('technicians')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap ${
                tab === 'technicians' ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>الفنيون</span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-slate-100 space-y-3">
          <div className="bg-surface-muted rounded-xl p-3">
            <p className="text-xs font-extrabold text-slate-900">{user?.name}</p>
            <p className="text-[11px] text-slate-400">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="flex items-center gap-2 text-xs font-bold text-rose-600 hover:text-rose-700 px-2"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <form
            onSubmit={handleSearchSubmit}
            className="flex-1 min-w-[220px] max-w-md flex items-center gap-2 bg-surface-muted border border-slate-200 rounded-xl px-3.5 py-2"
          >
            <Search className="w-4 h-4 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="بحث برقم الطلب، الهاتف أو العنوان..."
              className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
          </form>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>تحديث</span>
            </button>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              متصل بالخادم
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 space-y-6">
          {error && (
            <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm font-bold px-4 py-3 rounded-2xl">
              {error}
            </div>
          )}

          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatsCard
              title="طلبات اليوم"
              value={stats?.todayBookings ?? 0}
              subtitle={`إجمالي الطلبات: ${stats?.totalBookings ?? 0}`}
              icon={ClipboardList}
              tone="primary"
            />
            <StatsCard
              title="بانتظار تعيين فني"
              value={stats?.pendingCount ?? 0}
              subtitle="يتطلب إجراء فوري"
              icon={Clock}
              tone="accent"
            />
            <StatsCard
              title="فنيون نشطون"
              value={stats?.activeTechnicians ?? 0}
              subtitle="متاح للتوزيع"
              icon={UserCheck}
              tone="emerald"
            />
            <StatsCard
              title="إجمالي الإيرادات"
              value={`${stats?.totalRevenue ?? 0} ج.م`}
              subtitle="باستثناء الطلبات الملغاة"
              icon={Wallet}
              tone="amber"
            />
          </div>

          {loading ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 flex flex-col items-center gap-3 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
              <p className="text-sm font-bold">جاري تحميل البيانات...</p>
            </div>
          ) : tab === 'orders' ? (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-slate-900">إدارة الطلبات وتوزيع الفنيين</h2>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: 'all', label: 'الكل' },
                    { key: 'pending', label: 'جديد' },
                    { key: 'assigned', label: 'تم التعيين' },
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
                      <th className="py-3.5 px-4">العنوان والموعد</th>
                      <th className="py-3.5 px-4">الفني المعين</th>
                      <th className="py-3.5 px-4">الحالة</th>
                      <th className="py-3.5 px-4">الإجمالي</th>
                      <th className="py-3.5 px-4">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((order) => {
                      const meta = STATUS_META[order.status] || STATUS_META.pending;
                      const title = order.services?.map((s) => s.name).join(' + ') || 'خدمة صيانة';
                      return (
                        <tr key={order._id} className="hover:bg-slate-50/70 transition">
                          <td className="py-4 px-4 font-black text-slate-900 tabular-nums" dir="ltr">
                            #{order.orderNumber}
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-bold text-slate-900">{title}</p>
                            <p className="text-xs text-slate-400">
                              {order.customer?.name} • <span dir="ltr">{order.phone}</span>
                            </p>
                          </td>
                          <td className="py-4 px-4">
                            <p className="font-semibold text-slate-700 max-w-[220px] truncate">
                              {order.address}
                            </p>
                            <p className="text-xs text-slate-400">{order.date}</p>
                          </td>
                          <td className="py-4 px-4">
                            {order.technician ? (
                              <span className="font-bold text-slate-800">{order.technician.name}</span>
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
                            {!['completed', 'cancelled'].includes(order.status) && (
                              <button
                                type="button"
                                onClick={() => openAssignModal(order)}
                                className="px-3 py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition"
                              >
                                {order.technician ? 'تغيير الفني' : 'تعيين فني'}
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : tab === 'services' ? (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-slate-900">إدارة الخدمات والأسعار</h2>
                <button
                  type="button"
                  onClick={() => setServiceModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة خدمة</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-bold">
                    <tr>
                      <th className="py-3.5 px-4">الخدمة</th>
                      <th className="py-3.5 px-4">القسم</th>
                      <th className="py-3.5 px-4">السعر</th>
                      <th className="py-3.5 px-4">المدة</th>
                      <th className="py-3.5 px-4">التوفر</th>
                      <th className="py-3.5 px-4">إجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {adminServices.map((srv) => (
                      <tr key={srv._id} className="hover:bg-slate-50/70">
                        <td className="py-3.5 px-4 font-bold text-slate-900">{srv.name}</td>
                        <td className="py-3.5 px-4 text-slate-600">{srv.category?.name || '-'}</td>
                        <td className="py-3.5 px-4 font-black text-primary tabular-nums">{srv.price} ج.م</td>
                        <td className="py-3.5 px-4 text-slate-600">{srv.duration}</td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => handleToggleServiceAvailable(srv)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              srv.available ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            {srv.available ? 'متاحة' : 'متوقفة'}
                          </button>
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={() => handleDeleteService(srv._id)}
                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                            aria-label="حذف الخدمة"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : tab === 'customers' ? (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">إدارة العملاء</h2>
                <span className="px-2.5 py-1 rounded-full bg-primary-subtle text-primary text-xs font-bold tabular-nums">
                  {users.filter((u) => u.role === 'customer').length} عميل
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-bold">
                    <tr>
                      <th className="py-3.5 px-4">الاسم</th>
                      <th className="py-3.5 px-4">البريد الإلكتروني</th>
                      <th className="py-3.5 px-4">الهاتف</th>
                      <th className="py-3.5 px-4">الحالة</th>
                      <th className="py-3.5 px-4">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users
                      .filter((u) => u.role === 'customer')
                      .map((u) => (
                        <tr key={u._id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{u.name}</td>
                          <td className="py-3.5 px-4 text-slate-600" dir="ltr">{u.email}</td>
                          <td className="py-3.5 px-4 text-slate-600 tabular-nums" dir="ltr">{u.phone}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                u.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {u.isActive ? 'نشط' : 'موقوف'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => handleToggleUser(u)}
                              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                            >
                              {u.isActive ? 'إيقاف' : 'تفعيل'}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-base font-extrabold text-slate-900">إدارة الفنيين المعتمدين</h2>
                <span className="px-2.5 py-1 rounded-full bg-accent-soft text-accent-hover text-xs font-bold tabular-nums">
                  {users.filter((u) => u.role === 'technician').length} فني
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs sm:text-sm">
                  <thead className="bg-slate-50 text-slate-500 font-bold">
                    <tr>
                      <th className="py-3.5 px-4">الفني</th>
                      <th className="py-3.5 px-4">التخصص</th>
                      <th className="py-3.5 px-4">التقييم</th>
                      <th className="py-3.5 px-4">الهاتف</th>
                      <th className="py-3.5 px-4">البريد الإلكتروني</th>
                      <th className="py-3.5 px-4">الحالة</th>
                      <th className="py-3.5 px-4">الإجراء</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users
                      .filter((u) => u.role === 'technician')
                      .map((u) => (
                        <tr key={u._id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-bold text-slate-900">{u.name}</td>
                          <td className="py-3.5 px-4 text-slate-600">{u.specialty || 'فني معتمد'}</td>
                          <td className="py-3.5 px-4 font-bold text-amber-600 tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              {u.rating || 4.9}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 tabular-nums" dir="ltr">{u.phone}</td>
                          <td className="py-3.5 px-4 text-slate-600" dir="ltr">{u.email}</td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                u.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {u.isActive ? 'نشط' : 'موقوف'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <button
                              type="button"
                              onClick={() => handleToggleUser(u)}
                              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                            >
                              {u.isActive ? 'إيقاف' : 'تفعيل'}
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Assign Technician Modal */}
      {modalOrder && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden">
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
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-subtle text-primary text-xs font-black tabular-nums" dir="ltr">
                      #{modalOrder.orderNumber}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">اختر الفني المناسب لتنفيذ الخدمة</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalOrder(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="bg-surface-muted rounded-2xl p-3.5 text-xs space-y-1">
                <p className="font-extrabold text-slate-900">
                  {modalOrder.services?.map((s) => s.name).join(' + ')}
                </p>
                <p className="text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {modalOrder.address}
                </p>
              </div>

              <div className="space-y-2.5">
                {technicians.map((tech) => {
                  const selected = selectedTechId === tech._id;
                  return (
                    <button
                      key={tech._id}
                      type="button"
                      onClick={() => setSelectedTechId(tech._id)}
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
                          onChange={() => setSelectedTechId(tech._id)}
                          className="accent-primary"
                        />
                        <div>
                          <span className="text-sm font-extrabold text-slate-900">{tech.name}</span>
                          <p className="text-[11px] text-slate-500">{tech.specialty || 'فني معتمد'}</p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {tech.rating || 4.9}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-5 sm:p-6 border-t border-slate-100 flex items-center justify-end gap-2.5 bg-slate-50/70">
              <button
                type="button"
                onClick={() => setModalOrder(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs sm:text-sm font-bold text-slate-700"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={assigning || !selectedTechId}
                onClick={handleConfirmAssign}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{assigning ? 'جاري التعيين...' : 'تأكيد وتعيين الفني'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Service Modal */}
      {serviceModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateService}
            className="bg-white rounded-3xl max-w-md w-full shadow-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">إضافة خدمة جديدة</h3>
              <button type="button" onClick={() => setServiceModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">اسم الخدمة *</label>
              <input
                type="text"
                required
                value={newService.name}
                onChange={(e) => setNewService((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">القسم *</label>
                <select
                  value={newService.category || categories[0]?.id || ''}
                  onChange={(e) => setNewService((p) => ({ ...p, category: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">السعر (ج.م) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={newService.price}
                  onChange={(e) => setNewService((p) => ({ ...p, price: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">المدة</label>
              <input
                type="text"
                value={newService.duration}
                onChange={(e) => setNewService((p) => ({ ...p, duration: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">الوصف</label>
              <textarea
                rows={2}
                value={newService.description}
                onChange={(e) => setNewService((p) => ({ ...p, description: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={savingService}
              className="w-full py-3 rounded-xl bg-primary text-white text-sm font-extrabold"
            >
              {savingService ? 'جاري الحفظ...' : 'حفظ الخدمة'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
