import { useState } from "react";
import { Edit3, Trash2 } from "lucide-react";
import { VIDEO_RULES } from "../constants";
import { isServerUrl, revokeLocalUrl } from "../utils/fileHandling";
import VideoPickerModal from "./VideoPickerModal";

export default function VideoOnlyPicker({ label, value, onChange, height = 180, onRemove }) {
  const [open, setOpen] = useState(false);

  const handleClear = (e) => {
    e.stopPropagation();
    if (isServerUrl(value)) onRemove?.(value);
    else revokeLocalUrl(value);
    onChange("");
  };

  return (
    <div className="adm-input-wrap">
      {label && <label className="adm-label">{label}</label>}
      <div className="adm-img-rules-bar" style={{ marginBottom: 8 }}>
        <span>🎬</span><span>{VIDEO_RULES.hint}</span>
      </div>
      <div className="adm-img-picker-wrap" style={{ height }} onClick={() => setOpen(true)}>
        {value ? (
          <>
            <video src={value} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} muted loop autoPlay playsInline />
            <div className="adm-img-picker-overlay">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }} onClick={() => setOpen(true)}>
                  <Edit3 size={20} /><span>تغيير الفيديو</span>
                </div>
                <button className="adm-btn-icon white-red" onClick={handleClear}><Trash2 size={16} /></button>
              </div>
            </div>
          </>
        ) : (
          <div className="adm-img-picker-empty">
            <span style={{ fontSize: 32 }}>🎬</span>
            <span>انقر لإضافة فيديو MP4</span>
          </div>
        )}
      </div>
      {open && (
        <VideoPickerModal
          current={value}
          onConfirm={(url) => {
            if (isServerUrl(value) && url !== value) onRemove?.(value);
            else if (value && value !== url) revokeLocalUrl(value);
            onChange(url);
            setOpen(false);
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
