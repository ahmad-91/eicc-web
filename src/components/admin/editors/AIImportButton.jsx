// ─── AIImportButton ─────────────────────────────────────────────────────────
// ضيفيه جنب زر "إضافة خاصية" في ItemsTable header

import { useState, useRef } from "react";
import { Sparkles, Upload, X, Loader } from "lucide-react";

export function AIImportButton({ onImport }) {
  const [open, setOpen]       = useState(false);
  const [preview, setPreview] = useState(null);
  const [base64, setBase64]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const fileRef               = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreview(e.target.result);
      // base64 بدون الـ prefix
      setBase64(e.target.result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!base64) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: [
              {
                type: "image",
                source: { type: "base64", media_type: "image/jpeg", data: base64 },
              },
              {
                type: "text",
                text: `حلل هاي الصورة واستخرج معلومات الفريق أو الإحصائيات منها.
أرجع JSON فقط بهاد الشكل بدون أي نص إضافي أو backticks:
{
  "items": [
    {
      "ar": "اسم الخاصية بالعربي",
      "en": "Property name in English",
      "count": 5,
      "icon": "BsPersonFill",
      "color": "#0077b6"
    }
  ]
}
- اختار icon من Bootstrap Icons (Bs prefix)
- اختار color hex مناسب للخاصية
- لو ما في معلومات واضحة، خمن بناءً على السياق`,
              },
            ],
          }],
        }),
      });

      const data = await res.json();
      const text = data.content?.map((c) => c.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);

      if (parsed.items?.length) {
        onImport(parsed.items);
        setOpen(false);
        setPreview(null);
        setBase64(null);
      } else {
        setError("ما قدرت أستخرج بيانات من الصورة");
      }
    } catch (e) {
      setError("صار خطأ في التحليل — جرب مرة ثانية");
    }

    setLoading(false);
  };

  return (
    <>
      <button
        type="button"
        className="ct-items-header-add"
        style={{ background: "var(--bg-accent)", color: "var(--text-accent)", display: "flex", alignItems: "center", gap: 5 }}
        onClick={() => setOpen(true)}
      >
        <Sparkles size={13} />
        استيراد ذكي
      </button>

      {open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9999,
          background: "rgba(0,0,0,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div style={{
            background: "#fff", borderRadius: 16, padding: 24,
            width: 420, maxWidth: "90vw",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Sparkles size={18} style={{ color: "var(--text-accent)" }} />
                <span style={{ fontWeight: 600, fontSize: 15 }}>استيراد ذكي من صورة</span>
              </div>
              <button type="button" onClick={() => setOpen(false)} style={{ border: "none", background: "none", cursor: "pointer", padding: 4 }}>
                <X size={18} />
              </button>
            </div>

            {/* Upload area */}
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
              style={{
                border: preview ? "none" : "2px dashed var(--border-strong)",
                borderRadius: 12, padding: preview ? 0 : "32px 0",
                textAlign: "center", cursor: "pointer", marginBottom: 16,
                overflow: "hidden",
              }}
            >
              {preview ? (
                <img src={preview} alt="preview" style={{ width: "100%", maxHeight: 200, objectFit: "contain", borderRadius: 12 }} />
              ) : (
                <>
                  <Upload size={28} style={{ color: "var(--text-muted)", marginBottom: 8 }} />
                  <p style={{ margin: 0, fontSize: 13, color: "var(--text-secondary)" }}>اسحب صورة أو اضغط للرفع</p>
                  <p style={{ margin: "4px 0 0", fontSize: 11, color: "var(--text-muted)" }}>PNG, JPG, WEBP</p>
                </>
              )}
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleFile(e.target.files[0])} />

            {error && (
              <p style={{ color: "var(--text-danger)", fontSize: 12, margin: "0 0 12px", textAlign: "center" }}>{error}</p>
            )}

            {/* Actions */}
            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="adm-btn" style={{ flex: 1 }} onClick={() => setOpen(false)}>إلغاء</button>
              <button
                type="button"
                className="adm-btn"
                disabled={!base64 || loading}
                onClick={handleAnalyze}
                style={{
                  flex: 2, background: "var(--fill-accent)", color: "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                  opacity: (!base64 || loading) ? 0.5 : 1,
                }}
              >
                {loading ? <><Loader size={14} style={{ animation: "spin 1s linear infinite" }} /> جاري التحليل...</> : <><Sparkles size={14} /> حلل واستورد</>}
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </>
  );
}