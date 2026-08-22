import { ChevronLeft, Plus, Loader, Save, Trash2, Search, ArrowUpDown, X, RotateCcw } from "lucide-react";

export default function ListEditBar({ hasChanges, saving, saved, error, isNew, onSave, onBack, onDelete,
  backLabel, deleteLabel, count, countLabel, onAdd, onComlete, addLabel,
  selectedCount, onBulkDelete, onClearSelection, bulkDeleting, bulkDeleteLabel,
  searchValue, onSearchChange, sortOrder, onSortChange, sortOptions,
  onCancel }) {
  const isListMode = !onBack && count !== undefined;
  const hasSelection = isListMode && selectedCount > 0;
  const showStatus = !!onSave;
  const statusText = saving ? "⏳ جاري الحفظ..."
    : error ? "❌ فشل الحفظ — حاول مرة أخرى"
    : saved ? "✅ تم الحفظ بنجاح"
    : hasChanges ? "⚠️ يوجد تغييرات غير محفوظة"
    : "لا توجد تغييرات";
  const statusClass = saving ? "" : error ? "error" : saved ? "saved" : hasChanges ? "has-changes" : "";

  const defaultSortOptions = sortOptions || [
    { value: "newest", label: "الأحدث أولاً" },
    { value: "oldest", label: "الأقدم أولاً" },
  ];

  return (
    <div className="adm-save-bar">
      <div className="adm-save-bar-left">
        {isListMode ? (
          hasSelection ? (
            /* ── حالة التحديد: badge فقط ── */
            <span style={{ background: "rgba(239,68,68,0.1)", color: "rgb(239,68,68)", borderRadius: 8,
              padding: "4px 14px", fontSize: 13, fontWeight: 800, whiteSpace: "nowrap" }}>
              تم اختيار {selectedCount} {countLabel}
            </span>
          ) : (
            /* ── الحالة العادية: status + بحث + ترتيب ── */
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {/* شريط الحفظ — يظهر بس لو في onSave */}
              {showStatus && (
                <>
                  <div className={`adm-save-bar-dot${saved ? " saved" : ""}`} />
                  <span className={`adm-save-bar-text ${statusClass}`}>{statusText}</span>

                  {/* زر إلغاء التعديلات — يظهر بس لما في تغييرات وما في حفظ جاري */}
                  {hasChanges && onCancel && !saving && (
                    <button onClick={onCancel} disabled={saving}
                      title="إلغاء التعديلات"
                      style={{ display: "flex", alignItems: "center", gap: 5, border: "1.5px solid rgba(239,68,68,0.3)",
                        background: "rgba(239,68,68,0.06)", color: "rgb(239,68,68)", borderRadius: 8,
                        padding: "5px 12px", fontSize: 12, fontWeight: 700, cursor: "pointer",
                        fontFamily: "'IBM Plex Sans Arabic',sans-serif" }}>
                      <RotateCcw size={12} /> إلغاء
                    </button>
                  )}

                  <div className="adm-save-bar-divider" />
                </>
              )}

              {onSearchChange && (
                <div style={{ display: "flex", alignItems: "center", gap: 6,
                  background: "white", border: "1.5px solid rgba(78,80,206,0.2)",
                  borderRadius: 10, padding: "6px 10px", minWidth: 200 }}>
                  <Search size={14} color="var(--gray)" />
                  <input value={searchValue || ""} onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="بحث..."
                    style={{ border: "none", outline: "none", background: "transparent",
                      fontFamily: "'IBM Plex Sans Arabic',sans-serif", fontSize: 13, color: "var(--text)",
                      flex: 1, direction: "rtl" }} />
                  {searchValue && (
                    <button onClick={() => onSearchChange("")}
                      style={{ border: "none", background: "none", cursor: "pointer", display: "flex", color: "var(--gray)" }}>
                      <X size={13} />
                    </button>
                  )}
                </div>
              )}

              {onSortChange && (
                <div style={{ display: "flex", alignItems: "center", gap: 6,
                  background: "white", border: "1.5px solid rgba(78,80,206,0.2)",
                  borderRadius: 10, padding: "6px 10px" }}>
                  <ArrowUpDown size={14} color="var(--blue)" />
                  <select value={sortOrder} onChange={(e) => onSortChange(e.target.value)}
                    style={{ border: "none", outline: "none", background: "transparent",
                      fontFamily: "'IBM Plex Sans Arabic',sans-serif", fontSize: 13, fontWeight: 600,
                      color: "var(--navy)", cursor: "pointer", direction: "rtl" }}>
                    {defaultSortOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )
        ) : (
          <>
            <button onClick={onBack} className="adm-btn-back" disabled={saving}>
              <ChevronLeft size={15} /><span>{backLabel || "العودة"}</span>
            </button>
            {showStatus && (
              <>
                <div className="adm-save-bar-divider" />
                <div className={`adm-save-bar-dot${saved ? " saved" : ""}`} />
                <span className={`adm-save-bar-text ${statusClass}`}>{statusText}</span>
              </>
            )}
          </>
        )}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {isListMode ? (
          hasSelection ? (
            /* ── حالة التحديد: إلغاء + حذف ── */
            <>
              <button onClick={onClearSelection} disabled={bulkDeleting} className="adm-btn-secondary">
                إلغاء التحديد
              </button>
              <button onClick={onBulkDelete} disabled={bulkDeleting} className="adm-btn-danger">
                {bulkDeleting
                  ? <><Loader size={13} className="spin-inline" /> يحذف...</>
                  : <><Trash2 size={13} /> {bulkDeleteLabel || "حذف المحدد"} ({selectedCount})</>}
              </button>
            </>
          ) : (
            /* ── الحالة العادية: حفظ + إضافة ── */
            <>
              {onSave && (
                <button onClick={onSave} disabled={saving || !hasChanges}
          className="adm-btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>
                  {saving
                    ? <><Loader size={13} className="spin-inline" /> يحفظ...</>
                    : <><Save size={13} /> حفظ التعديلات</>}
                </button>
              )}
              {onAdd && (
                <button onClick={onAdd} className="adm-btn-primary"
                  style={{ padding: "8px 20px", fontSize: 13,
                    background: "white", color: "var(--blue)",
                    border: "1.5px solid rgba(78,80,206,0.3)" }}>
                  <Plus size={13} /> {addLabel || "إضافة"}
                </button>
              )}
              {onComlete && !onAdd && (
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700,
                  color: "#16a34a", background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
                  borderRadius: 8, padding: "8px 16px" }}>
                  ✅ اكتمل
                </span>
              )}
            </>
          )
        ) : (
          <>
            {onDelete && !isNew && (
              <button onClick={onDelete} disabled={saving} className="adm-btn-danger">
                <Trash2 size={13} /> {deleteLabel || "حذف"}
              </button>
            )}
            {hasChanges && !isNew && onCancel && !saving && (
              <button onClick={onCancel} disabled={saving} className="adm-btn-icon" title="إلغاء التعديلات"
                style={{ background: "var(--cream)", color: "var(--text2)", border: "1.5px solid rgba(78,80,206,0.2)" }}>
                <X size={16} />
              </button>
            )}
            {onSave && (
              <button onClick={onSave} disabled={saving || (!hasChanges && !error && !isNew)}
                className="adm-btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>
                {saving ? <><Loader size={13} className="spin-inline" /> يحفظ...</>
                  : isNew ? <><Plus size={13} /> إنشاء</>
                  : <><Save size={13} /> حفظ التعديلات</>}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}