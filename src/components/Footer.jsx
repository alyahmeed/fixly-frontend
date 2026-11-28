import { Link } from 'react-router-dom';
import { Mail, Phone, ShieldCheck, Wrench } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-white">فيكسلي Fixly</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              منصتكم الأولى المتكاملة لخدمات الصيانة والتشغيل المنزلي الاحترافي. نضمن لكم سرعة الإنجاز، شفافية الأسعار، وأعلى معايير الحرفية.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ضمان فيكسلي 30 يوم</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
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

          {/* Cities */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">التغطية الجغرافية</h4>
            <p className="text-xs text-slate-400 mb-3">
              نخدم عملاءنا الكرام على مدار الساعة في المدن التالية:
            </p>
            <div className="flex flex-wrap gap-2">
              {['القاهرة', 'الجيزة', 'الإسكندرية', 'التجمع الخامس'].map((city) => (
                <span
                  key={city}
                  className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-medium text-slate-200"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4">الدعم الفني والشكاوى</h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              فريقنا مستعد للإجابة على استفساراتكم ومساعدتكم طوال الأسبوع.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-slate-200 font-semibold tabular-nums">
                <Phone className="w-4 h-4 text-accent" />
                <span dir="ltr">FIXLY-800-123</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-accent" />
                <span>care@fixly.eg</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 منصة فيكسلي للصيانة المنزلية. جميع الحقوق محفوظة.</p>
          <div className="flex items-center gap-5">
            <Link to="/" className="hover:text-slate-300">
              سياسة الخصوصية
            </Link>
            <Link to="/" className="hover:text-slate-300">
              الشروط والأحكام
            </Link>
            <Link to="/" className="hover:text-slate-300">
              الأسئلة الشائعة
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
