

export default function Field({ label, value, onChange, type = "text", placeholder = "", error = "" }) {
  return (
    <div className="adm-input-wrap">
      <label className="adm-label">{label}</label>
      <input type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} className={`adm-input${error ? " error" : ""}`} />
      {error && <p className="adm-field-error">⚠️ {error}</p>}
    </div>
  );
}
