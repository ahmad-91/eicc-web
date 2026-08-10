import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2, X } from "lucide-react";
import { fetchContractors, createContractor, updateContractor, deleteContractor, selectContractors } from "../../../store/contractorsSlice";
import SectionBanner from "../SectionBanner";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";
import ImagePicker from "../pickers/ImagePicker";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { deleteFile } from "../../../api/siteApi";

function ContractorRow({ contractor, index, editing, onEdit, onCancel, onChange, onImageChange, onRequestDelete, checked, onCheck, onCommit }) {
  const ar = contractor.translations?.ar?.name || "";
  const en = contractor.translations?.en?.name || "";
  const isDraft = !contractor.id;
  const rowRef = useRef(null);

  const handleBlur = (e) => {
    if (rowRef.current && rowRef.current.contains(e.relatedTarget)) return;
    if (editing) onCommit(contractor);
  };

  const handleRowClick = () => {
    if (!editing) onEdit(contractor);
  };

  return (
    <tr
      ref={rowRef}
      onBlur={handleBlur}
      onClick={handleRowClick}
      className={`ct-row${editing ? " ct-row--editing" : ""}${isDraft ? " ct-row--draft" : ""}`}
      style={{ cursor: editing ? "default" : "pointer" }}
    >
      <td className="ct-td ct-td--index" onClick={() => onEdit(contractor)}>
        {contractor.id && (
          <input type="checkbox" checked={checked} onChange={onCheck} />
        )}
      </td>
      <td className="ct-td ct-td--index">{index + 1}</td>
      <td className="ct-td ct-td--image" onClick={(e) => e.stopPropagation()}>
        <ImagePicker
          compact
          value={contractor.image}
          onChange={(url) => onImageChange(contractor, url)}
        />
      </td>
      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={ar} placeholder="اسم المقاول" dir="rtl" autoFocus
            onChange={(e) => onChange(contractor, "ar", e.target.value)}
            className="adm-input ct-input" />
        ) : (
          <span dir="rtl" className="ct-text">{ar || <span className="ct-empty">—</span>}</span>
        )}
      </td>
      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={en} placeholder="Contractor name" dir="ltr"
            onChange={(e) => onChange(contractor, "en", e.target.value)}
            className="adm-input ct-input" style={{ direction: "ltr", textAlign: "left" }} />
        ) : (
          <span style={{ direction: "ltr", display: "block", textAlign: "left", color: "var(--text)", fontSize: "0.875rem", fontWeight: 500 }}>
            {en || <span style={{ color: "rgba(0,180,216,0.3)" }}>—</span>}
          </span>
        )}
      </td>
      <td className="ct-td ct-td--badge">
        {isDraft ? <span className="ct-badge ct-badge--new">جديد</span>
          : editing ? <span className="ct-badge ct-badge--editing">تعديل</span>
          : <span className="ct-badge ct-badge--active">نشط</span>}
      </td>
      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
        <div className="ct-actions">
          {editing ? (
            contractor.id && (
              <button type="button" className="ct-action-btn ct-action-btn--cancel"
                onClick={() => onCancel(contractor)} title="إلغاء التعديل">
                <X size={13} /><span>إلغاء</span>
              </button>
            )
          ) : (
            <button type="button" className="ct-action-btn ct-action-btn--edit"
              onClick={() => onEdit(contractor)} title="تعديل">
              <Edit3 size={13} />
            </button>
          )}
          <button type="button" className="ct-action-btn ct-action-btn--delete"
            onClick={() => onRequestDelete(contractor)} title="حذف">
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ContractorsEditor({ onBarChange, onToast, onStateChange, onSaveRef }) {
  const dispatch = useDispatch();
  const items = useSelector(selectContractors);
  const [confirmItem, setConfirmItem] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [drafts, setDrafts] = useState([]);
  const [editingKeys, setEditingKeys] = useState(() => new Set());
  const [values, setValues] = useState({});
  // صور معدّلة محليًا: url جديد (server url أو blob url) أو null (حذف)
  const [images, setImages] = useState({});

  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [confirmBulk, setConfirmBulk] = useState(false);

  // صور سيرفر قديمة يجب حذفها من التخزين بعد نجاح الحفظ
  const pendingDeletes = useRef([]);

  const itemsRef = useRef(items); itemsRef.current = items;
  const valuesRef = useRef(values); valuesRef.current = values;
  const draftsRef = useRef(drafts); draftsRef.current = drafts;
  const imagesRef = useRef(images); imagesRef.current = images;

  // دايماً string
  const keyOf = (c) => c._draftId ?? String(c.id);

  useEffect(() => {
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const visibleIds = new Set(items.map((c) => c.id).filter(Boolean));
      const next = new Set();
      let changed = false;
      prev.forEach((id) => { if (visibleIds.has(id)) next.add(id); else changed = true; });
      return changed ? next : prev;
    });
  }, [items]);

  const savedItems = useMemo(() => items.filter((c) => c.id), [items]);

  const toggleSelect = useCallback((id, e) => {
    if (e) e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) =>
      prev.size === savedItems.length && savedItems.length > 0
        ? new Set()
        : new Set(savedItems.map((c) => c.id))
    );
  }, [savedItems]);

  const confirmBulkDelete = async () => {
    setBulkDeleting(true);
    const ids = Array.from(selectedIds);
    try {
      for (const id of ids) {
        // نحذف صورة السيرفر تبع المقاول قبل حذف السجل نفسه
        const c = itemsRef.current.find((x) => x.id === id);
        if (c?.image && isServerUrl(c.image)) {
          await deleteFile(c.image).catch(console.error);
        }
        await dispatch(deleteContractor(id)).unwrap();
      }
      await dispatch(fetchContractors());
      setSelectedIds(new Set());
      setConfirmBulk(false);
      onToast?.(`✅ تم حذف ${ids.length} مقاول بنجاح`);
    } catch {
      onToast?.("❌ فشل الحذف الجماعي", "error");
    }
    setBulkDeleting(false);
  };

  const ensureValue = useCallback((c) => {
    const k = keyOf(c);
    setValues((v) => {
      if (v[k]) return v;
      return { ...v, [k]: { ar: c.translations?.ar?.name || "", en: c.translations?.en?.name || "" } };
    });
  }, []);

  const handleEdit = useCallback((c) => {
    ensureValue(c);
    setEditingKeys((s) => new Set(s).add(keyOf(c)));
  }, [ensureValue]);

  // إلغاء: يمسح القيمة ويرجع للأصل
  const handleCancel = useCallback((c) => {
    const k = keyOf(c);
    setEditingKeys((s) => { const n = new Set(s); n.delete(k); return n; });
    setValues((v) => { const nv = { ...v }; delete nv[k]; return nv; });
    setImages((im) => { const ni = { ...im }; delete ni[k]; return ni; });
  }, []);

  // commit: يطلع من editing بس يبقي القيمة للعرض
  const handleCommit = useCallback((c) => {
    const k = keyOf(c);
    setEditingKeys((s) => { const n = new Set(s); n.delete(k); return n; });
  }, []);

  const handleChange = useCallback((c, field, val) => {
    const k = keyOf(c);
    setValues((v) => ({ ...v, [k]: { ...v[k], [field]: val } }));
  }, []);

  // ImagePicker بيرجع url (server url أو blob url) أو "" عند الحذف
  const handleImageChange = useCallback((c, url) => {
    const k = keyOf(c);
    const currentImage = imagesRef.current[k] !== undefined ? imagesRef.current[k] : c.image;
    if (isServerUrl(currentImage) && currentImage !== url) {
      pendingDeletes.current.push(currentImage);
    }
    setImages((im) => ({ ...im, [k]: url || null }));
    ensureValue(c);
  }, [ensureValue]);

  const addDraft = useCallback(() => {
    const draftId = `draft-${Date.now()}`;
    const draft = {
      id: null, _draftId: draftId,
      sort_order: itemsRef.current.length,
      image: null,
      translations: { ar: { name: "" }, en: { name: "" } },
    };
    setDrafts((d) => [draft, ...d]);
    setEditingKeys((s) => new Set(s).add(draftId));
    setValues((v) => ({ ...v, [draftId]: { ar: "", en: "" } }));
  }, []);

  const requestDelete = (contractor) => {
    if (!contractor.id) {
      setDrafts((d) => d.filter((x) => x._draftId !== contractor._draftId));
      setEditingKeys((s) => { const n = new Set(s); n.delete(contractor._draftId); return n; });
      setImages((im) => { const ni = { ...im }; delete ni[contractor._draftId]; return ni; });
      return;
    }
    setConfirmItem(contractor);
  };

  const confirmDelete = async () => {
    if (!confirmItem) return;
    setDeleting(true);
    try {
      if (confirmItem.image && isServerUrl(confirmItem.image)) {
        await deleteFile(confirmItem.image).catch(console.error);
      }
      await dispatch(deleteContractor(confirmItem.id)).unwrap();
      setConfirmItem(null);
      onToast?.("✅ تم حذف المقاول");
    } catch {
      onToast?.("❌ فشل الحذف", "error");
    }
    setDeleting(false);
  };

  // hasChanges بناءً على values مش editingKeys
  const hasChanges = Object.keys(values).length > 0;

  const handleSaveAll = useCallback(async () => {
    const keys = Object.keys(valuesRef.current);
    if (keys.length === 0) return;

    onStateChange?.((prev) => ({ ...prev, saving: true, error: false }));
    setSaving(true);
    try {
      const finalUrls = new Set();

      for (const k of keys) {
        const val = valuesRef.current[k];
        if (!val) continue;
        const trimmedAr = val.ar.trim();
        const trimmedEn = val.en.trim();
         const existing = itemsRef.current.find((c) => String(c.id) === k);
        const draft = draftsRef.current.find((c) => c._draftId === k);

        const hasImageChange = Object.prototype.hasOwnProperty.call(imagesRef.current, k);
        let imageValue = imagesRef.current[k]; // url string | null | undefined

        // ارفعي أي blob محلي للسيرفر قبل الحفظ
        if (hasImageChange && imageValue) {
          imageValue = await uploadLocalUrl(imageValue);
        }
        if (imageValue) finalUrls.add(imageValue);

        const payload = {
          sort_order: existing?.sort_order ?? draft?.sort_order ?? 0,
          translations: { ar: { name: trimmedAr }, en: { name: trimmedEn } },
        };
        if (hasImageChange) payload.image = imageValue;

        if (existing) await dispatch(updateContractor({ id: existing.id, data: payload })).unwrap();
        else if (draft) await dispatch(createContractor(payload)).unwrap();
      }

      // نظّفي أي صور سيرفر قديمة استُبدلت أو حُذفت ولم تعد مستخدمة
      const toDelete = pendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length) await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
      pendingDeletes.current = [];

      setDrafts([]);
      setEditingKeys(new Set());
      setValues({}); // بعد الحفظ الناجح فقط
      setImages({});
      dispatch(fetchContractors());
      onToast?.("✅ تم الحفظ");
      onStateChange?.((prev) => ({ ...prev, hasChanges: false, saving: false, saved: true, error: false }));
      setTimeout(() => onStateChange?.((prev) => ({ ...prev, saved: false })), 3000);
    } catch (e) {
      console.error(e);
      onToast?.("❌ فشل الحفظ — حاول مرة أخرى", "error");
      onStateChange?.((prev) => ({ ...prev, saving: false, error: true }));
    }
    setSaving(false);
  }, [dispatch, onToast, onStateChange]);

  useEffect(() => { onSaveRef?.(handleSaveAll); }, [handleSaveAll, onSaveRef]);
  useEffect(() => { dispatch(fetchContractors()); }, [dispatch]);

  useEffect(() => {
    onBarChange({
      count: items.length, countLabel: "مقاول",
      onAdd: addDraft, addLabel: "إضافة مقاول جديد",
      hasChanges, saving, saved: false, error: false,
      onSave: handleSaveAll,
      onCancel: () => {
        pendingDeletes.current = [];
        setEditingKeys(new Set());
        setValues({});
        setImages({});
      },
      searchValue: search,
      onSearchChange: setSearch,
      sortOrder,
      onSortChange: setSortOrder,
      sortOptions: [
        { value: "newest", label: "الأحدث أولاً" },
        { value: "oldest", label: "الأقدم أولاً" },
      ],
      selectedCount: selectedIds.size,
      onBulkDelete: () => setConfirmBulk(true),
      onClearSelection: () => setSelectedIds(new Set()),
      bulkDeleting,
      bulkDeleteLabel: "حذف المحدد",
    });
    onStateChange?.((prev) => ({ ...prev, hasChanges, saving }));
  }, [items.length, onBarChange, addDraft, hasChanges, saving, handleSaveAll,
      onStateChange, search, sortOrder, selectedIds, bulkDeleting]);

  const allCards = useMemo(() => {
    let list = [...drafts, ...items].map((c, idx) => ({ ...c, __origIndex: idx }));

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => {
        const ar = c.translations?.ar?.name || "";
        const en = c.translations?.en?.name || "";
        return ar.toLowerCase().includes(q) || en.toLowerCase().includes(q);
      });
    }

    list = [...list].sort((a, b) =>
      sortOrder === "oldest" ? a.__origIndex - b.__origIndex : b.__origIndex - a.__origIndex
    );

    return list;
  }, [drafts, items, search, sortOrder]);

  return (
    <>
      <SectionBanner
        variant="contractors"
        icon="🏗️"
        title="المقاولون"
        desc="أدر قائمة المقاولين الذين تتعاون معهم الشركة"
        label="قسم المقاولين"
      />

      <div className="ct-wrapper">
        {[...drafts, ...items].length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🏗️</span>
            <p className="ct-empty-state__text">لا يوجد مقاولون حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة مقاول جديد» لإضافة أول مقاول</p>
          </div>
        ) : allCards.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🔍</span>
            <p className="ct-empty-state__text">لا توجد نتائج مطابقة</p>
            <p className="ct-empty-state__hint">جرّب كلمة بحث مختلفة</p>
          </div>
        ) : (
          <div className="ct-table-container">
            <table className="ct-table">
              <thead>
                <tr className="ct-thead-row">
                  <th className="ct-th ct-th--index">
                    <input
                      type="checkbox"
                      checked={savedItems.length > 0 && selectedIds.size === savedItems.length}
                      onChange={toggleSelectAll}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </th>
                  <th className="ct-th ct-th--index">#</th>
                  <th className="ct-th ct-th--image">الصورة</th>
                  <th className="ct-th">الاسم بالعربي</th>
                  <th className="ct-th">الاسم بالإنجليزي</th>
                  <th className="ct-th ct-th--badge">الحالة</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {allCards.map((c, i) => {
                  const k = keyOf(c);
                  const editing = editingKeys.has(k);
                  const hasImageChange = Object.prototype.hasOwnProperty.call(images, k);
                  const displayedImage = hasImageChange ? images[k] : c.image;
                  const displayed =
                    values[k]
                      ? {
                          ...c,
                          image: displayedImage,
                          translations: { ar: { name: values[k].ar }, en: { name: values[k].en } },
                        }
                      : { ...c, image: displayedImage };
                  return (
                    <ContractorRow
                      key={k}
                      contractor={displayed}
                      index={i}
                      editing={editing}
                      checked={selectedIds.has(c.id)}
                      onCheck={(e) => toggleSelect(c.id, e)}
                      onEdit={handleEdit}
                      onCancel={handleCancel}
                      onCommit={handleCommit}
                      onChange={(_, field, val) => handleChange(c, field, val)}
                      onImageChange={handleImageChange}
                      onRequestDelete={requestDelete}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {confirmItem && (
        <ConfirmDeleteDialog
          itemName={confirmItem.translations?.ar?.name}
          itemType="المقاول"
          loading={deleting}
          onConfirm={confirmDelete}
          onClose={() => setConfirmItem(null)}
        />
      )}

      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} مقاول`}
          itemType="المقاولين المحددين"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}