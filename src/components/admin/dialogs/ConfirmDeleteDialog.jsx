import { AlertTriangle, Loader, Trash2 } from "lucide-react";

export default function ConfirmDeleteDialog({ itemName, itemType = "العنصر", loading, onConfirm, onClose }) {
  return (
    <div className="adm-modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="adm-confirm-modal">
        <div className="adm-confirm-icon"><AlertTriangle size={28} color="#ef4444" /></div>
        <p className="adm-confirm-title">تأكيد الحذف</p>
        <div className="adm-confirm-body">
          هل أنت متأكد من حذف <span className="adm-confirm-name">"{itemName}"</span>؟
          <span className="adm-confirm-warn">⚠️ هذا الإجراء لا يمكن التراجع عنه</span>
        </div>
        <div className="adm-confirm-btns">
          <button className="adm-btn-secondary" style={{ flex: 1 }} onClick={onClose} disabled={loading}>إلغاء</button>
          <button className="adm-btn-delete-confirm" onClick={onConfirm} disabled={loading}>
            {loading ? <><Loader size={13} className="spin-inline" /> يحذف...</> : <><Trash2 size={14} /> حذف نهائياً</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── ImagePickerModal ─────────────────────────────────────────────────────────
