import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-white">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-white">
                فيكسلي Fixly
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              منصتكم الأولى المتكاملة لخدمات الصيانة والتشغيل المنزلي الاحترافي. نضمن لكم سرعة الإنجاز، شفافية الأسعار، وأعلى معايير الحرفية.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>ضمان فيكسلي 30 يوم</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/services/ac" className="hover:text-white transition">
                  جميع الخدمات والأسعار
                </Link>
              </li>
              <li>
                <Link to="/my-orders" className="hover:text-white transition">
                  متابعة الطلبات المجدولة
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-white transition">
                  طلب صيانة فورية
                </Link>
              </li>
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">التغطية الجغرافية</h3>
            <p className="text-sm text-slate-400 mb-3">
              نخدم عملاءنا الكرام على مدار الساعة في المناطق التالية:
            </p>
            <div className="flex flex-wrap gap-2">
              {['القاهرة الجديدة', 'مدينة نصر', 'المعادي', 'الشيخ زايد'].map((area) => (
                <span
                  key={area}
                  className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-xs text-slate-200"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold text-sm mb-4">الدعم الفني والشكاوى</h3>
            <p className="text-sm text-slate-400 mb-3">
              فريقنا مستعد للإجابة على استفساراتكم ومساعدتكم طوال الأسبوع.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-200 tabular-nums">
                <Phone className="w-4 h-4 text-accent" />
                <span dir="ltr">FIXLY-800-123</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <Mail className="w-4 h-4 text-accent" />
                <span>care@fixly.app</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} منصة فيكسلي للصيانة المنزلية. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-4">
            <Link to="/admin/orders" className="hover:text-slate-300">
              لوحة الإدارة
            </Link>
            <Link to="/technician" className="hover:text-slate-300">
              بوابة الفني
            </Link>
            <span>سياسة الخصوصية</span>
            <span>الشروط والأحكام</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
