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
    `body-4 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] px-3 py-1.5 rounded-xl ${
      isActive
        ? 'text-primary bg-primary-subtle'
        : 'text-slate-600 hover:text-primary hover:bg-slate-50'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/login');
  };

  const mobileLinks = [
    { to: '/', label: 'الرئيسية', show: true },
    { to: '/services/ac', label: 'الخدمات', show: true },
    { to: '/my-orders', label: 'طلباتي', show: !user || user.role === 'customer' },
    { to: '/admin/orders', label: 'لوحة الإدارة', show: user?.role === 'admin' },
    { to: '/technician', label: 'تطبيق الفني', show: user?.role === 'technician' },
  ].filter((item) => item.show);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-xl focus:font-semibold"
      >
        تخطي إلى المحتوى
      </a>

      <header className="sticky top-3 z-40 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-2xl shadow-sm px-4 sm:px-6">
          <div className="py-3 flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-bold text-slate-900">فيكسلي</span>
                  <span className="text-sm font-semibold text-primary">Fixly</span>
                </div>
                <p className="caption-4 text-accent flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                  خدمات منزلية موثوقة
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2" aria-label="التنقل الرئيسي">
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
            <div className="hidden md:flex items-center gap-2.5">
              {(!user || user.role === 'customer') && (
                <Link
                  to="/booking"
                  className="btn-motion relative inline-flex items-center gap-2 button-sm text-slate-600 hover:text-primary px-3 py-2 rounded-xl hover:bg-slate-50"
                  title="سلة الخدمات"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>السلة</span>
                  {totalItems > 0 && (
                    <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 caption-3 bg-accent text-white rounded-full tabular-nums">
                      {totalItems}
                    </span>
                  )}
                </Link>
              )}

              {user ? (
                <div className="flex items-center gap-2">
                  <span className="caption-3 text-slate-700 bg-slate-100 px-3 py-2 rounded-xl flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-primary" />
                    <span>{user.name}</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn-motion p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50"
                    title="تسجيل الخروج"
                    aria-label="تسجيل الخروج"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="btn-motion button-sm text-slate-700 hover:text-primary px-3 py-2 rounded-xl hover:bg-slate-50"
                >
                  تسجيل الدخول
                </Link>
              )}

              <Link
                to="/booking"
                className="btn-motion bg-primary hover:bg-primary-hover text-white button-sm px-4 py-2.5 rounded-xl"
              >
                احجز خدمة الآن
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="btn-motion md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              aria-label="القائمة"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-height Mobile Panel (B7) */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-white/95 backdrop-blur-lg pt-24 px-6 pb-8 flex flex-col justify-between overflow-y-auto">
          <nav className="flex flex-col gap-2">
            {mobileLinks.map((item, idx) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                style={{ transitionDelay: `${Math.min(idx * 60, 360)}ms` }}
                className="px-4 py-3.5 rounded-2xl title-2 text-slate-800 hover:bg-primary-subtle hover:text-primary transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                {item.label}
              </Link>
            ))}

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="px-4 py-3.5 rounded-2xl title-2 text-rose-600 hover:bg-rose-50 text-right"
              >
                تسجيل الخروج ({user.name})
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3.5 rounded-2xl title-2 text-primary hover:bg-primary-subtle"
              >
                تسجيل الدخول أو حساب جديد
              </Link>
            )}
          </nav>

          <Link
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="btn-motion bg-primary text-white text-center button-md px-5 py-3.5 rounded-2xl"
          >
            احجز خدمة الآن ({totalItems})
          </Link>
        </div>
      )}
    </>
  );
}
