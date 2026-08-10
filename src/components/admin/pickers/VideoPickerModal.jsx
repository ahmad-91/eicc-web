import { useRef, useState } from "react";
import { Upload, X, Check } from "lucide-react";
import { VIDEO_RULES } from "../constants";
import { localFileCache, revokeLocalUrl } from "../utils/fileHandling";

export default function VideoPickerModal({ current, onConfirm, onClose }) {
  const [preview, setPreview] = useState(current || "");
  const [error, setError] = useState("");
  const fileRef = useRef();
  const hasChanged = preview && preview !== (current || "");

  // ✅ blob URL للفيديو بدل base64
  const handleFile = (file) => {
    if (!file) return;
    setError("");
    if (file.type !== "video/mp4") {
      setError(`نوع الملف غير مدعوم (${file.type || "غير معروف"}) — المقبول: MP4 فقط`);
      return;
    }
    if (file.size > VIDEO_RULES.maxSizeBytes) {
      setError(`حجم الفيديو ${(file.size / 1024 / 1024).toFixed(1)} MB يتجاوز الحد الأقصى ${VIDEO_RULES.maxSizeMB} MB`);
      return;
    }
    // تنظيف الـ blob القديم
    if (preview && preview !== current && localFileCache.has(preview)) {
      revokeLocalUrl(preview);
    }
    const blobUrl = URL.createObjectURL(file);
    localFileCache.set(blobUrl, file);
    setPreview(blobUrl);
  };

  const handleClose = () => {
    if (preview && preview !== (current || "") && preview.startsWith("blob:")) {
      revokeLocalUrl(preview);
    }
    onClose();
  };

  return (
    <div className="adm-modal-backdrop" onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div className="adm-modal">
        <div className="adm-modal-head">
          <p className="adm-modal-title">تغيير الفيديو</p>
          <button className="adm-modal-close" onClick={handleClose}><X size={16} /></button>
        </div>

        {preview ? (
          <video src={preview} controls
            style={{ width: "100%", borderRadius: 12, marginBottom: 14, maxHeight: 200, display: "block" }} />
        ) : (
          <div style={{ height: 150, borderRadius: 12, background: "var(--cream)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 36 }}>🎬</span>
          </div>
        )}

        <div className="adm-img-rules-bar">
          <span>🎬</span><span>{VIDEO_RULES.hint}</span>
        </div>

        <div className="adm-modal-upload-area"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
        >
          <span style={{ fontSize: 28 }}>🎬</span>
          <p>انقر أو اسحب فيديو هنا</p>
          <p style={{ fontSize: 11, color: "var(--gray)" }}>MP4 فقط · حتى {VIDEO_RULES.maxSizeMB} MB</p>
          <input ref={fileRef} type="file" accept="video/mp4"
            style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />
        </div>

        {error && <div className="adm-img-error-bar">❌ {error}</div>}

        <div className="adm-modal-footer">
          <button className="adm-btn-secondary" onClick={handleClose}>إلغاء</button>
          <button className="adm-btn-primary" disabled={!hasChanged} onClick={() => onConfirm(preview)}>
            <Check size={15} /> تأكيد
          </button>
        </div>
      </div>
    </div>
  );
}
