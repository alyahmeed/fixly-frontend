import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, Menu, ShoppingBag, User, Wrench, X } from 'lucide-react';
import { useFixly } from '../context/FixlyContext';

export default function Navbar() {
  const { cart, user, logout } = useFixly();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors pb-1 ${
      isActive
        ? 'text-primary border-b-2 border-primary'
        : 'text-slate-600 hover:text-primary'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 py-3 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm shadow-primary/25">
              <Wrench className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold text-slate-900">فيكسلي</span>
                <span className="text-sm font-bold text-primary">Fixly</span>
              </div>
              <p className="text-[11px] font-medium text-accent flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                خدمات منزلية موثوقة
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            <NavLink to="/" end className={navLinkClass}>
              الرئيسية
            </NavLink>
            <NavLink to="/services/ac" className={navLinkClass}>
              الخدمات
            </NavLink>
            {(!user || user.role === 'customer') && (
              <NavLink to="/my-orders" className={navLinkClass}>
                طلباتي
              </NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin/orders" className={navLinkClass}>
                لوحة الإدارة
              </NavLink>
            )}
            {user?.role === 'technician' && (
              <NavLink to="/technician" className={navLinkClass}>
                تطبيق الفني
              </NavLink>
            )}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {(!user || user.role === 'customer') && (
              <Link
                to="/booking"
                className="relative inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-primary px-3 py-2 rounded-lg hover:bg-slate-50 transition"
                title="سلة الخدمات"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>السلة</span>
                {totalItems > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold bg-accent text-white rounded-full tabular-nums">
                    {totalItems}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-2 rounded-xl flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span>{user.name}</span>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition"
                  title="تسجيل الخروج"
                  aria-label="تسجيل الخروج"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="text-sm font-bold text-slate-700 hover:text-primary px-3 py-2 rounded-xl hover:bg-slate-50 transition"
              >
                تسجيل الدخول
              </Link>
            )}

            <Link
              to="/booking"
              className="bg-primary hover:bg-primary-hover text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm shadow-primary/20 transition"
            >
              احجز خدمة الآن
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            aria-label="القائمة"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden pb-4 pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              الرئيسية
            </Link>
            <Link
              to="/services/ac"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              الخدمات
            </Link>
            {(!user || user.role === 'customer') && (
              <Link
                to="/my-orders"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                طلباتي
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link
                to="/admin/orders"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                لوحة الإدارة
              </Link>
            )}
            {user?.role === 'technician' && (
              <Link
                to="/technician"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                تطبيق الفني
              </Link>
            )}
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-rose-600 hover:bg-rose-50 text-right"
              >
                تسجيل الخروج ({user.name})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-semibold text-primary hover:bg-primary-subtle"
              >
                تسجيل الدخول / حساب جديد
              </Link>
            )}
            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="mt-2 bg-primary text-white text-center text-sm font-bold px-4 py-2.5 rounded-xl"
            >
              احجز خدمة الآن ({totalItems})
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
