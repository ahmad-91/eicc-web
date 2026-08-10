import { useState, useEffect, useRef, useMemo } from "react";
import { createPortal } from "react-dom";
import { Plus, Trash2 } from "lucide-react";
import * as HiIcons from "react-icons/hi2";
import { LIMITS } from "../constants";
import Card from "../forms/Card";
import Field from "../forms/Field";
import TextArea from "../forms/TextArea";
import ImagePicker from "../pickers/ImagePicker";
import {IconPicker} from "../editors/TeamGroupEditor"
const ALL_ICON_NAMES = Object.keys(HiIcons).filter((n) => n !== "default");
 

export default function AboutEditor({ data, onChange, onRemove }) {
  const [activeLang, setActiveLang] = useState("ar");
  const dir   = activeLang === "ar" ? "rtl" : "ltr";
  const label = (arLabel, enLabel) => (activeLang === "ar" ? arLabel : enLabel);

  const translations = data.translations || {};
  const ar = translations.ar || {};
  const en = translations.en || {};
  const current = activeLang === "ar" ? ar : en;

  const arVision  = ar.vision  || {};
  const enVision  = en.vision  || {};
  const currentVision = activeLang === "ar" ? arVision : enVision;

  const arMission  = ar.mission  || {};
  const enMission  = en.mission  || {};
  const currentMission = activeLang === "ar" ? arMission : enMission;

  const arValues  = ar.values  || {};
  const enValues  = en.values  || {};
  const currentValues = activeLang === "ar" ? arValues : enValues;

  const arValueItems = Array.isArray(arValues.items) ? arValues.items : [];
  const enValueItems = Array.isArray(enValues.items) ? enValues.items : [];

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
    const langData   = translations[lang] || {};
    const valuesData = langData.values    || {};
    const items      = Array.isArray(valuesData.items) ? [...valuesData.items] : [];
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
    icons[i] = iconName;
    set("value_icons", icons);
  };

  const addValueItem = () => {
    onChange({
      ...data,
      value_icons: [...valueIcons, "HiOutlineSparkles"],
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
      <Card title="صورة القسم" icon="🖼️">
        <ImagePicker
          label="الصورة الرئيسية"
          value={data.images?.[0]}
          onChange={(v) => {
            const imgs = [...(data.images || [null, null, null, null])];
            imgs[0] = v;
            set("images", imgs);
          }}
          height={180}
          onRemove={onRemove}
        />
      </Card>

      <Card title="معلومات الشركة" icon="ℹ️" tabs={langTabs}>
        <div style={{ maxWidth: 200 }}>
          <Field
            label="سنوات الخبرة"
            value={data.stats?.years ?? 0}
            type="number"
            onChange={(v) => set("stats", { ...data.stats, years: Number(v) })}
          />
        </div>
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

      <Card title="الرؤية" icon="🔭" tabs={langTabs}>
        <ImagePicker
          label="صورة الرؤية"
          value={data.vision_image}
          onChange={(v) => set("vision_image", v)}
          height={150}
          onRemove={onRemove}
        />
        <TextArea
          label={label("الوصف", "Description")}
          value={currentVision.description || ""}
          dir={dir}
          onChange={(v) => setNestedTranslation(activeLang, "vision", "description", v)}
          maxLen={200}
          hardLimit
        />
      </Card>

      <Card title="الرسالة" icon="📢" tabs={langTabs}>
        <ImagePicker
          label="صورة الرسالة"
          value={data.mission_image}
          onChange={(v) => set("mission_image", v)}
          height={150}
          onRemove={onRemove}
        />
        <TextArea
          label={label("الوصف", "Description")}
          value={currentMission.description || ""}
          dir={dir}
          onChange={(v) => setNestedTranslation(activeLang, "mission", "description", v)}
          maxLen={200}
          hardLimit
        />
      </Card>

      <Card title="القيم" icon="⭐" tabs={langTabs}>
        <ImagePicker
          label="صورة القيم"
          value={data.values_image}
          onChange={(v) => set("values_image", v)}
          height={150}
          onRemove={onRemove}
        />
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
               <div className="ct-items-header   border-bottom">
            <div className="ct-items-header-left">
              <span className="ct-items-header-icon">📋</span>
              <div className="ct-items-header-text">
                <span className="ct-items-header-group">
                  {label("عناصر القيم", "Value items")}
                </span>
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
                        <IconPicker value={valueIcons[i]} onChange={(v) => setValueIcon(i, v)} />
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