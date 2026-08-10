import { useRef, useState } from "react";
import { FileText, Trash2, Upload } from "lucide-react";
import { isServerUrl, toLocalPreview, revokeLocalUrl } from "../utils/fileHandling";

export default function FilePicker({ label, value, onChange, accept = "application/pdf", onRemove, height = 100 }) {
  const fileRef = useRef();
  const [error, setError] = useState("");

  const fileName = (url) => {
    if (!url) return "";
    try { return decodeURIComponent(url.split("/").pop().split("?")[0]); }
    catch { return url; }
  };

  const handlePick = async (file) => {
    if (!file) return;
    setError("");
    if (accept && !file.type.match(accept.replace("*", ".*"))) {
      setError("نوع الملف غير مدعوم");
      return;
    }
    try {
      const localUrl = await toLocalPreview(file);
      if (isServerUrl(value)) onRemove?.(value);
      else if (value) revokeLocalUrl(value);
      onChange(localUrl);
    } catch {
      setError("فشل تحميل الملف — حاول مرة أخرى");
    }
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (isServerUrl(value)) onRemove?.(value);
    else revokeLocalUrl(value);
    onChange("");
  };

  return (
    <div className="adm-input-wrap">
      {label && <label className="adm-label">{label}</label>}
      <div
        className="adm-img-picker-wrap"
        style={{ height, cursor: "pointer" }}
        onClick={() => fileRef.current?.click()}
      >
        {value ? (
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 16px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, overflow: "hidden" }}>
              <FileText size={22} color="var(--blue)" />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13 }}>
                {fileName(value)}
              </span>
            </div>
            <button className="adm-btn-icon white-red" onClick={handleClear}><Trash2 size={16} /></button>
          </div>
        ) : (
          <div className="adm-img-picker-empty">
            <Upload size={28} color="var(--sky)" />
            <span>انقر لرفع ملف PDF</span>
          </div>
        )}
      </div>
      {error && <div className="adm-img-error-bar">❌ {error}</div>}
      <input
        ref={fileRef}
        type="file"
        accept={accept}
        style={{ display: "none" }}
        onChange={(e) => handlePick(e.target.files[0])}
      />
    </div>
  );
}