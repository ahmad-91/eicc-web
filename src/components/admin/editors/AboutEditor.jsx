import { useState, useEffect, useRef, useCallback } from "react";
import { Trash2 } from "lucide-react";
import * as HiIcons from "react-icons/hi2";
import { LIMITS } from "../constants";
import Card from "../forms/Card";
import Field from "../forms/Field";
import TextArea from "../forms/TextArea";
import ImagePicker from "../pickers/ImagePicker";
import { IconPicker } from "../pickers/IconPicker";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { deleteFile } from "../../../api/siteApi";
import {
  FaImage,
  FaInfoCircle,
  FaChartBar,
  FaFileAlt,
  FaEye,
  FaBullhorn,
  FaStar,
  FaClipboardList,
} from "react-icons/fa";

export default function AboutEditor({
  data,
  onChange,
  onRemove,
  updateAboutThunk,
  dispatch,
  onToast,
  onStateChange,
  onSaveRef,
}) {
  const [activeLang, setActiveLang] = useState("ar");
  const dir = activeLang === "ar" ? "rtl" : "ltr";
  const label = (arLabel, enLabel) => (activeLang === "ar" ? arLabel : enLabel);

  const translations = data.translations || {};
  const ar = translations.ar || {};
  const en = translations.en || {};
  const current = activeLang === "ar" ? ar : en;

  const arVision = ar.vision || {};
  const enVision = en.vision || {};
  const currentVision = activeLang === "ar" ? arVision : enVision;

  const arMission = ar.mission || {};
  const enMission = en.mission || {};
  const currentMission = activeLang === "ar" ? arMission : enMission;

  const arValues = ar.values || {};
  const enValues = en.values || {};
  const currentValues = activeLang === "ar" ? arValues : enValues;

  const arValueItems = Array.isArray(arValues.items) ? arValues.items : [];
  const enValueItems = Array.isArray(enValues.items) ? enValues.items : [];

  const aboutPendingDeletes = useRef([]);

  const set = (k, v) => onChange({ ...data, [k]: v });

  const setTranslation = (lang, k, v) => {
    onChange({
      ...data,
      translations: {
        ...translations,
        [lang]: { ...(translations[lang] || {}), [k]: v },
      },
    });
  };

  const setNestedTranslation = (lang, key, field, v) => {
    const langData = translations[lang] || {};
    onChange({
      ...data,
      translations: {
        ...translations,
        [lang]: {
          ...langData,
          [key]: { ...(langData[key] || {}), [field]: v },
        },
      },
    });
  };

  const setValueItem = (lang, i, field, v) => {
    const langData = translations[lang] || {};
    const valuesData = langData.values || {};
    const items = Array.isArray(valuesData.items) ? [...valuesData.items] : [];
    items[i] = { ...items[i], [field]: v };
    onChange({
      ...data,
      translations: {
        ...translations,
        [lang]: { ...langData, values: { ...valuesData, items } },
      },
    });
  };

  const valueIcons = Array.isArray(data.value_icons) ? data.value_icons : [];
  const setValueIcon = (i, iconName) => {
    const icons = [...valueIcons];
    icons[i] = { ...icons[i], icon: iconName };
    set("value_icons", icons);
  };

  const addValueItem = () => {
    onChange({
      ...data,
      value_icons: [...valueIcons, { key: `value_${Date.now()}`, icon: "HiOutlineSparkles" }],
      translations: {
        ...translations,
        ar: { ...ar, values: { ...arValues, items: [...arValueItems, { description: "" }] } },
        en: { ...en, values: { ...enValues, items: [...enValueItems, { description: "" }] } },
      },
    });
  };

  const removeValueItem = (i) => {
    onChange({
      ...data,
      value_icons: valueIcons.filter((_, idx) => idx !== i),
      translations: {
        ...translations,
        ar: { ...ar, values: { ...arValues, items: arValueItems.filter((_, idx) => idx !== i) } },
        en: { ...en, values: { ...enValues, items: enValueItems.filter((_, idx) => idx !== i) } },
      },
    });
  };

  const handleRemove = useCallback(
    (url) => {
      if (isServerUrl(url)) aboutPendingDeletes.current.push(url);
      onRemove?.(url);
    },
    [onRemove]
  );

  const handleSave = useCallback(async () => {
    const featureTitles = (data.features || []).map((f) => f.title?.trim()).filter(Boolean);
    if (new Set(featureTitles).size !== featureTitles.length) {
      onToast?.("⚠️ يوجد ميزتان بنفس العنوان", "warn");
      onStateChange?.((prev) => ({ ...prev, saving: false }));
      return;
    }
    if ((data.description || "").length > LIMITS.aboutDescription.max) {
      onToast?.(`⚠️ وصف الشركة تجاوز الحد الأقصى (${LIMITS.aboutDescription.max} حرف)`, "warn");
      onStateChange?.((prev) => ({ ...prev, saving: false }));
      return;
    }
    for (let i = 0; i < (data.features || []).length; i++) {
      if ((data.features[i].description || "").length > LIMITS.aboutFeatureDescription.max) {
        onToast?.(`⚠️ وصف الميزة #${i + 1} تجاوز الحد الأقصى (${LIMITS.aboutFeatureDescription.max} حرف)`, "warn");
        onStateChange?.((prev) => ({ ...prev, saving: false }));
        return;
      }
    }
    for (const [key, lbl] of Object.entries({ vision: "الرؤية", mission: "الرسالة", message: "القيم" })) {
      if ((data[key]?.description || "").length > 200) {
        onToast?.(`⚠️ وصف ${lbl} تجاوز الحد الأقصى (200 حرف)`, "warn");
        onStateChange?.((prev) => ({ ...prev, saving: false }));
        return;
      }
    }

    onStateChange?.((prev) => ({ ...prev, hasChanges: true, saving: true, saved: false, error: false }));

    try {
      const [img1, visionImg, missionImg, valuesImg] = await Promise.all([
        uploadLocalUrl(data.images?.[0]),
        uploadLocalUrl(data.vision_image),
        uploadLocalUrl(data.mission_image),
        uploadLocalUrl(data.values_image),
      ]);
      const images = [...(data.images || [null, null, null, null])];
      images[0] = img1;

      const payload = {
        ...data,
        image1: img1,
        images,
        vision_image: visionImg,
        mission_image: missionImg,
        values_image: valuesImg,
        commercial_register: data.commercialRegister,
        tax_number: data.taxNumber,
        riyadh_membership: data.riyadhMembership,
        iso_certificate: data.isoCertificate,
        show_sectors: Boolean(data.showSectors),
        stat_years: data.stats?.years,
        stat_services: data.stats?.services,
        stat_projects: data.stats?.projects,
        stat_iso: data.stats?.iso,
      };

      await dispatch(updateAboutThunk(payload)).unwrap();

      const finalUrls = new Set(
        [payload.image1, payload.vision_image, payload.mission_image, payload.values_image].filter(Boolean)
      );
      const toDelete = aboutPendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length) await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
      aboutPendingDeletes.current = [];

      onStateChange?.((prev) => ({ ...prev, hasChanges: false, saving: false, saved: true, error: false }));
      onToast?.("تم حفظ معلومات الشركة بنجاح ✅");

      setTimeout(() => {
        onStateChange?.((prev) => ({ ...prev, saved: false }));
      }, 3000);
    } catch (e) {
      onStateChange?.((prev) => ({ ...prev, hasChanges: true, saving: false, saved: false, error: true }));
      onToast?.(`فشل الحفظ: ${e.message}`, "error");
    }
  }, [data, dispatch, updateAboutThunk, onToast, onStateChange]);

  useEffect(() => {
    onSaveRef?.(handleSave);
  }, [handleSave, onSaveRef]);

  const langTabs = (
    <div className="adm-lang-tabs" style={{ margin: 0, background: "transparent", padding: 0 }}>
      <button type="button" className={`adm-lang-tab ${activeLang === "ar" ? "active" : ""}`} onClick={() => setActiveLang("ar")}>
        عربي
      </button>
      <button type="button" className={`adm-lang-tab ${activeLang === "en" ? "active" : ""}`} onClick={() => setActiveLang("en")}>
        EN
      </button>
    </div>
  );

  return (
    <>
      <Card title="مجالات العمل" icon={<FaEye style={{ color: "#2b2585" }} />}>
        <label className="adm-label" style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", margin: 0 }}>
          <input
            type="checkbox"
            checked={Boolean(data.showSectors)}
            onChange={(e) => set("showSectors", e.target.checked)}
          />
          إظهار القسم في الصفحة الرئيسية وصفحة الخدمات
        </label>
      </Card>

      <Card title="صورة القسم" icon={<FaImage style={{ color: "#fb8500" }} />}>
        <ImagePicker
          label="الصورة الرئيسية"
          value={data.images?.[0]}
          onChange={(v) => {
            const imgs = [...(data.images || [null, null, null, null])];
            imgs[0] = v;
            set("images", imgs);
          }}
          height={180}
          onRemove={handleRemove}
        />
      </Card>

      <Card title="معلومات الشركة" icon={<FaInfoCircle style={{ color: "#4e50ce" }} />} tabs={langTabs}>
        <Field
          label={label("العنوان", "Title")}
          value={current.title || ""}
          dir={dir}
          onChange={(v) => setTranslation(activeLang, "title", v)}
        />
        <TextArea
          label={label("وصف الشركة", "Company description")}
          value={current.description || ""}
          dir={dir}
          onChange={(v) => setTranslation(activeLang, "description", v)}
          rows={4}
          maxLen={LIMITS.aboutDescription.max}
          minLen={LIMITS.aboutDescription.min}
          hardLimit
        />
      </Card>

      <Card title="الإحصائيات" icon={<FaChartBar style={{ color: "#06d6a0" }} />}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          <Field
            label="سنوات الخبرة"
            value={data.stats?.years ?? 0}
            type="number"
            onChange={(v) => set("stats", { ...data.stats, years: Number(v) })}
          />
          <Field
            label="عدد الخدمات"
            value={data.stats?.services ?? 0}
            type="number"
            onChange={(v) => set("stats", { ...data.stats, services: Number(v) })}
          />
          <Field
            label="عدد المشاريع"
            value={data.stats?.projects ?? 0}
            type="number"
            onChange={(v) => set("stats", { ...data.stats, projects: Number(v) })}
          />
          <Field
            label="اعتمادات ISO"
            value={data.stats?.iso ?? 0}
            type="number"
            onChange={(v) => set("stats", { ...data.stats, iso: Number(v) })}
          />
        </div>
      </Card>
      <Card title="السجلات والاعتمادات" icon={<FaFileAlt style={{ color: "#a8dadc" }} />}>
       <div className="adm-grid-2">
 <Field label="سجل تجاري" value={data.commercialRegister || ""} onChange={(v) => set("commercialRegister", v)} />
        <Field label="الرقم الضريبي" value={data.taxNumber || ""} onChange={(v) => set("taxNumber", v)} />
        <Field label="عضوية غرفة الرياض" value={data.riyadhMembership || ""} onChange={(v) => set("riyadhMembership", v)} />
        <Field label="شهادة ISO" value={data.isoCertificate || ""} onChange={(v) => set("isoCertificate", v)} />
      </div>
</Card>
      <Card title="الرؤية" icon={<FaEye style={{ color: "#8ecae6" }} />} tabs={langTabs}>
        <TextArea
          label={label("الوصف", "Description")}
          value={currentVision.description || ""}
          dir={dir}
          onChange={(v) => setNestedTranslation(activeLang, "vision", "description", v)}
          maxLen={200}
          hardLimit
        />
      </Card>

      <Card title="الرسالة" icon={<FaBullhorn style={{ color: "#ffb703" }} />} tabs={langTabs}>
        <TextArea
          label={label("الوصف", "Description")}
          value={currentMission.description || ""}
          dir={dir}
          onChange={(v) => setNestedTranslation(activeLang, "mission", "description", v)}
          maxLen={200}
          hardLimit
        />
      </Card>

      <Card title="القيم" icon={<FaStar style={{ color: "#f4a261" }} />} tabs={langTabs}>
        <TextArea
          label={label("الوصف", "Description")}
          value={currentValues.description || ""}
          dir={dir}
          onChange={(v) => setNestedTranslation(activeLang, "values", "description", v)}
          maxLen={200}
          hardLimit
        />
      </Card>

      <div className="ct-wrapper" style={{ marginTop: 16 }}>
        <div className="ct-table-container">
          <div className="ct-items-header border-bottom">
            <div className="ct-items-header-left">
              <span className="ct-items-header-icon">
                <FaClipboardList className="text-white" />
              </span>
              <div className="ct-items-header-text">
                <span className="ct-items-header-group">{label("عناصر القيم", "Value items")}</span>
              </div>
              <span className="ct-items-header-count">{arValueItems.length}</span>
            </div>
            <button type="button" className="ct-items-header-add" onClick={addValueItem}>
              + {label("إضافة قيمة", "Add value")}
            </button>
          </div>
          <table className="ct-table">
            <thead>
              <tr className="ct-thead-row">
                <th className="ct-th ct-th--index">#</th>
                <th className="ct-th">أيقونة</th>
                <th className="ct-th">الوصف بالعربي</th>
                <th className="ct-th">الوصف بالإنجليزي</th>
                <th className="ct-th ct-th--actions">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {arValueItems.map((item, i) => (
                <tr key={i} className="ct-row">
                  <td className="ct-td ct-td--index">{i + 1}</td>
                  <td className="ct-td" style={{ width: 100 }}>
                    <IconPicker value={valueIcons[i]?.icon} onChange={(v) => setValueIcon(i, v)} />
                  </td>
                  <td className="ct-td">
                    <input
                      value={item.description || ""}
                      onChange={(e) => setValueItem("ar", i, "description", e.target.value)}
                      placeholder="وصف مختصر للقيمة..."
                      className="adm-input ct-input"
                      dir="rtl"
                    />
                  </td>
                  <td className="ct-td">
                    <input
                      value={enValueItems[i]?.description || ""}
                      onChange={(e) => setValueItem("en", i, "description", e.target.value)}
                      placeholder="Short description..."
                      className="adm-input ct-input"
                      dir="ltr"
                    />
                  </td>
                  <td className="ct-td ct-td--actions">
                    <div className="ct-actions">
                      <button
                        type="button"
                        className="ct-action-btn ct-action-btn--delete"
                        onClick={() => removeValueItem(i)}
                        title="حذف"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}