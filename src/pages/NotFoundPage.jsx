import { Link } from 'react-router-dom';
import { ArrowRight, Wrench } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main id="main-content" className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-5 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-primary-subtle text-primary flex items-center justify-center mx-auto">
            <Wrench className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <span className="caption-3 text-accent tabular-nums">خطأ 404</span>
            <h1 className="heading-3 text-slate-900">الصفحة غير موجودة</h1>
            <p className="body-5 text-slate-500">
              يبدو أن الرابط الذي تحاول الوصول إليه غير صحيح أو تم نقله.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="btn-motion inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white button-sm px-5 py-3 rounded-xl"
            >
              <ArrowRight className="w-4 h-4" />
              <span>العودة للرئيسية</span>
            </Link>
            <Link
              to="/services/ac"
              className="btn-motion inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 button-sm px-5 py-3 rounded-xl"
            >
              <span>تصفح الخدمات</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
