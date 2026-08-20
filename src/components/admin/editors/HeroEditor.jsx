import { useState, useEffect, useCallback, useRef } from "react";
import { LIMITS } from "../constants";
import Card from "../forms/Card";
import TextArea from "../forms/TextArea";
import ImagePicker from "../pickers/ImagePicker";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { deleteFile } from "../../../api/siteApi";
import { FaImage, FaAlignLeft } from "react-icons/fa";

export default function HeroEditor({
  data,
  onChange,
  onRemove,
  updateHeroThunk,
  dispatch,
  onToast,
  onStateChange,
  onSaveRef,
}) {
  const safeData = data || {};
  const [activeLang, setActiveLang] = useState("ar");
  const heroPendingDeletes = useRef([]);

  const translations = safeData.translations || {};
  const ar = translations.ar || { title: "", description: "" };
  const en = translations.en || { title: "", description: "" };
  const current = activeLang === "ar" ? ar : en;
  const dir = activeLang === "ar" ? "rtl" : "ltr";

  const set = (k, v) => onChange({ ...safeData, [k]: v });

  const setTranslation = (lang, k, v) => {
    onChange({
      ...safeData,
      translations: {
        ...translations,
        [lang]: { ...(translations[lang] || {}), [k]: v },
      },
    });
  };

  const handleRemove = useCallback((url) => {
    if (isServerUrl(url)) heroPendingDeletes.current.push(url);
    onRemove?.(url);
  }, [onRemove]);

  const handleSave = useCallback(async () => {
    if ((safeData.description || "").length > LIMITS.heroDescription.max) {
      onToast?.(`⚠️ وصف الواجهة تجاوز الحد الأقصى (${LIMITS.heroDescription.max} حرف)`, "warn");
      return;
    }

    onStateChange?.((prev) => ({ ...prev, hasChanges: true, saving: true, saved: false, error: false }));

    try {
      const [image, video] = await Promise.all([
        uploadLocalUrl(safeData.image),
        uploadLocalUrl(safeData.video),
      ]);
      const payload = { ...safeData, image, video, video_autoplay: safeData.videoAutoplay };

      await dispatch(updateHeroThunk(payload)).unwrap();

      const finalUrls = new Set([image, video].filter(Boolean));
      const toDelete = heroPendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length) await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
      heroPendingDeletes.current = [];

      onStateChange?.((prev) => ({ ...prev, hasChanges: false, saving: false, saved: true, error: false }));
      onToast?.("تم حفظ الواجهة الرئيسية بنجاح ✅");

      setTimeout(() => {
        onStateChange?.((prev) => ({ ...prev, saved: false }));
      }, 3000);
    } catch (e) {
      onStateChange?.((prev) => ({ ...prev, hasChanges: true, saving: false, saved: false, error: true }));
      onToast?.(`فشل الحفظ: ${e.message}`, "error");
    }
  }, [safeData, dispatch, updateHeroThunk, onToast, onStateChange]);

  useEffect(() => {
    onSaveRef?.(handleSave);
  }, [handleSave, onSaveRef]);

  const langTabs = (
    <div className="adm-lang-tabs" style={{ margin: 0, background: "transparent", padding: 0 }}>
      <button type="button" className={`adm-lang-tab ${activeLang === "ar" ? "active" : ""}`} onClick={() => setActiveLang("ar")}>العربية</button>
      <button type="button" className={`adm-lang-tab ${activeLang === "en" ? "active" : ""}`} onClick={() => setActiveLang("en")}>English</button>
    </div>
  );

  return (
    <>
      <Card title="خلفية الواجهة الرئيسية" icon={<FaImage style={{ color: "#fb8500" }} />}>
        <ImagePicker
          label="صورة الخلفية"
          value={safeData.image}
          onChange={(v) => set("image", v)}
          onRemove={handleRemove}
          height={180}
        />
      </Card>

      <Card title="العنوان والوصف" icon={<FaAlignLeft style={{ color: "#00b4d8" }} />} tabs={langTabs}>
        <div className="adm-field">
          <label className="adm-label">{activeLang === "ar" ? "العنوان" : "Title"}</label>
          <input
            value={current.title || ""}
            onChange={(e) => setTranslation(activeLang, "title", e.target.value)}
            className="adm-input"
            dir={dir}
          />
        </div>
        <TextArea
          label={activeLang === "ar" ? "وصف الشركة" : "Company description"}
          value={current.description || ""}
          onChange={(v) => setTranslation(activeLang, "description", v)}
          rows={2}
          maxLen={LIMITS.heroDescription.max}
          minLen={LIMITS.heroDescription.min}
          hardLimit
          dir={dir}
        />
      </Card>
    </>
  );
}