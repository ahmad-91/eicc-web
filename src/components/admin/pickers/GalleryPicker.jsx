import { useState } from "react";
import { Edit3, Trash2, Image, Plus } from "lucide-react";
import { isServerUrl, revokeLocalUrl } from "../utils/fileHandling";
import ImagePickerModal from "./ImagePickerModal";
import MultiImagePickerModal from "./MultiImagePickerModal";

export default function GalleryPicker({ label, items, onChange, onRemove }) {
  const safeItems = Array.isArray(items) ? items : [];
  const [openIdx, setOpenIdx] = useState(null);
  const [multiOpen, setMultiOpen] = useState(false);

  const handleRemove = (url, i, e) => {
    e.stopPropagation();
    if (isServerUrl(url)) onRemove?.(url);
    else revokeLocalUrl(url); // ✅ حرّر الـ blob
    onChange(safeItems.filter((_, idx) => idx !== i));
  };

  return (
    <div className="adm-input-wrap">
      {label && <label className="adm-label">{label}</label>}
      <div className="adm-gallery-picker-grid">
        {safeItems.map((url, i) => (
          <div key={i} className="adm-gallery-thumb" onClick={() => setOpenIdx(i)}>
            {url ? <img loading="lazy" src={url} alt="" /> : (
              <div className="adm-gallery-thumb-empty"><Image size={20} /><span>فارغة</span></div>
            )}
            <div className="adm-gallery-thumb-overlay">
              <button className="adm-btn-icon white" onClick={(e) => { e.stopPropagation(); setOpenIdx(i); }}><Edit3 size={12} /></button>
              <button className="adm-btn-icon white-red" onClick={(e) => handleRemove(url, i, e)}><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
        <div className="adm-gallery-thumb" onClick={() => setMultiOpen(true)}
          style={{ border: "2px dashed rgba(0,180,216,0.3)" }}>
          <div className="adm-gallery-thumb-empty">
            <Plus size={22} color="var(--blue)" />
            <span style={{ color: "var(--blue)", fontWeight: 700 }}>إضافة</span>
          </div>
        </div>
      </div>
      {openIdx !== null && (
        <ImagePickerModal
          current={safeItems[openIdx]}
          onConfirm={(url) => {
            const oldUrl = safeItems[openIdx];
            if (isServerUrl(oldUrl) && url !== oldUrl) onRemove?.(oldUrl);
            else if (oldUrl && oldUrl !== url) revokeLocalUrl(oldUrl); // ✅
            const a = [...safeItems]; a[openIdx] = url;
            onChange(a); setOpenIdx(null);
          }}
          onClose={() => setOpenIdx(null)}
        />
      )}
      {multiOpen && (
        <MultiImagePickerModal
          onConfirm={(urls) => { onChange([...safeItems, ...urls]); setMultiOpen(false); }}
          onClose={() => setMultiOpen(false)}
        />
      )}
    </div>
  );
}
