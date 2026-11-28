import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, User, Wrench, X } from 'lucide-react';
import { useFixly } from '../context/FixlyContext';

export default function Navbar() {
  const { cart } = useFixly();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-colors pb-1 ${
      isActive
        ? 'text-primary border-b-2 border-primary'
        : 'text-slate-600 hover:text-primary'
    }`;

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
            <NavLink to="/my-orders" className={navLinkClass}>
              طلباتي
            </NavLink>
            <span className="h-4 w-px bg-slate-200" />
            <NavLink to="/admin/orders" className={navLinkClass}>
              لوحة الإدارة
            </NavLink>
            <NavLink to="/technician" className={navLinkClass}>
              تطبيق الفني
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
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
            <Link
              to="/booking"
              className="bg-primary hover:bg-primary-hover text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm shadow-primary/20 transition"
            >
              احجز خدمة الآن
            </Link>
            <Link
              to="/my-orders"
              className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-hover transition"
              aria-label="حسابي"
            >
              <User className="w-4 h-4" />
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
            <Link
              to="/my-orders"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              طلباتي
            </Link>
            <Link
              to="/admin/orders"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              لوحة الإدارة
            </Link>
            <Link
              to="/technician"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              تطبيق الفني
            </Link>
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
