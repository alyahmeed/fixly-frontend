import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Wrench,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useFixly } from '../context/FixlyContext';

export default function AuthPage({ initialMode = 'login' }) {
  const navigate = useNavigate();
  const { login, register } = useFixly();

  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('customer');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Login fields
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  const redirectByRole = (selectedRole) => {
    if (selectedRole === 'admin') return '/admin/orders';
    if (selectedRole === 'technician') return '/technician';
    return '/my-orders';
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!identifier.trim() || !password.trim()) {
      setError('يرجى إدخال رقم الهاتف أو البريد الإلكتروني وكلمة المرور.');
      return;
    }
    await login({ identifier: identifier.trim(), role });
    navigate(redirectByRole(role));
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !phone.trim() || !regPassword.trim()) {
      setError('يرجى استكمال الاسم ورقم الهاتف وكلمة المرور.');
      return;
    }
    if (!acceptTerms) {
      setError('يرجى الموافقة على الشروط والأحكام للمتابعة.');
      return;
    }
    await register({
      name: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      role,
    });
    navigate(redirectByRole(role));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Form Side (RTL Start) */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            {/* Mode Switcher */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {mode === 'login'
                    ? 'أهلاً بعودتك إلى فيكسلي! تابع طلباتك واحجز صيانتك بسهولة.'
                    : 'انضم إلى آلاف العملاء واحجز فنيك المعتمد في أقل من دقيقة.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 bg-surface-muted p-1.5 rounded-2xl border border-slate-100">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-sm font-extrabold transition ${
                  mode === 'login'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                تسجيل الدخول
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-sm font-extrabold transition ${
                  mode === 'register'
                    ? 'bg-white text-primary shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                حساب جديد
              </button>
            </div>

            {/* Role Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-600">نوع الحساب</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'customer', label: 'عميل' },
                  { id: 'technician', label: 'فني معتمد' },
                  { id: 'admin', label: 'إدارة' },
                ].map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition ${
                      role === r.id
                        ? 'bg-primary-subtle border-primary text-primary'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    رقم الهاتف أو البريد الإلكتروني
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-slate-400 absolute right-3.5" />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="01012345678 أو name@example.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-slate-700">كلمة المرور</label>
                    <button
                      type="button"
                      onClick={() => setIdentifier('01012345678') || setPassword('123456')}
                      className="text-[11px] font-bold text-primary hover:underline"
                    >
                      تعبئة بيانات تجريبية
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-slate-400 absolute right-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-10 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute left-3.5 text-slate-400 hover:text-slate-600"
                      aria-label="إظهار أو إخفاء كلمة المرور"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md shadow-primary/25 transition"
                >
                  <span>دخول إلى حسابي</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    الاسم بالكامل *
                  </label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-slate-400 absolute right-3.5" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: أحمد الشربيني"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      رقم الهاتف (واتساب) *
                    </label>
                    <div className="relative flex items-center">
                      <Phone className="w-4 h-4 text-slate-400 absolute right-3.5" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01012345678"
                        dir="ltr"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-4 py-3 text-sm text-slate-800 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      البريد الإلكتروني (اختياري)
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute right-3.5" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        dir="ltr"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    كلمة المرور *
                  </label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-slate-400 absolute right-3.5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="6 أحرف على الأقل"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-10 pl-10 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute left-3.5 text-slate-400 hover:text-slate-600"
                      aria-label="إظهار أو إخفاء كلمة المرور"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="accent-primary rounded"
                  />
                  <span>أوافق على الشروط والأحكام وسياسة الخصوصية الخاصة بمنصة فيكسلي</span>
                </label>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md shadow-accent/25 transition"
                >
                  <span>إنشاء الحساب الآن</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </form>
            )}

            <p className="text-center text-xs text-slate-400 pt-2">
              <Link to="/" className="text-primary font-bold hover:underline">
                العودة إلى الصفحة الرئيسية
              </Link>
            </p>
          </div>

          {/* Brand Info Side (RTL End) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-primary-dark via-primary to-blue-500 text-white p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
                <Wrench className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-black leading-snug">
                صيانة منزلك صارت أسهل وأضمن مع فيكسلي
              </h2>
              <p className="text-sm text-blue-100 leading-relaxed">
                سجّل دخولك لمتابعة حالة طلباتك لحظة بلحظة، والاحتفاظ بفواتيرك وضمان الـ 30 يوماً في مكان واحد.
              </p>
            </div>

            <div className="space-y-3.5 text-sm">
              {[
                { icon: BadgeCheck, text: 'فنيون معتمدون ومفحوصون أمنياً 100%' },
                { icon: ShieldCheck, text: 'ضمان حقيقي 30 يوماً على الصيانة والقطع' },
                { icon: Wrench, text: 'أسعار ثابتة وواضحة بدون أي رسوم خفية' },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur rounded-2xl px-4 py-3"
                >
                  <item.icon className="w-5 h-5 text-amber-300 shrink-0" />
                  <span className="text-xs sm:text-sm font-bold">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
