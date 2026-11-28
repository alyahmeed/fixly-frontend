import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BadgeCheck,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Phone,
  Shield,
  ShieldCheck,
  User,
  Wrench,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useFixly } from '../context/FixlyContext';

function getRedirectForRole(role, from) {
  if (from && from !== '/login' && from !== '/register') return from;
  if (role === 'admin') return '/admin/orders';
  if (role === 'technician') return '/technician';
  return '/my-orders';
}

export default function AuthPage({ initialMode = 'login' }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register } = useFixly();

  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [regRole, setRegRole] = useState('customer');
  const [specialty, setSpecialty] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  const performLogin = async (loginEmail, loginPassword) => {
    setError('');
    setSubmitting(true);
    try {
      const loggedInUser = await login({ email: loginEmail.trim(), password: loginPassword });
      const target = getRedirectForRole(loggedInUser.role, location.state?.from);
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || 'تعذر تسجيل الدخول');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور.');
      return;
    }
    await performLogin(email, password);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!fullName.trim() || !phone.trim() || !regEmail.trim() || !regPassword) {
      setError('يرجى استكمال الاسم ورقم الهاتف والبريد الإلكتروني وكلمة المرور.');
      return;
    }
    if (regPassword.length < 6) {
      setError('يجب أن تكون كلمة المرور 6 أحرف على الأقل.');
      return;
    }
    if (!acceptTerms) {
      setError('يرجى الموافقة على الشروط والأحكام للمتابعة.');
      return;
    }

    setSubmitting(true);
    try {
      const registeredUser = await register({
        name: fullName.trim(),
        phone: phone.trim(),
        email: regEmail.trim(),
        password: regPassword,
        role: regRole,
        specialty: regRole === 'technician' ? specialty.trim() : undefined,
      });
      const target = getRedirectForRole(registeredUser.role, location.state?.from);
      navigate(target, { replace: true });
    } catch (err) {
      setError(err.message || 'تعذر إنشاء الحساب');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-muted">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          {/* Form Side */}
          <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {mode === 'login'
                  ? 'سجّل دخولك كعميل، فني معتمد، أو مدير عمليات.'
                  : 'أنشئ حسابك كعميل أو فني معتمد وابدأ فوراً.'}
              </p>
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

            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold px-4 py-3 rounded-xl">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <div className="space-y-5">
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      البريد الإلكتروني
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

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      كلمة المرور
                    </label>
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
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover disabled:opacity-60 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md shadow-primary/25 transition"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>جاري تسجيل الدخول...</span>
                      </>
                    ) : (
                      <>
                        <span>دخول إلى حسابي</span>
                        <ArrowLeft className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Quick Access for Admin & Technician */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs font-bold text-slate-500">
                    دخول سريع لتجربة لوحة الإدارة وتطبيق الفني:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => performLogin('admin@fixly.eg', 'Admin@123')}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-primary/25 bg-primary-subtle/60 hover:bg-primary-subtle text-primary text-xs font-extrabold transition"
                    >
                      <Shield className="w-4 h-4" />
                      <span>دخول كإدارة (Admin)</span>
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => performLogin('karim@fixly.eg', 'Tech@123')}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-accent/25 bg-accent-soft/60 hover:bg-accent-soft text-accent-hover text-xs font-extrabold transition"
                    >
                      <Wrench className="w-4 h-4" />
                      <span>دخول كفني (م. كريم)</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    نوع الحساب
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setRegRole('customer')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                        regRole === 'customer'
                          ? 'bg-primary-subtle border-primary text-primary'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      عميل (حجز صيانة)
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegRole('technician')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-extrabold border transition ${
                        regRole === 'technician'
                          ? 'bg-accent-soft border-accent text-accent-hover'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      فني معتمد (تنفيذ زيارات)
                    </button>
                  </div>
                </div>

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

                {regRole === 'technician' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      التخصص المهني
                    </label>
                    <input
                      type="text"
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder="مثال: فني تكييف وتبريد معتمد"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    />
                  </div>
                )}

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
                      البريد الإلكتروني *
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-slate-400 absolute right-3.5" />
                      <input
                        type="email"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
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
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover disabled:opacity-60 text-white font-extrabold text-sm py-3.5 rounded-xl shadow-md shadow-accent/25 transition"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جاري إنشاء الحساب...</span>
                    </>
                  ) : (
                    <>
                      <span>إنشاء الحساب الآن</span>
                      <ArrowLeft className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

            <p className="text-center text-xs text-slate-400 pt-2">
              <Link to="/" className="text-primary font-bold hover:underline">
                العودة إلى الصفحة الرئيسية
              </Link>
            </p>
          </div>

          {/* Brand Info Side */}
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
