/**
 * AdminLogin.jsx
 * صفحة تسجيل الدخول — ZHA Admin
 *
 * الاستخدام:
 *   import AdminLogin from './pages/AdminLogin';
 *
 * المتطلبات:
 *   - redux-toolkit مع authSlice (راجع authSlice.js)
 *   - BASE من api/index.js
 *   - lucide-react
 */

import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";
import { setAuth, fetchAccount } from "store/authSlice"; // ← عدّل المسار
import { BASE } from "../api/siteApi"; // ← عدّل المسار
import Logo from "components/common/logo";

// ─────────────────────────────────────────────────────────────────────────────
//  CSS — نفس هوية ZHA تماماً
// ─────────────────────────────────────────────────────────────────────────────
const LOGIN_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap');

  :root {
    --navy: #03045e;
    --blue: #0077b6;
    --sky:  #00b4d8;
    --light:#90e0ef;
    --pale: #caf0f8;
    --amber:#fb8500;
    --gold: #ffb703;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  /* ── root ── */
  .zl-root {
    min-height: 100vh;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Cairo', sans-serif;
    direction: rtl;
    position: relative;
    overflow: hidden;
    background: var(--navy);
  }

  /* ── خلفية متحركة ── */
  .zl-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }

  .zl-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(0,180,216,0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0,180,216,0.05) 1px, transparent 1px);
    background-size: 64px 64px;
  }

  .zl-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(90px);
    animation: zl-orb-float 12s ease-in-out infinite;
  }
  .zl-orb-1 {
    width: 700px; height: 700px;
    background: radial-gradient(circle, rgba(0,119,182,0.40), transparent 65%);
    top: -280px; right: -180px;
    animation-duration: 14s;
  }
  .zl-orb-2 {
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(0,180,216,0.28), transparent 65%);
    bottom: -200px; left: -120px;
    animation-duration: 10s;
    animation-direction: reverse;
    animation-delay: -4s;
  }
  .zl-orb-3 {
    width: 260px; height: 260px;
    background: radial-gradient(circle, rgba(251,133,0,0.18), transparent 65%);
    top: 42%; left: 32%;
    animation-duration: 18s;
    animation-delay: -8s;
  }
  @keyframes zl-orb-float {
    0%,100% { transform: translate(0,0)    scale(1);    }
    33%      { transform: translate(18px,-26px) scale(1.07); }
    66%      { transform: translate(-14px,18px) scale(0.94); }
  }

  /* نقاط زخرفية */
  .zl-dots {
    position: absolute; inset: 0;
    background-image: radial-gradient(rgba(0,180,216,0.12) 1.5px, transparent 1.5px);
    background-size: 30px 30px;
    opacity: 0.6;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
  }

  /* ── البطاقة ── */
  .zl-card {
    position: relative; z-index: 10;
    width: 448px;
    max-width: calc(100vw - 24px);
    background: white;
    border-radius: 28px;
    padding: 44px 40px 36px;
    box-shadow:
      0 0 0 1px rgba(0,180,216,0.14),
      0 2px 4px rgba(3,4,94,0.06),
      0 24px 60px rgba(3,4,94,0.45),
      0 48px 100px rgba(3,4,94,0.3),
      0 0 80px rgba(0,119,182,0.14);
    animation: zl-card-rise 0.55s cubic-bezier(0.16,1,0.3,1) both;
  }
  @keyframes zl-card-rise {
    from { opacity:0; transform:translateY(28px) scale(0.96); }
    to   { opacity:1; transform:translateY(0)    scale(1);    }
  }

  /* ── شعار ── */
  .zl-logo {
    display: flex; flex-direction: column;
    align-items: center; gap: 14px;
    margin-bottom: 28px;
  }
  .zl-badge {
    width: 80px; height: 80px;
    border-radius: 22px;
    background: linear-gradient(135deg, var(--navy) 0%, var(--blue) 55%, var(--sky) 100%);
    display: flex; align-items: center; justify-content: center;
    font-size: 26px; font-weight: 900; color: white; letter-spacing: -2px;
    box-shadow:
      0 0 0 5px rgba(0,119,182,0.12),
      0 18px 42px rgba(0,119,182,0.48);
    position: relative;
    animation: zl-badge-pulse 3s ease-in-out infinite;
  }
  @keyframes zl-badge-pulse {
    0%,100% { box-shadow: 0 0 0 5px rgba(0,119,182,0.12), 0 18px 42px rgba(0,119,182,0.48); }
    50%      { box-shadow: 0 0 0 8px rgba(0,119,182,0.08), 0 22px 52px rgba(0,119,182,0.38); }
  }
  .zl-badge::after {
    content: '';
    position: absolute; inset: -1px;
    border-radius: 22px;
    background: linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 60%);
    pointer-events: none;
  }
  .zl-logo-text { text-align: center; }
  .zl-logo-text h1 {
    font-size: 21px; font-weight: 900;
    color: var(--navy); margin-bottom: 3px; letter-spacing: -0.3px;
  }
  .zl-logo-text p { font-size: 13px; color: #64748b; font-weight: 500; }

  /* ── فاصل ── */
  .zl-sep {
    height: 1px;
    background: linear-gradient(to left, transparent, rgba(0,180,216,0.22), transparent);
    margin-bottom: 28px;
  }

  /* ── حقل ── */
  .zl-field { margin-bottom: 18px; }
  .zl-label {
    display: block; font-size: 11.5px; font-weight: 700;
    color: #64748b; text-transform: uppercase;
    letter-spacing: 0.55px; margin-bottom: 7px;
  }
  .zl-inp-wrap { position: relative; }
  .zl-ico-r {
    position: absolute; right: 13px; top: 50%;
    transform: translateY(-50%);
    color: #94a3b8; pointer-events: none;
    display: flex; align-items: center;
    transition: color 0.2s;
  }
  .zl-inp-wrap:focus-within .zl-ico-r { color: var(--blue); }
  .zl-input {
    width: 100%;
    padding: 12px 44px 12px 44px;
    border: 1.5px solid rgba(0,180,216,0.2);
    border-radius: 13px;
    font-family: 'Cairo', sans-serif;
    font-size: 14px; color: var(--navy);
    background: #f8faff;
    outline: none;
    transition: all 0.22s;
    direction: ltr; text-align: right;
  }
  .zl-input:focus {
    border-color: var(--blue);
    background: white;
    box-shadow: 0 0 0 3px rgba(0,119,182,0.1);
  }
  .zl-input.err { border-color: #ef4444; background: #fff8f8; }
  .zl-input::placeholder { color: #c0cfe0; font-size: 13px; }
  .zl-eye {
    position: absolute; left: 12px; top: 50%;
    transform: translateY(-50%);
    background: none; border: none; cursor: pointer;
    color: #94a3b8; padding: 4px; border-radius: 6px;
    transition: color 0.2s; display: flex; align-items: center;
  }
  .zl-eye:hover { color: var(--blue); }

  /* ── بانر الخطأ ── */
  .zl-err-banner {
    display: flex; align-items: center; gap: 9px;
    background: #fef2f2;
    border: 1.5px solid rgba(239,68,68,0.22);
    border-radius: 12px; padding: 11px 14px;
    margin-bottom: 18px;
    font-size: 13px; font-weight: 700; color: #dc2626;
    animation: zl-shake 0.4s ease;
  }
  @keyframes zl-shake {
    0%,100% { transform:translateX(0);  }
    20%      { transform:translateX(-7px); }
    40%      { transform:translateX(7px);  }
    60%      { transform:translateX(-4px); }
    80%      { transform:translateX(4px);  }
  }

  /* ── زر الدخول ── */
  .zl-btn {
    width: 100%; padding: 14px;
    background: linear-gradient(135deg, var(--navy) 0%, var(--blue) 52%, var(--sky) 100%);
    color: white; border: none; border-radius: 14px;
    font-family: 'Cairo', sans-serif;
    font-size: 15.5px; font-weight: 800;
    cursor: pointer; margin-top: 6px;
    display: flex; align-items: center; justify-content: center; gap: 9px;
    box-shadow: 0 8px 28px rgba(0,119,182,0.42);
    transition: all 0.25s;
    position: relative; overflow: hidden;
    letter-spacing: 0.2px;
  }
  .zl-btn::before {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, rgba(255,255,255,0.1), transparent);
    pointer-events: none;
  }
  .zl-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 14px 36px rgba(0,119,182,0.52);
  }
  .zl-btn:active:not(:disabled) { transform: translateY(0); }
  .zl-btn:disabled { opacity: 0.68; cursor: not-allowed; }

  .zl-spinner {
    width: 18px; height: 18px; border-radius: 50%;
    border: 2.5px solid rgba(255,255,255,0.25);
    border-top-color: white;
    animation: zl-spin 0.7s linear infinite;
  }
  @keyframes zl-spin { to { transform:rotate(360deg); } }

  /* ── تذييل ── */
  .zl-footer {
    text-align: center; margin-top: 22px;
    font-size: 12px; color: #94a3b8; line-height: 1.75;
  }
  .zl-footer strong { color: var(--blue); font-weight: 700; }
  .zl-secure {
    display: flex; align-items: center; justify-content: center; gap: 6px;
    margin-top: 16px; padding-top: 16px;
    border-top: 1px solid rgba(0,180,216,0.12);
    font-size: 11.5px; color: #94a3b8; font-weight: 600;
  }

  /* ── موبايل ── */
  @media (max-width: 480px) {
    .zl-card  { padding: 32px 20px 28px; border-radius: 20px; }
    .zl-badge { width: 66px; height: 66px; font-size: 22px; border-radius: 18px; }
    .zl-logo-text h1 { font-size: 18px; }
    .zl-btn   { font-size: 14.5px; padding: 13px; }
  }
`;

// ─────────────────────────────────────────────────────────────────────────────
//  COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function AdminLogin({ onLogin }) {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ── إرسال الفورم ──────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError("يرجى تعبئة جميع الحقول");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${BASE}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json", // ← required! tells Laravel to return JSON, not HTML
        },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "البريد الإلكتروني أو كلمة المرور غير صحيحة");
        return;
      }

      // ✅ حفظ في Redux + localStorage
      dispatch(setAuth({ token: data.token, user: data.user }));
      dispatch(fetchAccount()); // ← جلب بيانات اليوزر الكاملة (متضمنة recovery_email) فورًا
      onLogin?.(data);
    } catch {
      setError("تعذّر الاتصال بالخادم — تحقق من اتصالك");
    } finally {
      setLoading(false);
    }
  };

  // ── واجهة ─────────────────────────────────────────────────────────────────
  return (
    <>
      <style>{LOGIN_CSS}</style>
      <div className="zl-root">
        {/* ── خلفية ── */}
        <div className="zl-bg">
          <div className="zl-grid" />
          <div className="zl-dots" />
          <div className="zl-orb zl-orb-1" />
          <div className="zl-orb zl-orb-2" />
          <div className="zl-orb zl-orb-3" />
        </div>

        {/* ── البطاقة ── */}
        <div className="zl-card">
          {/* الشعار */}
          <div className="zl-logo">
            <Logo logoType="logo-badge-admin" />
            <div className="zl-logo-text">
              <p>شركة  العماد للمقاولات </p>
            </div>
          </div>

          <div className="zl-sep" />

          {/* الفورم */}
          <form onSubmit={handleSubmit} noValidate>
            {/* بانر الخطأ */}
            {error && (
              <div className="zl-err-banner" key={error}>
                <AlertTriangle size={16} />
                {error}
              </div>
            )}

            {/* البريد الإلكتروني */}
            <div className="zl-field">
              <label className="zl-label">البريد الإلكتروني</label>
              <div className="zl-inp-wrap">
                <span className="zl-ico-r">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  className={`zl-input${error ? " err" : ""}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="example@gmail.com"
                  autoComplete="email"
                  disabled={loading}
                  dir="ltr"
                />
              </div>
            </div>

            {/* كلمة المرور */}
            <div className="zl-field">
              <label className="zl-label">كلمة المرور</label>
              <div className="zl-inp-wrap">
                <span className="zl-ico-r">
                  <Lock size={16} />
                </span>
                <input
                  type={showPass ? "text" : "password"}
                  className={`zl-input${error ? " err" : ""}`}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="••••••••••"
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  className="zl-eye"
                  onClick={() => setShowPass((v) => !v)}
                  tabIndex={-1}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* زر الدخول */}
            <button type="submit" className="zl-btn" disabled={loading}>
              {loading ? (
                <>
                  <div className="zl-spinner" />
                  جاري التحقق...
                </>
              ) : (
                <>
                  <ShieldCheck size={17} />
                  دخول إلى لوحة التحكم
                </>
              )}
            </button>
          </form>

          {/* التذييل */}
          <div className="zl-footer">
            للمدراء المعتمدين فقط
            <br />
            <strong>ZHA Admin Panel</strong>
          </div>
          <div className="zl-secure">
            <Lock size={12} />
            اتصال مشفر وآمن
          </div>
        </div>
      </div>
    </>
  );
}