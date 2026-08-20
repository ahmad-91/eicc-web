import { useCallback, useEffect, useRef, useState } from "react";
import {
  BsWhatsapp,
  BsFacebook,
  BsInstagram,
  BsLinkedin,
  BsTwitterX,
  BsTiktok,
  BsSnapchat,
  BsTelegram,
  BsYoutube,
  BsGlobe2,
} from "react-icons/bs";
import { Trash2, X, ChevronDown } from "lucide-react";
import Card from "../forms/Card";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaRegClock,
  FaMapMarkedAlt,
} from "react-icons/fa";

const SOCIAL_PLATFORMS = {
  whatsapp: {
    label: "واتساب",
    Icon: BsWhatsapp,
    color: "#25D366",
    placeholder: "https://wa.me/9639... أو https://whatsapp.com/channel/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  facebook: {
    label: "فيسبوك",
    Icon: BsFacebook,
    color: "#1877F2",
    placeholder: "https://facebook.com/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  instagram: {
    label: "إنستغرام",
    Icon: BsInstagram,
    color: "#E4405F",
    placeholder: "https://instagram.com/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  linkedin: {
    label: "لينكدإن",
    Icon: BsLinkedin,
    color: "#0A66C2",
    placeholder: "https://linkedin.com/company/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  twitter: {
    label: "إكس (تويتر)",
    Icon: BsTwitterX,
    color: "#000000",
    placeholder: "https://x.com/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  tiktok: {
    label: "تيك توك",
    Icon: BsTiktok,
    color: "#000000",
    placeholder: "https://tiktok.com/@...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  snapchat: {
    label: "سناب شات",
    Icon: BsSnapchat,
    color: "#FFFC00",
    placeholder: "https://snapchat.com/add/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  telegram: {
    label: "تيليجرام",
    Icon: BsTelegram,
    color: "#26A5E4",
    placeholder: "https://t.me/...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
  youtube: {
    label: "يوتيوب",
    Icon: BsYoutube,
    color: "#FF0000",
    placeholder: "https://youtube.com/@...",
    type: "url",
    validate: (v) => /^https?:\/\/.+/.test(v.trim()),
    errMsg: "الرابط يجب أن يبدأ بـ https://",
  },
};

const PLATFORM_KEYS = Object.keys(SOCIAL_PLATFORMS);

// ─── SocialRow ──────────────────────────────────────────────────────────────
function SocialRow({
  platformKey,
  value,
  index,
  editing,
  draftPlatform,
  draftValue,
  availableKeys,
  isNew,
  onPlatformChange,
  onValueChange,
  onEdit,
  onCancel,
  onDelete,
  onRowClick,
  onBlur,
  error,
}) {
  const currentKey = editing
    ? (draftPlatform ?? (isNew ? "" : platformKey))
    : platformKey;
  const meta = SOCIAL_PLATFORMS[currentKey];
  const DisplayIcon = meta?.Icon || BsGlobe2;

  const optionKeys = [
    ...(!isNew && SOCIAL_PLATFORMS[platformKey] ? [platformKey] : []),
    ...availableKeys,
  ].filter((k, i, arr) => arr.indexOf(k) === i && SOCIAL_PLATFORMS[k]);

  return (
    <tr
      className={`ct-row${editing ? " ct-row--editing" : ""}${isNew ? " ct-row--draft" : ""}`}
      style={{ cursor: editing ? "default" : "pointer" }}
      onClick={() => !editing && onRowClick()}
    >
      <td className="ct-td ct-td--index">{index + 1}</td>

      <td
        className="ct-td"
        style={{ width: 190 }}
        onClick={(e) => editing && e.stopPropagation()}
      >
        {editing ? (
          <select
            className="adm-input ct-input"
            value={draftPlatform ?? (isNew ? "" : platformKey)}
            onChange={(e) => onPlatformChange(e.target.value)}
          >
            {isNew && !draftPlatform && <option value="">اختر منصة...</option>}
            {optionKeys.map((k) => (
              <option key={k} value={k}>
                {SOCIAL_PLATFORMS[k].label}
              </option>
            ))}
          </select>
        ) : (
          <span
            style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 26,
                height: 26,
                borderRadius: 6,
                background: `${meta?.color || "#888"}1a`,
              }}
            >
              <DisplayIcon size={14} style={{ color: meta?.color || "#888" }} />
            </span>
            <span className="ct-text">{meta?.label}</span>
          </span>
        )}
      </td>

      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <>
            <input
              type={meta?.type === "tel" ? "tel" : "url"}
              dir="ltr"
              value={draftValue ?? value ?? ""}
              placeholder={meta?.placeholder}
              onChange={(e) => onValueChange(e.target.value)}
              onBlur={(e) => {
                // تجاهل الـ blur إذا صار بسبب ضغط زر جوا نفس الصف (إلغاء/حذف)
                if (e.relatedTarget?.closest(".ct-row")) return;
                onBlur();
              }}
              className={`adm-input ct-input${error ? " error" : ""}`}
              disabled={!currentKey}
              autoFocus
            />
            {error && <p className="adm-field-error">⚠️ {error}</p>}
          </>
        ) : (
          <span dir="ltr" className="ct-text">
            {value || <span className="ct-empty">—</span>}
          </span>
        )}
      </td>

      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
        <div className="ct-actions">
          {editing && (
            <button
              type="button"
              className="ct-action-btn ct-action-btn--cancel"
              onClick={onCancel}
              title={isNew ? "إلغاء" : "إغلاق"}
            >
              <X size={13} />
              <span>{isNew ? "إلغاء" : "إغلاق"}</span>
            </button>
          )}
          <button
            type="button"
            className="ct-action-btn ct-action-btn--delete"
            onClick={onDelete}
            title="حذف"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── SocialLinksEditor ──────────────────────────────────────────────────────
function SocialLinksEditor({ social, onChange, errors, onValidateField }) {
  const existingKeys = PLATFORM_KEYS.filter(
    (k) => (social?.[k] ?? "").trim() !== "",
  );

  const [rowKeys, setRowKeys] = useState(
    existingKeys.length ? existingKeys : [],
  );
  const [editingKeys, setEditingKeys] = useState(() => new Set());
  const [draftPlatformMap, setDraftPlatformMap] = useState({});
  const [draftValueMap, setDraftValueMap] = useState({});
  const [newRowIds, setNewRowIds] = useState(() => new Set());

  const rowKeysRef = useRef(rowKeys);
  rowKeysRef.current = rowKeys;
  const idCounterRef = useRef(0);

  useEffect(() => {
  const stillHasValues = PLATFORM_KEYS.filter(
    (k) => (social?.[k] ?? "").trim() !== "",
  );
  setRowKeys((prev) => {
    const merged = [...prev];
    stillHasValues.forEach((k) => {
      if (!merged.includes(k)) merged.push(k);
    });
    return merged;
  });
}, [social]);
  
  const usedKeys = new Set(rowKeys);
  const availableKeys = PLATFORM_KEYS.filter((k) => !usedKeys.has(k));

  const handleEdit = (key) => {
    setDraftValueMap((m) => ({ ...m, [key]: social?.[key] ?? "" }));
    setDraftPlatformMap((m) => ({ ...m, [key]: key }));
    setEditingKeys((s) => new Set(s).add(key));
  };

  const handleCancel = (key) => {
    setEditingKeys((s) => {
      const n = new Set(s);
      n.delete(key);
      return n;
    });
    setDraftPlatformMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
    setDraftValueMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
    if (newRowIds.has(key)) {
      setNewRowIds((s) => {
        const n = new Set(s);
        n.delete(key);
        return n;
      });
      setRowKeys((r) => r.filter((k) => k !== key));
    }
  };

  const handleBlurClose = (key) => {
    // صف جديد بدون منصة مختارة: احذفه بدل ما يضل فاضي معلّق
    if (newRowIds.has(key) && !draftPlatformMap[key]) {
      handleCancel(key);
      return;
    }
    setEditingKeys((s) => {
      const n = new Set(s);
      n.delete(key);
      return n;
    });
    setDraftPlatformMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
    setDraftValueMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
  };

  const commitValue = (key, val) => {
    const meta = SOCIAL_PLATFORMS[key];
    if (!meta) return;
    onValidateField(key, val, meta);
    onChange(key, val);
  };

  const handlePlatformChange = (oldKey, newKey) => {
    if (!newKey) {
      setDraftPlatformMap((m) => ({ ...m, [oldKey]: newKey }));
      return;
    }

    setRowKeys((r) => r.map((k) => (k === oldKey ? newKey : k)));
    setDraftPlatformMap((m) => {
      const n = { ...m };
      delete n[oldKey];
      return n;
    });
    setDraftValueMap((m) => {
      const n = { ...m };
      n[newKey] = m[oldKey] ?? "";
      delete n[oldKey];
      return n;
    });
    setEditingKeys((s) => {
      const n = new Set(s);
      n.delete(oldKey);
      n.add(newKey);
      return n;
    });

    setNewRowIds((s) => {
      if (!s.has(oldKey)) return s;
      const n = new Set(s);
      n.delete(oldKey);
      return n;
    });

    const val = draftValueMap[oldKey] ?? "";
    onChange(oldKey, "");
    if (val) commitValue(newKey, val);
  };

  const handleValueChange = (key, val) => {
    setDraftValueMap((m) => ({ ...m, [key]: val }));
    commitValue(key, val);
  };

  const handleDelete = (key) => {
    onChange(key, "");
    setRowKeys((r) => r.filter((k) => k !== key));
    setEditingKeys((s) => {
      const n = new Set(s);
      n.delete(key);
      return n;
    });
    setDraftPlatformMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
    setDraftValueMap((m) => {
      const n = { ...m };
      delete n[key];
      return n;
    });
    setNewRowIds((s) => {
      const n = new Set(s);
      n.delete(key);
      return n;
    });
  };

  const addRow = () => {
    if (availableKeys.length === 0) return;
    idCounterRef.current += 1;
    const placeholderId = `__new-${idCounterRef.current}`;
    setRowKeys((r) => [...r, placeholderId]);
    setNewRowIds((s) => new Set(s).add(placeholderId));
    setEditingKeys((s) => new Set(s).add(placeholderId));
    setDraftPlatformMap((m) => ({ ...m, [placeholderId]: "" }));
    setDraftValueMap((m) => ({ ...m, [placeholderId]: "" }));
  };

  return (
    <div className="ct-wrapper">
      <div className="ct-table-container">
        <div className="ct-items-header border-bottom">
          <div className="ct-items-header-left">
            <span className="ct-items-header-icon">
              <BsGlobe2 style={{ color: "white" }} />
            </span>
            <div className="ct-items-header-text">
              <span className="ct-items-header-group">التواصل الاجتماعي</span>
            </div>
            <span className="ct-items-header-count">{rowKeys.length}</span>
          </div>
          <button
            type="button"
            className="ct-items-header-add"
            onClick={addRow}
            disabled={availableKeys.length === 0}
            title={
              availableKeys.length === 0 ? "كل المنصات مضافة" : "إضافة منصة"
            }
          >
            + إضافة منصة
          </button>
        </div>

        {rowKeys.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">
              <BsGlobe2 size={28} style={{ color: "#2a9d8f" }} />
            </span>
            <p className="ct-empty-state__text">لا توجد روابط تواصل بعد</p>
            <p className="ct-empty-state__hint">اضغط «إضافة منصة» فوق</p>
          </div>
        ) : (
          <table className="ct-table">
            <thead>
              <tr className="ct-thead-row">
                <th className="ct-th ct-th--index">#</th>
                <th className="ct-th">المنصة</th>
                <th className="ct-th">الرابط</th>
                <th className="ct-th ct-th--actions">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {rowKeys.map((key, i) => {
                const isNew = newRowIds.has(key);
                const editing = editingKeys.has(key) || isNew;
                const platformNow = draftPlatformMap[key] ?? (isNew ? "" : key);
                const displayValue = isNew ? "" : social?.[key];
                return (
                  <SocialRow
                    key={key}
                    platformKey={key}
                    value={displayValue}
                    index={i}
                    editing={editing}
                    isNew={isNew}
                    draftPlatform={draftPlatformMap[key]}
                    draftValue={draftValueMap[key]}
                    availableKeys={availableKeys}
                    error={errors?.[platformNow]}
                    onPlatformChange={(newKey) =>
                      handlePlatformChange(key, newKey)
                    }
                    onValueChange={(val) => handleValueChange(key, val)}
                    onEdit={() => handleEdit(key)}
                    onCancel={() => handleCancel(key)}
                    onDelete={() => handleDelete(key)}
                    onRowClick={() => handleEdit(key)}
                    onBlur={() => handleBlurClose(key)}
                  />
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ─── ContactEditor ──────────────────────────────────────────────────────────
export default function ContactEditor({
  data,
  onChange,
  onValidateRef,
  updateContactThunk,
  dispatch,
  onToast,
  onStateChange,
  onSaveRef,
}) {
  const [activeLang, setActiveLang] = useState("ar");
  const [errors, setErrors] = useState({});

  const translations = data?.translations || {};
  const t = translations[activeLang] || {};
  const dir = activeLang === "ar" ? "rtl" : "ltr";

  const set = (k, v) => onChange({ ...data, [k]: v });

  const setTranslation = (lang, k, v) =>
    onChange({
      ...data,
      translations: {
        ...translations,
        [lang]: { ...(translations[lang] || {}), [k]: v },
      },
    });

  const validate = useCallback(
    (patch = {}) => {
      const d = { ...data, ...patch };
      const errs = {};
      const phoneRe = /^[\d\s\+\-\(\)]{7,20}$/;
      if (d.phone1?.trim() && !phoneRe.test(d.phone1.trim()))
        errs.phone1 = "رقم الهاتف غير صحيح (أرقام فقط)";
      if (d.phone2?.trim() && !phoneRe.test(d.phone2.trim()))
        errs.phone2 = "رقم الهاتف غير صحيح (أرقام فقط)";
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (d.email1?.trim() && !emailRe.test(d.email1.trim()))
        errs.email1 = "صيغة البريد غير صحيحة";
      if (d.email2?.trim() && !emailRe.test(d.email2.trim()))
        errs.email2 = "صيغة البريد غير صحيحة";

      Object.keys(SOCIAL_PLATFORMS).forEach((key) => {
        const meta = SOCIAL_PLATFORMS[key];
        const val = d.social?.[key];
        if (val?.trim() && !meta.validate(val)) errs[key] = meta.errMsg;
      });

      setErrors(errs);
      return Object.keys(errs).length === 0;
    },
    [data],
  );

  useEffect(() => {
    if (onValidateRef) onValidateRef(validate);
  }, [validate, onValidateRef]);

  const handleSave = useCallback(async () => {
    const ok = validate();
    if (!ok) {
      onToast?.("⚠️ صحح الأخطاء قبل الحفظ", "warn");
      return;
    }

    onStateChange?.((prev) => ({
      ...prev,
      hasChanges: true,
      saving: true,
      saved: false,
      error: false,
    }));

    try {
      const payload = {
        email1: data.email1,
        email2: data.email2,
        phone1: data.phone1,
        phone2: data.phone2,
        map_embed: data.map_embed,
        social: data.social,
        translations: data.translations,
      };

      await dispatch(updateContactThunk(payload)).unwrap();

      onStateChange?.((prev) => ({
        ...prev,
        hasChanges: false,
        saving: false,
        saved: true,
        error: false,
      }));
      onToast?.("تم حفظ بيانات التواصل بنجاح ✅");

      setTimeout(() => {
        onStateChange?.((prev) => ({ ...prev, saved: false }));
      }, 3000);
    } catch (e) {
      onStateChange?.((prev) => ({
        ...prev,
        hasChanges: true,
        saving: false,
        saved: false,
        error: true,
      }));
      onToast?.(`فشل الحفظ: ${e.message}`, "error");
    }
  }, [data, dispatch, updateContactThunk, onToast, onStateChange, validate]);

  useEffect(() => {
    onSaveRef?.(handleSave);
  }, [handleSave, onSaveRef]);

  const setAndValidate = (k, v) => {
    set(k, v);
    validate({ [k]: v });
  };
  const extractMapSrc = (raw) => {
    const m = raw.match(/src="([^"]+)"/);
    return m ? m[1] : raw.trim();
  };

  const setSocialField = (key, val) => {
    onChange({ ...data, social: { ...(data?.social || {}), [key]: val } });
  };

  const onValidateField = (key, val, meta) => {
    setErrors((prev) => {
      const n = { ...prev };
      if (val?.trim() && !meta.validate(val)) n[key] = meta.errMsg;
      else delete n[key];
      return n;
    });
  };

  const LangTabs = () => (
    <div
      className="adm-lang-tabs"
      style={{ margin: 0, background: "transparent", padding: 0 }}
    >
      <button
        type="button"
        className={`adm-lang-tab ${activeLang === "ar" ? "active" : ""}`}
        onClick={() => setActiveLang("ar")}
      >
        العربية
      </button>
      <button
        type="button"
        className={`adm-lang-tab ${activeLang === "en" ? "active" : ""}`}
        onClick={() => setActiveLang("en")}
      >
        English
      </button>
    </div>
  );

  return (
    <>
      <Card
        title="أرقام الهاتف"
        icon={<FaPhoneAlt style={{ color: "#0077b6" }} />}
      >
        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">الهاتف الأول</label>
            <input
              type="tel"
              dir="ltr"
              value={data?.phone1 ?? ""}
              onChange={(e) => setAndValidate("phone1", e.target.value)}
              placeholder="+963 11 123 4567"
              className={`adm-input${errors.phone1 ? " error" : ""}`}
            />
            {errors.phone1 && (
              <p className="adm-field-error">⚠️ {errors.phone1}</p>
            )}
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">الهاتف الثاني</label>
            <input
              type="tel"
              dir="ltr"
              value={data?.phone2 ?? ""}
              onChange={(e) => setAndValidate("phone2", e.target.value)}
              placeholder="+963 11 123 4567"
              className={`adm-input${errors.phone2 ? " error" : ""}`}
            />
            {errors.phone2 && (
              <p className="adm-field-error">⚠️ {errors.phone2}</p>
            )}
          </div>
        </div>
      </Card>

      <Card
        title="البريد الإلكتروني"
        icon={<FaEnvelope style={{ color: "#e63946" }} />}
      >
        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">الإيميل الأول</label>
            <input
              type="email"
              dir="ltr"
              value={data?.email1 ?? ""}
              onChange={(e) => setAndValidate("email1", e.target.value)}
              placeholder="info@example.com"
              className={`adm-input${errors.email1 ? " error" : ""}`}
            />
            {errors.email1 && (
              <p className="adm-field-error">⚠️ {errors.email1}</p>
            )}
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">الإيميل الثاني</label>
            <input
              type="email"
              dir="ltr"
              value={data?.email2 ?? ""}
              onChange={(e) => setAndValidate("email2", e.target.value)}
              placeholder="support@example.com"
              className={`adm-input${errors.email2 ? " error" : ""}`}
            />
            {errors.email2 && (
              <p className="adm-field-error">⚠️ {errors.email2}</p>
            )}
          </div>
        </div>
      </Card>

      <Card
        title="العناوين وأوقات الدوام"
        icon={<FaMapMarkerAlt style={{ color: "#2a9d8f" }} />}
        tabs={<LangTabs />}
      >
        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">
              {activeLang === "ar" ? "العنوان الأول" : "Address 1"}
            </label>
            <input
              dir={dir}
              value={t.address1 ?? ""}
              onChange={(e) =>
                setTranslation(activeLang, "address1", e.target.value)
              }
              placeholder={
                activeLang === "ar"
                  ? "  جدة"
                  : "Damascus — Al-Zablatani"
              }
              className="adm-input"
            />
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">
              {activeLang === "ar" ? "العنوان الثاني" : "Address 2"}
            </label>
            <input
              dir={dir}
              value={t.address2 ?? ""}
              onChange={(e) =>
                setTranslation(activeLang, "address2", e.target.value)
              }
              placeholder={
                activeLang === "ar"
                  ? " الرياض "
                  : "Aleppo — Industrial Zone"
              }
              className="adm-input"
            />
          </div>
        </div>
        <div className="adm-grid-2">
          <div className="adm-input-wrap">
            <label className="adm-label">
               {activeLang === "ar" ? "تفاصيل الدوام" : "Working Hours"}
            </label>
            <input
              dir={dir}
              value={t.working_hours1 ?? ""}
              onChange={(e) =>
                setTranslation(activeLang, "working_hours1", e.target.value)
              }
              placeholder={
                activeLang === "ar"
                  ? "الأحد – الخميس: 8 ص – 5 م"
                  : "Sun – Thu: 8 AM – 5 PM"
              }
              className="adm-input"
            />
          </div>
          <div className="adm-input-wrap">
            <label className="adm-label">
              {activeLang === "ar" ? " ملاحظات إضافية عن الدوام " : "Additional Notes"}
            </label>
            <input
              dir={dir}
              value={t.working_hours2 ?? ""}
              onChange={(e) =>
                setTranslation(activeLang, "working_hours2", e.target.value)
              }
              placeholder={
                activeLang === "ar" ? "الجمعة: مغلق" : "Friday: Closed"
              }
              className="adm-input"
            />
          </div>
        </div>
      </Card>

      <SocialLinksEditor
        social={data?.social || {}}
        onChange={setSocialField}
        errors={errors}
        onValidateField={onValidateField}
      />

      <Card
        title="الخريطة"
        icon={<FaMapMarkedAlt style={{ color: "#f4a261" }} />}
      >
        <div className="adm-input-wrap">
          <label className="adm-label">كود أو رابط خريطة Google Maps</label>
          <textarea
            className="adm-input"
            rows={3}
            style={{ resize: "vertical" }}
            dir="ltr"
            value={data?.map_embed ?? ""}
            onChange={(e) => set("map_embed", extractMapSrc(e.target.value))}
            placeholder={'ألصق كود iframe أو الرابط المباشر src="..."'}
          />
          {data?.map_embed && (
            <div className="adm-map-src-preview">
              <strong>📌 الرابط المحفوظ:</strong> {data.map_embed}
            </div>
          )}
        </div>
        <div className="adm-map-container">
          {data?.map_embed ? (
            <iframe
              src={data.map_embed}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="الموقع"
            />
          ) : (
            <div className="adm-map-empty">
              <FaMapMarkedAlt size={32} style={{ color: "#f4a261" }} />
              <span
                style={{ fontSize: 13, fontWeight: 700, color: "var(--text2)" }}
              >
                لم يتم إضافة خريطة بعد
              </span>
            </div>
          )}
        </div>
      </Card>
    </>
  );
}
