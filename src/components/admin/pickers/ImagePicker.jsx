import { useState } from "react";
import { Trash2, Image } from "lucide-react";
import { isVideo } from "../../../functions/IsVideo";
import { IMAGE_RULES } from "../constants";
import { isServerUrl, revokeLocalUrl } from "../utils/fileHandling";
import ImagePickerModal from "./ImagePickerModal";
export default function ImagePicker({
  label,
  value,
  onChange,
  height = 180,
  clearable = true,
  onRemove,
  compact = false,
}) {
  const [open, setOpen] = useState(false);

  const handleClear = (e) => {
    e.stopPropagation();
    if (isServerUrl(value)) onRemove?.(value);
    else revokeLocalUrl(value);
    onChange("");
  };

  const handleConfirm = (url) => {
    if (isServerUrl(value) && url !== value) onRemove?.(value);
    else if (value && value !== url) revokeLocalUrl(value);
    onChange(url);
    setOpen(false);
  };

  if (compact) {
    return (
      <div className="adm-img-picker-compact-wrap">
        <div
          className="adm-img-picker-compact"
          onClick={() => setOpen(true)}
          title={value ? "تغيير الصورة" : "إضافة صورة"}
        >
          {value ? (
            isVideo(value) ? (
              <video src={value} muted loop autoPlay playsInline />
            ) : (
              <img loading="lazy" src={value} alt="" />
            )
          ) : (
            <Image size={16} color="var(--sky)" />
          )}

          {value && clearable && (
            <button
              type="button"
              className="adm-img-picker-compact-clear"
              onClick={handleClear}
              title="حذف الصورة"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>

        {open && (
          <ImagePickerModal
            current={value}
            onConfirm={handleConfirm}
            onClose={() => setOpen(false)}
          />
        )}
      </div>
    );
  }

  return (
    <div className="adm-input-wrap">
      {label && <label className="adm-label">{label}</label>}
      <div className="adm-img-rules-bar" style={{ marginBottom: 8 }}>
        <span>📐</span><span>{IMAGE_RULES.hint}</span>
      </div>
      <div className="adm-img-picker-wrap" style={{ height }} onClick={() => setOpen(true)}>
        {value ? (
          <>
            {isVideo(value) ? (
              <video src={value} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} muted loop autoPlay playsInline />
            ) : (
              <img loading="lazy" src={value} alt="preview" />
            )}
            <div className="adm-img-picker-overlay">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }} onClick={() => setOpen(true)}>
                  <span>تغيير الصورة</span>
                </div>
                {clearable && (
                  <button className="adm-btn-icon white-red" onClick={handleClear}><Trash2 size={16} /></button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="adm-img-picker-empty">
            <Image size={32} color="var(--sky)" />
            <span>انقر لإضافة صورة</span>
          </div>
        )}
      </div>
      {open && (
        <ImagePickerModal
          current={value}
          onConfirm={handleConfirm}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}