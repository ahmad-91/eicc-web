import { useRef, useState } from "react";
import { Upload, Link, X, Plus, Check } from "lucide-react";
import { IMAGE_RULES } from "../constants";
import { toLocalPreview, revokeLocalUrl, validateImageFile } from "../utils/fileHandling";

export default function MultiImagePickerModal({ onConfirm, onClose }) {
  const [tab, setTab] = useState("upload");
  const [urlInput, setUrlInput] = useState("");
  const [selected, setSelected] = useState([]);
  const [errors, setErrors] = useState([]);
  const fileRef = useRef();

  // ✅ معالجة متوازية + blob URL
  const handleFiles = async (files) => {
    if (!files?.length) return;
    const newErrors = [];
    const newPreviews = [];
    await Promise.all(
      Array.from(files).map(async (file) => {
        const err = validateImageFile(file);
        if (err) { newErrors.push(`${file.name}: ${err}`); return; }
        try {
          const blobUrl = await toLocalPreview(file);
          newPreviews.push({ src: blobUrl, name: file.name });
        } catch {
          newErrors.push(`${file.name}: فشل المعالجة`);
        }
      }),
    );
    setSelected((prev) => [...prev, ...newPreviews]);
    setErrors(newErrors);
  };

  const addUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setSelected((prev) => [...prev, { src: trimmed, name: trimmed }]);
    setUrlInput("");
    setErrors([]);
  };

  // ✅ تنظيف الـ blobs عند الإلغاء
  const handleClose = () => {
    selected.forEach((s) => revokeLocalUrl(s.src));
    onClose();
  };

  const removeItem = (i) => {
    revokeLocalUrl(selected[i]?.src); // ✅
    setSelected((prev) => prev.filter((_, idx) => idx !== i));
  };

  return (
    <div className="adm-modal-backdrop" onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div className="adm-modal" style={{ width: 500 }}>
        <div className="adm-modal-head">
          <p className="adm-modal-title">إضافة صور للمعرض</p>
          <button className="adm-modal-close" onClick={handleClose}><X size={16} /></button>
        </div>

        <div className="adm-img-rules-bar">
          <span>📐</span>
          <span>{IMAGE_RULES.hint}</span>
        </div>

        <div className="adm-modal-tabs">
          <button className={`adm-modal-tab${tab === "upload" ? " active" : ""}`} onClick={() => setTab("upload")}>
            <Upload size={13} /> رفع صور
          </button>
          <button className={`adm-modal-tab${tab === "url" ? " active" : ""}`} onClick={() => setTab("url")}>
            <Link size={13} /> رابط URL
          </button>
        </div>

        {tab === "upload" && (
          <div className="adm-modal-upload-area"
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
          >
            <Upload size={28} color="var(--blue)" />
            <p>انقر أو اسحب صور هنا (يمكن اختيار أكثر من صورة)</p>
            <p style={{ fontSize: 11, color: "var(--gray)" }}>{IMAGE_RULES.allowedLabel} · حتى {IMAGE_RULES.maxSizeMB} MB للصورة الواحدة</p>
            <input ref={fileRef} type="file" accept={IMAGE_RULES.allowedTypes.join(",")}
              multiple onChange={(e) => handleFiles(e.target.files)} />
          </div>
        )}

        {tab === "url" && (
          <div style={{ display: "flex", gap: 8 }}>
            <input className="adm-input" style={{ flex: 1 }} value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addUrl()}
              placeholder="https://example.com/image.jpg" dir="ltr" />
            <button className="adm-btn-primary" style={{ padding: "0 16px", flexShrink: 0 }} onClick={addUrl}>
              <Plus size={15} />
            </button>
          </div>
        )}

        {errors.length > 0 && (
          <div style={{ marginTop: 10 }}>
            {errors.map((e, i) => <div key={i} className="adm-img-error-bar" style={{ marginBottom: 4 }}>❌ {e}</div>)}
          </div>
        )}

        {selected.length > 0 && (
          <div style={{ marginTop: 14 }}>
            <label className="adm-label">الصور المقبولة ({selected.length})</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, maxHeight: 180, overflowY: "auto" }}>
              {selected.map((img, i) => (
                <div key={i} style={{ position: "relative", height: 72, borderRadius: 10, overflow: "hidden" }}>
                  <img loading="lazy" src={img.src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <button onClick={() => removeItem(i)}
                    style={{ position: "absolute", top: 3, right: 3, width: 20, height: 20, borderRadius: 6,
                      background: "rgba(239,68,68,0.85)", border: "none", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <X size={11} color="white" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="adm-modal-footer">
          <button className="adm-btn-secondary" onClick={handleClose}>إلغاء</button>
          <button className="adm-btn-primary" disabled={selected.length === 0}
            onClick={() => onConfirm(selected.map((s) => s.src))}>
            <Check size={15} /> إضافة {selected.length > 0 ? `(${selected.length})` : ""}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── GalleryPicker ────────────────────────────────────────────────────────────
