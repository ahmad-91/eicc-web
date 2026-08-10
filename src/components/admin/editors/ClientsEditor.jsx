import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2, X } from "lucide-react";
import { fetchClients, createClient, updateClient, deleteClient, selectClients } from "../../../store/clientsSlice";
import SectionBanner from "../SectionBanner";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";
import ImagePicker from "../pickers/ImagePicker";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { deleteFile } from "../../../api/siteApi";

function ClientRow({ client, index, editing, onEdit, onCancel, onChange, onImageChange, onRequestDelete, checked, onCheck, onCommit }) {
  const ar = client.translations?.ar?.name || "";
  const en = client.translations?.en?.name || "";
  const isDraft = !client.id;
  const rowRef = useRef(null);

  const handleBlur = (e) => {
    if (rowRef.current && rowRef.current.contains(e.relatedTarget)) return;
    if (editing) onCommit(client);
  };
  const handleRowClick = () => {
    if (!editing) onEdit(client);
  };

  return (
    <tr
      ref={rowRef}
      onBlur={handleBlur}
      className={`ct-row${editing ? " ct-row--editing" : ""}${isDraft ? " ct-row--draft" : ""}`}
      onClick={handleRowClick}
    >
      <td className="ct-td ct-td--index" onClick={() => onEdit(client)}>
        {client.id && (
          <input type="checkbox" checked={checked} onChange={onCheck} />
        )}
      </td>
      <td className="ct-td ct-td--index">{index + 1}</td>
      <td className="ct-td ct-td--image" onClick={(e) => e.stopPropagation()}>
        <ImagePicker
          compact
          value={client.image}
          onChange={(url) => onImageChange(client, url)}
        />
      </td>
      <td className="ct-td">
        {editing ? (
          <input value={ar} placeholder="اسم العميل" dir="rtl" autoFocus
            onChange={(e) => onChange(client, "ar", e.target.value)}
            className="adm-input ct-input" />
        ) : (
          <span dir="rtl" className="ct-text">{ar || <span className="ct-empty">—</span>}</span>
        )}
      </td>
      <td className="ct-td">
        {editing ? (
          <input value={en} placeholder="Client name" dir="ltr"
            onChange={(e) => onChange(client, "en", e.target.value)}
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
      <td className="ct-td ct-td--actions">
        <div className="ct-actions">
          {editing ? (
            client.id && (
              <button type="button" className="ct-action-btn ct-action-btn--cancel"
                onClick={() => onCancel(client)} title="إلغاء التعديل">
                <X size={13} /><span>إلغاء</span>
              </button>
            )
          ) : (
            <button type="button" className="ct-action-btn ct-action-btn--edit"
              onClick={() => onEdit(client)} title="تعديل">
              <Edit3 size={13} />
            </button>
          )}
          <button type="button" className="ct-action-btn ct-action-btn--delete"
            onClick={() => onRequestDelete(client)} title="حذف">
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function ClientsEditor({ onBarChange, onToast, onHeroBarChange, onStateChange, onSaveRef }) {
  const dispatch = useDispatch();
  const items = useSelector(selectClients);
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

  // صور سيرفر قديمة يجب حذفها من التخزين بعد نجاح الحفظ (متل heroPendingDeletes)
  const pendingDeletes = useRef([]);

  const itemsRef = useRef(items); itemsRef.current = items;
  const valuesRef = useRef(values); valuesRef.current = values;
  const editingKeysRef = useRef(editingKeys); editingKeysRef.current = editingKeys;
  const draftsRef = useRef(drafts); draftsRef.current = drafts;
  const imagesRef = useRef(images); imagesRef.current = images;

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
        // نحذف صورة السيرفر تبع العميل قبل حذف السجل نفسه
        const c = itemsRef.current.find((x) => x.id === id);
        if (c?.image && isServerUrl(c.image)) {
          await deleteFile(c.image).catch(console.error);
        }
        await dispatch(deleteClient(id)).unwrap();
      }
      await dispatch(fetchClients());
      setSelectedIds(new Set());
      setConfirmBulk(false);
      onToast?.(`✅ تم حذف ${ids.length} عميل بنجاح`);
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

  // commit: يطلع من وضع التعديل فقط، يبقي القيمة المعدّلة للعرض
  const handleCommit = useCallback((c) => {
    const k = keyOf(c);
    setEditingKeys((s) => { const n = new Set(s); n.delete(k); return n; });
    // لا نمسح values[k] ولا images[k] — تبقى للعرض حتى بعد الحفظ
  }, []);

  const handleChange = useCallback((c, field, val) => {
    const k = keyOf(c);
    setValues((v) => ({ ...v, [k]: { ...v[k], [field]: val } }));
  }, []);

  // ImagePicker بيرجع url (server url أو blob url) أو "" عند الحذف
  const handleImageChange = useCallback((c, url) => {
    const k = keyOf(c);

    // إذا كانت الصورة الحالية (قبل التعديل) مرفوعة على السيرفر، وعم نستبدلها أو نحذفها
    // نسجّلها كمرشحة للحذف بعد نجاح الحفظ
    const currentImage = imagesRef.current[k] !== undefined ? imagesRef.current[k] : c.image;
    if (isServerUrl(currentImage) && currentImage !== url) {
      pendingDeletes.current.push(currentImage);
    }

    setImages((im) => ({ ...im, [k]: url || null }));
    // نضمن وجود سطر بـ values حتى يعتبر hasChanges = true ويظهر زر الحفظ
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

  const requestDelete = (client) => {
    if (!client.id) {
      setDrafts((d) => d.filter((x) => x._draftId !== client._draftId));
      setEditingKeys((s) => { const n = new Set(s); n.delete(client._draftId); return n; });
      setImages((im) => { const ni = { ...im }; delete ni[client._draftId]; return ni; });
      return;
    }
    setConfirmItem(client);
  };

  const confirmDelete = async () => {
    if (!confirmItem) return;
    setDeleting(true);
    try {
      if (confirmItem.image && isServerUrl(confirmItem.image)) {
        await deleteFile(confirmItem.image).catch(console.error);
      }
      await dispatch(deleteClient(confirmItem.id)).unwrap();
      setConfirmItem(null);
      onToast?.("✅ تم حذف العميل");
    } catch {
      onToast?.("❌ فشل الحذف", "error");
    }
    setDeleting(false);
  };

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

        // ارفعي أي blob محلي للسيرفر قبل الحفظ، تمامًا متل الـ Hero
        if (hasImageChange && imageValue) {
          imageValue = await uploadLocalUrl(imageValue);
        }
        if (imageValue) finalUrls.add(imageValue);

        const payload = {
          sort_order: existing?.sort_order ?? draft?.sort_order ?? 0,
          translations: { ar: { name: trimmedAr }, en: { name: trimmedEn } },
        };
        if (hasImageChange) payload.image = imageValue;

        if (existing) await dispatch(updateClient({ id: existing.id, data: payload })).unwrap();
        else if (draft) await dispatch(createClient(payload)).unwrap();
      }

      // نظّفي أي صور سيرفر قديمة استُبدلت أو حُذفت ولم تعد مستخدمة
      const toDelete = pendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length) await Promise.all(toDelete.map((u) => deleteFile(u).catch(console.error)));
      pendingDeletes.current = [];

      setDrafts([]);
      setEditingKeys(new Set());
      setValues({});
      setImages({});
      dispatch(fetchClients());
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
  useEffect(() => { dispatch(fetchClients()); }, [dispatch]);

  useEffect(() => {
    const barProps = {
      count: items.length, countLabel: "عميل",
      onAdd: addDraft, addLabel: "إضافة عميل جديد",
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
    };
    onBarChange(barProps);
    onHeroBarChange?.(barProps);
    onStateChange?.((prev) => ({ ...prev, hasChanges, saving }));
  }, [items.length, onBarChange, onHeroBarChange, addDraft, hasChanges, saving, handleSaveAll, onStateChange, search, sortOrder, selectedIds, bulkDeleting]);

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
        variant="clients"
        icon="🤝"
        title="العملاء"
        desc="أدر قائمة العملاء الذين تتعاون معهم الشركة"
        label="قسم العملاء"
      />

      <div className="ct-wrapper">
        {[...drafts, ...items].length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🤝</span>
            <p className="ct-empty-state__text">لا يوجد عملاء حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة عميل جديد» لإضافة أول عميل</p>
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
                    <ClientRow
                      key={k}
                      client={displayed}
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
          itemType="العميل"
          loading={deleting}
          onConfirm={confirmDelete}
          onClose={() => setConfirmItem(null)}
        />
      )}

      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} عميل`}
          itemType="العملاء المحددين"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}