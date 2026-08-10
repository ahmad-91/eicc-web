

export default function TextArea({ label, value, onChange, rows = 3, maxLen = 0, minLen = 0, hardLimit = false, style = {} }) {
  const len = (value || "").length;
  const over = maxLen > 0 && len > maxLen;
  const counterClass = over ? "over" : maxLen > 0 && len > maxLen * 0.85 ? "warn" : "";
  return (
    <div className="adm-input-wrap">
      <label className="adm-label">{label}</label>
      <textarea value={value ?? ""} onChange={(e) => onChange(e.target.value)} rows={3}
        maxLength={hardLimit && maxLen > 0 ? maxLen : undefined}
        className={`adm-input${over ? " error" : ""}`} style={{ resize: "none" }} dir="rtl" />
      {maxLen > 0 && (
        <p className={`adm-char-counter ${counterClass}`}>
          {len} / {maxLen} حرف {minLen > 0 ? `(الحد الأدنى ${minLen})` : ""}
        </p>
      )}
      {over && <p className="adm-field-error">⚠️ تجاوزت الحد الأقصى ({maxLen} حرف)</p>}
    </div>
  );
}
