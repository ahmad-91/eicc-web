import { useCallback, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import Card from "../forms/Card";
import {
  clearAuth,
  selectAuthUser,
  updateAccount as updateAccountThunk,
} from "store/authSlice";
import { FaUserCircle, FaLock } from "react-icons/fa";

export default function AccountSettingsEditor({
  data,
  onChange,
  onToast,
  onStateChange,
  onSaveRef,
}) {
  const dispatch = useDispatch();
  const user = useSelector(selectAuthUser);

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => {
    onChange({ ...data, [k]: v });
    setErrors((prev) => ({ ...prev, [k]: null, general: null }));
  };

  const validate = useCallback(() => {
    const errs = {};
    if (!data.current_password)
      errs.current_password = "كلمة المرور الحالية مطلوبة";
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      data.recovery_email?.trim() &&
      !emailRe.test(data.recovery_email.trim())
    )
      errs.recovery_email = "صيغة البريد غير صحيحة";
    if (data.new_password && data.new_password.length < 8)
      errs.new_password = "كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل";
    if (data.new_password && data.new_password === data.current_password)
      errs.new_password = "كلمة المرور الجديدة يجب أن تختلف عن الحالية";
    if (
      data.new_password &&
      data.new_password !== data.new_password_confirmation
    )
      errs.new_password_confirmation = "تأكيد كلمة المرور غير مطابق";
    if (!data.recovery_email?.trim() && !data.new_password)
      errs.general = "أدخل بريد استرجاع جديداً أو كلمة مرور جديدة على الأقل";
    setErrors(errs);
    return errs;
  }, [data]);

  const handleSave = useCallback(async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      onToast?.(`⚠️ ${Object.values(errs)[0]}`, "warn");
      return;
    }

    onStateChange?.((prev) => ({ ...prev, saving: true, error: false }));

    try {
      let willLogout = false;
      const payload = { current_password: data.current_password };
      if (data.recovery_email?.trim())
        payload.recovery_email = data.recovery_email.trim();
      if (data.new_password) {
        payload.new_password = data.new_password;
        payload.new_password_confirmation = data.new_password_confirmation;
        willLogout = true;
      }

      await dispatch(updateAccountThunk(payload)).unwrap();

      onStateChange?.((prev) => ({
        ...prev,
        hasChanges: false,
        saving: false,
        saved: true,
        error: false,
      }));
      onToast?.("تم حفظ إعدادات الحساب بنجاح ✅");

      onChange({
        current_password: "",
        recovery_email: "",
        new_password: "",
        new_password_confirmation: "",
      });
      setErrors({});

      if (willLogout) {
        onToast?.("تم تغيير كلمة المرور — سيتم تسجيل خروجك الآن", "success");
        setTimeout(() => dispatch(clearAuth()), 2000);
      }

      setTimeout(
        () => onStateChange?.((prev) => ({ ...prev, saved: false })),
        3000,
      );
    } catch (e) {
      onStateChange?.((prev) => ({
        ...prev,
        hasChanges: true,
        saving: false,
        saved: false,
        error: true,
      }));
      const message = typeof e === "string" ? e : e?.message || "خطأ غير متوقع";
      onToast?.(`فشل الحفظ: ${message}`, "error");
    }
  }, [data, dispatch, validate, onToast, onStateChange, onChange]);

  useEffect(() => {
    onSaveRef?.(handleSave);
  }, [handleSave, onSaveRef]);

  return (
    <>
      <Card title="بيانات الحساب الحالية" icon={<FaUserCircle style={{ color: "#2b2585" }} />}>
        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">البريد الإلكتروني (بريد الدخول)</label>
            <input
              value={user?.email ?? ""}
              disabled
              dir="ltr"
              className="adm-input"
              style={{ opacity: 0.65 }}
            />
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">بريد الاسترجاع الحالي</label>
            <input
              value={user?.recovery_email ?? "غير محدد"}
              disabled
              dir="ltr"
              className="adm-input"
              style={{ opacity: 0.65 }}
            />
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">الاسم</label>
            <input
              value={user?.name ?? ""}
              disabled
              className="adm-input"
              style={{ opacity: 0.65 }}
            />
          </div>
        </div>
      </Card>

      <Card title="تغيير بيانات الحساب" icon={<FaLock style={{ color: "#4e50ce" }} />}>
        {errors.general && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#fef2f2",
              border: "1.5px solid rgba(239,68,68,0.22)",
              borderRadius: 12,
              padding: "10px 14px",
              marginBottom: 16,
              fontSize: 13,
              fontWeight: 700,
              color: "#dc2626",
            }}
          >
            ⚠️ {errors.general}
          </div>
        )}

        {data.new_password && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#eff6ff",
              border: "1.5px solid rgba(0,119,182,0.25)",
              borderRadius: 12,
              padding: "10px 14px",
              marginBottom: 16,
              fontSize: 13,
              fontWeight: 700,
              color: "var(--blue)",
            }}
          >
            <ShieldCheck size={16} />
            عند حفظ كلمة مرور جديدة سيتم تسجيل خروجك تلقائياً لتسجيل الدخول
            بالبيانات الجديدة
          </div>
        )}

        <div className="adm-input-wrap" style={{ marginBottom: 18 }}>
          <label className="adm-label">
            كلمة المرور الحالية <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <div style={{ position: "relative" }}>
            <Lock
              size={16}
              style={{
                position: "absolute",
                right: 13,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#94a3b8",
                pointerEvents: "none",
              }}
            />
            <input
              type={showCurrent ? "text" : "password"}
              value={data.current_password ?? ""}
              onChange={(e) => set("current_password", e.target.value)}
              placeholder="أدخل كلمة المرور الحالية للتأكيد"
              autoComplete="new-password"
              className={`adm-input${errors.current_password ? " error" : ""}`}
              style={{ paddingRight: 40, paddingLeft: 40 }}
            />

            <button
              type="button"
              onClick={() => setShowCurrent((v) => !v)}
              tabIndex={-1}
              style={{
                position: "absolute",
                left: 12,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#94a3b8",
                padding: 4,
                display: "flex",
              }}
            >
              {showCurrent ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {errors.current_password && (
            <p className="adm-field-error">⚠️ {errors.current_password}</p>
          )}
        </div>

        <div className="adm-input-wrap" style={{ marginBottom: 18 }}>
          <label className="adm-label">
            بريد الاسترجاع (اختياري)
            <span
              style={{
                marginRight: 8,
                fontSize: 11,
                fontWeight: 500,
                color: "#64748b",
                background: "#f1f5f9",
                borderRadius: 6,
                padding: "2px 7px",
              }}
            >
              يُستخدم لاسترعادة كلمة السر فقط
            </span>
          </label>
          <div style={{ position: "relative" }}>
            <Mail
              size={16}
              style={{
                position: "absolute",
                right: 13,
                top: "50%",
                transform: "translateY(-50%)",
                color: "#94a3b8",
                pointerEvents: "none",
              }}
            />
            <input
              type="email"
              dir="ltr"
              value={data.recovery_email ?? ""}
              onChange={(e) => set("recovery_email", e.target.value)}
              placeholder="recovery@gmail.com"
              autoComplete="email"
              className={`adm-input${errors.recovery_email ? " error" : ""}`}
              style={{ paddingRight: 40 }}
            />
          </div>
          {errors.recovery_email && (
            <p className="adm-field-error">⚠️ {errors.recovery_email}</p>
          )}
        </div>

        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">كلمة مرور جديدة (اختياري)</label>
            <div style={{ position: "relative" }}>
              <Lock
                size={16}
                style={{
                  position: "absolute",
                  right: 13,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#94a3b8",
                  pointerEvents: "none",
                }}
              />
              <input
                type={showNew ? "text" : "password"}
                value={data.new_password ?? ""}
                onChange={(e) => set("new_password", e.target.value)}
                placeholder="8 أحرف على الأقل"
                autoComplete="new-password"
                className={`adm-input${errors.new_password ? " error" : ""}`}
                style={{ paddingRight: 40, paddingLeft: 40 }}
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                tabIndex={-1}
                style={{
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "#94a3b8",
                  padding: 4,
                  display: "flex",
                }}
              >
                {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {errors.new_password && (
              <p className="adm-field-error">⚠️ {errors.new_password}</p>
            )}
          </div>

          <div className="adm-input-wrap">
            <label className="adm-label">تأكيد كلمة المرور الجديدة</label>
            <input
              type={showNew ? "text" : "password"}
              value={data.new_password_confirmation ?? ""}
              onChange={(e) => set("new_password_confirmation", e.target.value)}
              placeholder="أعد كتابة كلمة المرور"
              autoComplete="new-password"
              className={`adm-input${errors.new_password_confirmation ? " error" : ""}`}
            />
            {errors.new_password_confirmation && (
              <p className="adm-field-error">
                ⚠️ {errors.new_password_confirmation}
              </p>
            )}
          </div>
        </div>
      </Card>
    </>
  );
}
