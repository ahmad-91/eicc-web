import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2 } from "lucide-react";
import { certificationsApi, deleteFile } from "../../../api/siteApi";
import { fetchCertifications, createCertification, updateCertification, deleteCertification, selectCertifications } from "../../../store/certificationsSlice";
import SectionBanner from "../SectionBanner";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { normalizeCertification } from "../utils/normalizers";
import Card from "../forms/Card";
import Field from "../forms/Field";
import ImagePicker from "../pickers/ImagePicker";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";

export default function CertificationsEditor({ onBarChange, onToast, onStateChange, onSaveRef }) {
  const dispatch = useDispatch();
  const items = useSelector(selectCertifications);
  const itemsRef = useRef(items); itemsRef.current = items;

  const [editItem, setEditItem] = useState(null);
  const [originalItem, setOriginalItem] = useState(null);
  const [activeLang, setActiveLang] = useState("ar");
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingItem, setLoadingItem] = useState(false);
  const [confirmItem, setConfirmItem] = useState(null);
  const editItemRef = useRef(editItem); editItemRef.current = editItem;
  const pendingDeletes = useRef([]);

  // ── حذف جماعي ──
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [bulkDeleting, setBulkDeleting] = useState(false);
  const [confirmBulk, setConfirmBulk] = useState(false);

  // ── بحث وترتيب ──
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");

  const addPendingDelete = useCallback((url) => {
    if (isServerUrl(url)) pendingDeletes.current.push(url);
  }, []);

  const handleBack = useCallback(() => {
    pendingDeletes.current = [];
    setEditItem(null);
    setOriginalItem(null);
    setHasChanges(false);
    onStateChange?.((prev) => ({ ...prev, hasChanges: false }));
  }, [onStateChange]);

  const handleCancel = useCallback(() => {
    if (originalItem) {
      setEditItem(normalizeCertification(originalItem));
      setHasChanges(false);
      onStateChange?.((prev) => ({ ...prev, hasChanges: false }));
    }
  }, [originalItem, onStateChange]);

  const handleSave = useCallback(async () => {
    const item = editItemRef.current;
    if (!item) return;

    const arName = item.translations?.ar?.name?.trim();
    const isDuplicate = itemsRef.current.some(
      (c) => c.translations?.ar?.name?.trim() === arName && c.id !== item.id
    );
    if (isDuplicate) { onToast?.("⚠️ يوجد شهادة بنفس الاسم بالفعل", "warn"); return; }

    onStateChange?.((prev) => ({ ...prev, saving: true, error: false }));
    setSaving(true);
    try {
      const [image_ar, image_en] = await Promise.all([
        uploadLocalUrl(item.image_ar),
        uploadLocalUrl(item.image_en),
      ]);

      const payload = { ...item, image_ar, image_en };
      const isNew = !item.id;
      if (isNew) await dispatch(createCertification(payload)).unwrap();
      else await dispatch(updateCertification({ id: item.id, data: payload })).unwrap();

      setHasChanges(false);
      setEditItem(null);
      setOriginalItem(null);
      dispatch(fetchCertifications());

      const finalUrls = new Set([image_ar, image_en].filter(Boolean));
      const toDelete = pendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length > 0)
        await Promise.all(toDelete.map((u) => deleteFile(u).catch((e) => console.error("حذف مؤجل فشل:", e))));
      pendingDeletes.current = [];

      onToast?.(isNew ? "✅ تم إنشاء الشهادة بنجاح" : "✅ تم حفظ الشهادة بنجاح");
      onStateChange?.((prev) => ({ ...prev, hasChanges: false, saving: false, saved: true, error: false }));
      setTimeout(() => onStateChange?.((prev) => ({ ...prev, saved: false })), 3000);
    } catch (e) {
      console.error(e);
      onToast?.("❌ فشل الحفظ — حاول مرة أخرى", "error");
      onStateChange?.((prev) => ({ ...prev, saving: false, error: true }));
    }
    setSaving(false);
  }, [dispatch, onToast, onStateChange]);

  useEffect(() => { onSaveRef?.(handleSave); }, [handleSave, onSaveRef]);

  const requestDeleteCurrent = useCallback(() => {
    const i = editItemRef.current;
    if (i?.id) setConfirmItem({ id: i.id, title: i.translations?.ar?.name });
  }, []);

  const startNew = useCallback(() => {
    pendingDeletes.current = [];
    const fresh = normalizeCertification({
      id: null, slug: "", image_ar: "", image_en: "",
      badge: "", number: "", issue: "", expiry: "", sort_order: itemsRef.current.length,
      translations: {
        ar: { name: "شهادة جديدة", subject: "", body: "" },
        en: { name: "New Certification", subject: "", body: "" },
      },
    });
    setEditItem(fresh);
    setOriginalItem(fresh);
    setHasChanges(true);
    onStateChange?.((prev) => ({ ...prev, hasChanges: true }));
  }, [onStateChange]);

  useEffect(() => {
    if (editItem !== null) {
      onBarChange({
        hasChanges: hasChanges || !editItem.id, saving, saved: false, error: false,
        isNew: !editItem.id, onSave: handleSave, onBack: handleBack,
        onCancel: !editItem.id ? undefined : handleCancel,
        onDelete: editItem.id ? requestDeleteCurrent : undefined,
        backLabel: "العودة لقائمة الشهادات", deleteLabel: "حذف الشهادة",
      });
    } else {
      onBarChange({
        count: items.length,
        countLabel: "شهادة",
        onAdd: startNew,
        addLabel: "إضافة شهادة جديدة",
        selectedCount: selectedIds.size,
        onBulkDelete: () => setConfirmBulk(true),
        onClearSelection: () => setSelectedIds(new Set()),
        bulkDeleting,
        bulkDeleteLabel: "حذف المحدد",
        searchValue: search,
        onSearchChange: setSearch,
        sortOrder,
        onSortChange: setSortOrder,
        sortOptions: [
          { value: "newest", label: "الأحدث أولاً" },
          { value: "oldest", label: "الأقدم أولاً" },
        ],
      });
      onStateChange?.((prev) => ({ ...prev, hasChanges: false }));
    }
  }, [editItem, hasChanges, saving, handleSave, handleBack, handleCancel, requestDeleteCurrent, onBarChange, items.length, startNew, onStateChange, selectedIds, bulkDeleting, search, sortOrder]);

  const openEdit = async (c) => {
    pendingDeletes.current = [];
    setLoadingItem(true);
    setEditItem({ translations: { ar: { name: c.translations?.ar?.name || "..." }, en: {} }, id: c.id || null });
    let full = c;
    if (c.id) { try { full = await certificationsApi.getOne(c.id); } catch { full = c; } }
    const normalized = normalizeCertification(full);
    setEditItem(normalized);
    setOriginalItem(normalized);
    setHasChanges(false);
    setLoadingItem(false);
  };

  const setF = (k, v) => { setEditItem((prev) => ({ ...prev, [k]: v })); setHasChanges(true); };
  const setT = (lang, k, v) => {
    setEditItem((prev) => ({
      ...prev,
      translations: { ...prev.translations, [lang]: { ...prev.translations?.[lang], [k]: v } },
    }));
    setHasChanges(true);
  };

  const requestDelete = (id, title, e) => {
    if (e) e.stopPropagation();
    setConfirmItem({ id, title });
  };

  const confirmDelete = async () => {
    if (!confirmItem) return;
    setSaving(true);
    try {
      await dispatch(deleteCertification(confirmItem.id)).unwrap();
      setConfirmItem(null);
      if (editItem?.id === confirmItem.id) setEditItem(null);
    } catch {}
    setSaving(false);
  };

  // ── حذف جماعي: helpers ──
  const toggleSelect = useCallback((id, e) => {
    if (e) e.stopPropagation();
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) =>
      prev.size === items.length && items.length > 0
        ? new Set()
        : new Set(items.map((c) => c.id))
    );
  }, [items]);

  useEffect(() => {
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const visibleIds = new Set(items.map((c) => c.id));
      let changed = false;
      const next = new Set();
      prev.forEach((id) => {
        if (visibleIds.has(id)) next.add(id);
        else changed = true;
      });
      return changed ? next : prev;
    });
  }, [items]);

  const confirmBulkDelete = async () => {
    setBulkDeleting(true);
    const ids = Array.from(selectedIds);

    try {
      const results = await Promise.allSettled(
        ids.map((id) => dispatch(deleteCertification(id)).unwrap())
      );

      const failed = results.filter((r) => r.status === "rejected").length;
      const succeeded = ids.length - failed;

      if (succeeded > 0) {
        onToast?.(
          failed > 0
            ? `✅ تم حذف ${succeeded} وفشل حذف ${failed}`
            : `✅ تم حذف ${succeeded} شهادة بنجاح`,
          failed > 0 ? "warn" : "success"
        );
      } else {
        onToast?.("❌ فشل حذف الشهادات المختارة", "error");
      }

      dispatch(fetchCertifications());
    } catch (e) {
      console.error(e);
      onToast?.("❌ حدث خطأ أثناء الحذف الجماعي", "error");
    } finally {
      setSelectedIds(new Set());
      setConfirmBulk(false);
      setBulkDeleting(false);
    }
  };

  // ── فلترة وترتيب القائمة المعروضة ──
  const displayedItems = useMemo(() => {
    let list = items.map((c, idx) => ({ ...c, __origIndex: idx }));

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((c) => {
        const ar = c.translations?.ar || {};
        const en = c.translations?.en || {};
        return (
          ar.name?.toLowerCase().includes(q) ||
          en.name?.toLowerCase().includes(q) ||
          ar.subject?.toLowerCase().includes(q) ||
          c.number?.toLowerCase().includes(q) ||
          c.badge?.toLowerCase().includes(q)
        );
      });
    }

    list = [...list].sort((a, b) => {
      if (sortOrder === "oldest") return a.__origIndex - b.__origIndex;
      return b.__origIndex - a.__origIndex;
    });

    return list;
  }, [items, search, sortOrder]);

  const LangTabs = () => (
    <div className="adm-lang-tabs" style={{ margin: 0, background: "transparent", padding: 0 }}>
      <button type="button" className={`adm-lang-tab ${activeLang === "ar" ? "active" : ""}`} onClick={() => setActiveLang("ar")}>العربية</button>
      <button type="button" className={`adm-lang-tab ${activeLang === "en" ? "active" : ""}`} onClick={() => setActiveLang("en")}>English</button>
    </div>
  );

  /* ─── Detail / Edit view ───────────────────────── */
  if (editItem !== null) {
    if (loadingItem) return (
      <div style={{ textAlign: "center", padding: 60, color: "var(--blue)", fontWeight: 700 }}>
        <div className="adm-loading-spinner" style={{ margin: "0 auto 14px" }} />
        جاري التحميل...
      </div>
    );

    const t = editItem.translations?.[activeLang] || {};
    const dir = activeLang === "ar" ? "rtl" : "ltr";

    return (
      <div>
        <Card title={`${editItem.id ? "تعديل" : "شهادة جديدة"}: ${editItem.translations?.ar?.name}`} icon="🏆">
                   <div className="adm-grid-2">

          <ImagePicker label="صورة الشهادة (عربي)" value={editItem.image_ar}
            onChange={(v) => setF("image_ar", v)} onRemove={addPendingDelete} />
          <ImagePicker label="صورة الشهادة (إنجليزي)" value={editItem.image_en}
            onChange={(v) => setF("image_en", v)} onRemove={addPendingDelete} />
           </div>
        </Card>
        <Card title={`${editItem.id ? "تعديل" : "شهادة جديدة"}: ${editItem.translations?.ar?.name}`} icon="🏆">
           <div className="adm-grid-2">
            <Field label="الشارة" value={editItem.badge ?? ""} onChange={(v) => setF("badge", v)} placeholder="ISO" dir="ltr" />
            <Field label="الرقم" value={editItem.number ?? ""} onChange={(v) => setF("number", v)} dir="ltr" />
            <Field label="تاريخ الإصدار" value={editItem.issue ?? ""} onChange={(v) => setF("issue", v)} placeholder="2025-01-01" dir="ltr" />
            <Field label="تاريخ الانتهاء" value={editItem.expiry ?? ""} onChange={(v) => setF("expiry", v)} placeholder="2028-01-01" dir="ltr" />
          </div>
        </Card>

        <Card title="المحتوى" icon="📝" tabs={<LangTabs />}>
          <Field label={activeLang === "ar" ? "اسم الشهادة" : "Certification Name"}
            value={t.name ?? ""} onChange={(v) => setT(activeLang, "name", v)} dir={dir} />
          <Field label={activeLang === "ar" ? "الموضوع" : "Subject"}
            value={t.subject ?? ""} onChange={(v) => setT(activeLang, "subject", v)} dir={dir} />
          <Field label={activeLang === "ar" ? "الجهة المانحة" : "Issuing Body"}
            value={t.body ?? ""} onChange={(v) => setT(activeLang, "body", v)} dir={dir} />
        </Card>

        {confirmItem && (
          <ConfirmDeleteDialog itemName={confirmItem.title} itemType="الشهادة"
            loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
        )}
      </div>
    );
  }

  /* ─── List view (table) ─────────────────────────────────────── */
  return (
    <>
      <SectionBanner variant="certifications" icon="🏆" title="الشهادات"
        desc="أدر شهادات الأيزو والتراخيص الرسمية للشركة" label="قسم الشهادات" />

      <div className="ct-wrapper">
        {items.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🏆</span>
            <p className="ct-empty-state__text">لا توجد شهادات حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة شهادة جديدة» للبدء</p>
          </div>
        ) : displayedItems.length === 0 ? (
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
                      checked={items.length > 0 && selectedIds.size === items.length}
                      onChange={toggleSelectAll}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </th>
                  <th className="ct-th ct-th--index">#</th>
                  <th className="ct-th ct-th--thumb" style={{ width: 56 }}></th>
                  <th className="ct-th">الاسم</th>
                  <th className="ct-th ct-th--badge">الشارة</th>
                  <th className="ct-th" style={{ width: 90 }}>الانتهاء</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {displayedItems.map((c, i) => {
                  const ar = c.translations?.ar || {};
                  const isChecked = selectedIds.has(c.id);

                  return (
                    <tr
                      key={c.id ?? i}
                      className="ct-row ct-row--clickable"
                      onClick={() => openEdit(c)}
                    >
                      <td className="ct-td ct-td--index" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => toggleSelect(c.id, e)}
                        />
                      </td>

                      <td className="ct-td ct-td--index">{i + 1}</td>

                      <td className="ct-td" style={{ width: 56, padding: "8px 8px 8px 0" }}>
                        <div className="pt-thumb">
                          {c.image_ar
                            ? <img src={c.image_ar} alt="" loading="lazy" />
                            : <span>🏆</span>
                          }
                        </div>
                      </td>

                      <td className="ct-td">
                        <span className="pt-title" dir="rtl">
                          {ar.name || <span className="ct-empty">بدون اسم</span>}
                        </span>
                        {c.number && (
                          <span className="pt-sub" dir="ltr">{c.number}</span>
                        )}
                      </td>

                      <td className="ct-td ct-td--badge">
                        {c.badge
                          ? <span className="ct-badge ct-badge--active">{c.badge}</span>
                          : <span className="ct-badge ct-badge--new">—</span>
                        }
                      </td>

                      <td className="ct-td" style={{ width: 90 }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--text2)", fontWeight: 600 }}>
                          {c.expiry || "—"}
                        </span>
                      </td>

                      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
                        <div className="ct-actions">
                          <button
                            type="button"
                            className="ct-action-btn ct-action-btn--edit"
                            onClick={() => openEdit(c)}
                            title="تعديل"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            type="button"
                            className="ct-action-btn ct-action-btn--delete"
                            onClick={(e) => requestDelete(c.id, ar.name, e)}
                            title="حذف"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {confirmItem && (
        <ConfirmDeleteDialog itemName={confirmItem.title} itemType="الشهادة"
          loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
      )}
      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} شهادة`}
          itemType="الشهادات المحددة"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}