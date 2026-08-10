import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2 } from "lucide-react";
import { projectsApi, deleteFile } from "../../../api/siteApi";
import { fetchProjects, createProject, updateProject, deleteProject, selectProjects } from "../../../store/projectsSlice";
import SectionBanner from "../SectionBanner";
import { isServerUrl, uploadLocalUrl, uploadLocalBatch } from "../utils/fileHandling";
import { normalizeProject } from "../utils/normalizers";
import Card from "../forms/Card";
import Field from "../forms/Field";
import ImagePicker from "../pickers/ImagePicker";
import GalleryPicker from "../pickers/GalleryPicker";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";

export default function ProjectsEditor({ onBarChange, onToast, onStateChange, onSaveRef }) {
  const dispatch = useDispatch();
  const items = useSelector(selectProjects);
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
      setEditItem(normalizeProject(originalItem));
      setHasChanges(false);
      onStateChange?.((prev) => ({ ...prev, hasChanges: false }));
    }
  }, [originalItem, onStateChange]);

  const handleSave = useCallback(async () => {
    const item = editItemRef.current;
    if (!item) return;

    const arTitle = item.translations?.ar?.title?.trim();
    const isDuplicate = itemsRef.current.some(
      (p) => p.translations?.ar?.title?.trim() === arTitle && p.id !== item.id
    );
    if (isDuplicate) { onToast?.("⚠️ يوجد مشروع بنفس الاسم بالفعل", "warn"); return; }

    onStateChange?.((prev) => ({ ...prev, saving: true, error: false }));
    setSaving(true);
    try {
      const [image, gallery] = await Promise.all([
        uploadLocalUrl(item.image),
        uploadLocalBatch(item.gallery),
      ]);

      const payload = { ...item, image, gallery };
      const isNew = !item.id;
      if (isNew) await dispatch(createProject(payload)).unwrap();
      else await dispatch(updateProject({ id: item.id, data: payload })).unwrap();

      setHasChanges(false);
      setEditItem(null);
      setOriginalItem(null);
      dispatch(fetchProjects());

      const finalUrls = new Set([image, ...(gallery || [])].filter(Boolean));
      const toDelete = pendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length > 0)
        await Promise.all(toDelete.map((u) => deleteFile(u).catch((e) => console.error("حذف مؤجل فشل:", e))));
      pendingDeletes.current = [];

      onToast?.(isNew ? "✅ تم إنشاء المشروع بنجاح" : "✅ تم حفظ المشروع بنجاح");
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
    if (i?.id) setConfirmItem({ id: i.id, title: i.translations?.ar?.title });
  }, []);

  const startNew = useCallback(() => {
    pendingDeletes.current = [];
    const fresh = normalizeProject({
      id: null, image: "", gallery: [],
      translations: {
        ar: { title: "مشروع جديد", description: "", status: "", duration: "", location: "", date: "", client: "" },
        en: { title: "New Project",  description: "", status: "", duration: "", location: "", date: "", client: "" },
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
        backLabel: "العودة لقائمة المشاريع", deleteLabel: "حذف المشروع",
      });
    } else {
      onBarChange({
        count: items.length,
        countLabel: "مشروع",
        onAdd: startNew,
        addLabel: "إضافة مشروع جديد",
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

  const openEdit = async (p) => {
    pendingDeletes.current = [];
    setLoadingItem(true);
    setEditItem({ translations: { ar: { title: p.translations?.ar?.title || "..." }, en: {} }, id: p.id || null });
    let full = p;
    if (p.id) { try { full = await projectsApi.getOne(p.id); } catch { full = p; } }
    const normalized = normalizeProject(full);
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
      await dispatch(deleteProject(confirmItem.id)).unwrap();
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
        : new Set(items.map((p) => p.id))
    );
  }, [items]);

  useEffect(() => {
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const visibleIds = new Set(items.map((p) => p.id));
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
        ids.map((id) => dispatch(deleteProject(id)).unwrap())
      );

      const failed = results.filter((r) => r.status === "rejected").length;
      const succeeded = ids.length - failed;

      if (succeeded > 0) {
        onToast?.(
          failed > 0
            ? `✅ تم حذف ${succeeded} وفشل حذف ${failed}`
            : `✅ تم حذف ${succeeded} مشروع بنجاح`,
          failed > 0 ? "warn" : "success"
        );
      } else {
        onToast?.("❌ فشل حذف المشاريع المختارة", "error");
      }

      dispatch(fetchProjects());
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
    let list = items.map((p, idx) => ({ ...p, __origIndex: idx }));

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => {
        const ar = p.translations?.ar || {};
        const en = p.translations?.en || {};
        return (
          ar.title?.toLowerCase().includes(q) ||
          en.title?.toLowerCase().includes(q) ||
          ar.location?.toLowerCase().includes(q) ||
          ar.client?.toLowerCase().includes(q) ||
          ar.status?.toLowerCase().includes(q)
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
        <Card title={`${editItem.id ? "تعديل" : "مشروع جديد"}: ${editItem.translations?.ar?.title}`} icon="🏗️">
          <ImagePicker label="صورة المشروع" value={editItem.image}
            onChange={(v) => setF("image", v)} onRemove={addPendingDelete} />
          <Field label="القيمة" value={editItem.value ?? ""} onChange={(v) => setF("value", v)} placeholder="مثال: 5M SAR" />
        </Card>

        <Card title="المحتوى" icon="📝" tabs={<LangTabs />}>
          <Field label={activeLang === "ar" ? "عنوان المشروع" : "Project Title"}
            value={t.title ?? ""} onChange={(v) => setT(activeLang, "title", v)} dir={dir} />
          <Field label={activeLang === "ar" ? "الوصف" : "Description"}
            value={t.description ?? ""} onChange={(v) => setT(activeLang, "description", v)} dir={dir} />
          <div className="adm-grid-2">
            <Field label={activeLang === "ar" ? "الحالة" : "Status"}
              value={t.status ?? ""} onChange={(v) => setT(activeLang, "status", v)} dir={dir} placeholder={activeLang === "ar" ? "مكتمل" : "Completed"} />
            <Field label={activeLang === "ar" ? "المدة" : "Duration"}
              value={t.duration ?? ""} onChange={(v) => setT(activeLang, "duration", v)} dir={dir} placeholder={activeLang === "ar" ? "18 شهر" : "18 months"} />
            <Field label={activeLang === "ar" ? "الموقع" : "Location"}
              value={t.location ?? ""} onChange={(v) => setT(activeLang, "location", v)} dir={dir} placeholder={activeLang === "ar" ? "الرياض" : "Riyadh"} />
            <Field label={activeLang === "ar" ? "التاريخ" : "Date"}
              value={t.date ?? ""} onChange={(v) => setT(activeLang, "date", v)} dir={dir} placeholder="2023" />
            <Field label={activeLang === "ar" ? "العميل" : "Client"}
              value={t.client ?? ""} onChange={(v) => setT(activeLang, "client", v)} dir={dir} />
          </div>
        </Card>

        <Card title="معرض الصور" icon="🗂️">
          <GalleryPicker
            label="صور إضافية"
            items={editItem.gallery || []}
            onChange={(v) => setF("gallery", v)}
            onRemove={addPendingDelete}
          />
        </Card>

        {confirmItem && (
          <ConfirmDeleteDialog itemName={confirmItem.title} itemType="المشروع"
            loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
        )}
      </div>
    );
  }

  /* ─── List view (table) ─────────────────────────────────────── */
  return (
    <>
      <SectionBanner variant="projects" icon="🏗️" title="المشاريع"
        desc="أدر معرض المشاريع المنجزة وأضف صوراً وتفاصيل لكل مشروع" label="قسم المشاريع" />

      <div className="ct-wrapper">
        {items.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🏗️</span>
            <p className="ct-empty-state__text">لا توجد مشاريع حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة مشروع جديد» للبدء</p>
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
                  <th className="ct-th">العنوان</th>
                  <th className="ct-th ct-th--badge">الحالة</th>
                  <th className="ct-th" style={{ width: 90 }}>التاريخ</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {displayedItems.map((p, i) => {
                  const ar = p.translations?.ar || {};
                  const hasStatus = !!ar.status;
                  const isChecked = selectedIds.has(p.id);

                  return (
                    <tr
                      key={p.id ?? i}
                      className="ct-row ct-row--clickable"
                      onClick={() => openEdit(p)}
                    >
                      <td className="ct-td ct-td--index" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => toggleSelect(p.id, e)}
                        />
                      </td>

                      <td className="ct-td ct-td--index">{i + 1}</td>

                      <td className="ct-td" style={{ width: 56, padding: "8px 8px 8px 0" }}>
                        <div className="pt-thumb">
                          {p.image
                            ? <img src={p.image} alt="" loading="lazy" />
                            : <span>🏗️</span>
                          }
                        </div>
                      </td>

                      <td className="ct-td">
                        <span className="pt-title" dir="rtl">
                          {ar.title || <span className="ct-empty">بدون عنوان</span>}
                        </span>
                        {ar.location && (
                          <span className="pt-sub" dir="rtl">{ar.location}</span>
                        )}
                      </td>

                      <td className="ct-td ct-td--badge">
                        {hasStatus
                          ? <span className="ct-badge ct-badge--active">{ar.status}</span>
                          : <span className="ct-badge ct-badge--new">—</span>
                        }
                      </td>

                      <td className="ct-td" style={{ width: 90 }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--text2)", fontWeight: 600 }}>
                          {ar.date || "—"}
                        </span>
                      </td>

                      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
                        <div className="ct-actions">
                          <button
                            type="button"
                            className="ct-action-btn ct-action-btn--edit"
                            onClick={() => openEdit(p)}
                            title="تعديل"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            type="button"
                            className="ct-action-btn ct-action-btn--delete"
                            onClick={(e) => requestDelete(p.id, ar.title, e)}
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
        <ConfirmDeleteDialog itemName={confirmItem.title} itemType="المشروع"
          loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
      )}
      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} مشروع`}
          itemType="المشاريع المحددة"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}