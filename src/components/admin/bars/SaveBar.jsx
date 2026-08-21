import { Loader, Save, Plus, X, RotateCcw } from "lucide-react";

export default function SaveBar({ hasChanges, saving, saved, error, onSave, onAdd, addLabel, onCancel }) {
  const statusText = saving ? "⏳ جاري الحفظ..."
    : error ? "❌ فشل الحفظ — حاول مرة أخرى"
    : saved ? "✅ تم الحفظ بنجاح"
    : hasChanges ? "⚠️ يوجد تغييرات غير محفوظة"
    : "لا توجد تغييرات";
  const statusClass = saving ? "" : error ? "error" : saved ? "saved" : hasChanges ? "has-changes" : "";

  return (
    <div className="adm-save-bar">
      <div className="adm-save-bar-left">
        <div className={`adm-save-bar-dot${saved ? " saved" : ""}`} />
        <span className={`adm-save-bar-text ${statusClass}`}>{statusText}</span>

        {hasChanges && onCancel && (
          <button onClick={onCancel} disabled={saving}
            title="إلغاء التعديلات"
            style={{ display: "flex", alignItems: "center", gap: 5, border: "1.5px solid rgba(239,68,68,0.3)",
              background: "rgba(239,68,68,0.06)", color: "rgb(239,68,68)", borderRadius: 8,
              padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
              fontFamily: "'IBM Plex Sans Arabic',sans-serif", marginRight: 8 }}>
            <RotateCcw size={12} /> إلغاء
          </button>
        )}
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {onAdd && (
          <button onClick={onAdd} className="adm-btn-secondary" style={{ padding: "8px 16px", fontSize: 13 }}>
            <Plus size={13} /> {addLabel || "إضافة"}
          </button>
        )}
        <button onClick={onSave} disabled={saving || (!hasChanges && !error)}
          className="adm-btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>
          {saving ? <><Loader size={13} className="spin-inline" /> يحفظ...</> : <><Save size={13} /> حفظ التعديلات</>}
        </button>
      </div>
    </div>
  );
}