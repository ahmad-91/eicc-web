import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2, User } from "lucide-react";
import { deleteFile } from "../../../api/siteApi";
import {
  fetchTeam,
  storeOrUpdateMember,
  destroyMember,
  selectTeamMembers,
} from "../../../store/teamSlice";
import SectionBanner from "../SectionBanner";
import { isServerUrl, uploadLocalUrl } from "../utils/fileHandling";
import { normalizeTeamMember } from "../utils/normalizers";
import Card from "../forms/Card";
import Field from "../forms/Field";
import ImagePicker from "../pickers/ImagePicker";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";

const TYPE_LABEL = { staff: "فريق العمل", partner: "شريك" };

export default function TeamMembersEditor({ onBarChange, onToast }) {
  const dispatch = useDispatch();
  const items = useSelector(selectTeamMembers);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const [editItem, setEditItem] = useState(null);
  const [activeLang, setActiveLang] = useState("ar");
  const [hasChanges, setHasChanges] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmItem, setConfirmItem] = useState(null);
  const editItemRef = useRef(editItem);
  editItemRef.current = editItem;
  const pendingDeletes = useRef([]);
  const originalItemRef = useRef(null);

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
    setHasChanges(false);
  }, []);

  const handleCancelEdit = useCallback(() => {
    if (originalItemRef.current) {
      setEditItem(originalItemRef.current);
      setHasChanges(false);
    }
  }, []);

  const handleSave = useCallback(async () => {
    const item = editItemRef.current;
    if (!item) return;

    const arName = item.translations?.ar?.name?.trim();
    const isDuplicate = itemsRef.current.some(
      (m) => m.translations?.ar?.name?.trim() === arName && m.id !== item.id
    );
    if (isDuplicate) {
      onToast?.("⚠️ يوجد عضو بنفس الاسم بالفعل", "warn");
      return;
    }

    setSaving(true);
    try {
      const photo = await uploadLocalUrl(item.photo);
      const payload = {
        photo,
        type: item.type,
        sort_order: item.sort_order,
        translations: item.translations,
      };
      const isNew = !item.id;
      await dispatch(storeOrUpdateMember({ id: item.id || null, data: payload })).unwrap();

      setHasChanges(false);
      setEditItem(null);
      dispatch(fetchTeam());

      const finalUrls = new Set([photo].filter(Boolean));
      const toDelete = pendingDeletes.current.filter((u) => !finalUrls.has(u));
      if (toDelete.length > 0)
        await Promise.all(toDelete.map((u) => deleteFile(u).catch((e) => console.error("حذف مؤجل فشل:", e))));
      pendingDeletes.current = [];
      onToast?.(isNew ? "✅ تم إضافة العضو بنجاح" : "✅ تم حفظ العضو بنجاح");
    } catch (e) {
      console.error(e);
      onToast?.("❌ فشل الحفظ — حاول مرة أخرى", "error");
    }
    setSaving(false);
  }, [dispatch, onToast]);

  const requestDeleteCurrent = useCallback(() => {
    const i = editItemRef.current;
    if (i?.id) setConfirmItem({ id: i.id, title: i.translations?.ar?.name });
  }, []);

  const startNew = useCallback(() => {
    pendingDeletes.current = [];
    const fresh = normalizeTeamMember({
      id: null,
      photo: "",
      type: "staff",
      translations: {
        ar: { name: "عضو جديد", country: "", role: "" },
        en: { name: "New Member", country: "", role: "" },
      },
    });
    originalItemRef.current = fresh;
    setEditItem(fresh);
    setHasChanges(true);
  }, []);

  useEffect(() => {
    if (editItem !== null) {
      onBarChange({
        hasChanges: hasChanges || !editItem.id,
        saving,
        saved: false,
        error: false,
        isNew: !editItem.id,
        onSave: handleSave,
        onBack: handleBack,
        onCancel: editItem.id ? handleCancelEdit : undefined,
        onDelete: editItem.id ? requestDeleteCurrent : undefined,
        backLabel: "العودة لقائمة الفريق",
        deleteLabel: "حذف العضو",
      });
    } else {
      onBarChange({
        count: items.length,
        countLabel: "عضو",
        onAdd: startNew,
        addLabel: "إضافة عضو جديد",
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
          { value: "name_az", label: "الاسم أ–ي" },
        ],
      });
    }
  }, [editItem, hasChanges, saving, handleSave, handleBack, handleCancelEdit, requestDeleteCurrent, onBarChange, items.length, startNew, selectedIds, bulkDeleting, search, sortOrder]);

  const openEdit = (m) => {
    pendingDeletes.current = [];
    const normalized = normalizeTeamMember(m);
    originalItemRef.current = normalized;
    setEditItem(normalized);
    setHasChanges(false);
  };

  const setF = (k, v) => {
    setEditItem((prev) => ({ ...prev, [k]: v }));
    setHasChanges(true);
  };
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
      await dispatch(destroyMember(confirmItem.id)).unwrap();
      setConfirmItem(null);
      if (editItem?.id === confirmItem.id) setEditItem(null);
      dispatch(fetchTeam());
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
        : new Set(items.map((m) => m.id))
    );
  }, [items]);

  // نظّف التحديد من أي id ما عاد موجود
  useEffect(() => {
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const visibleIds = new Set(items.map((m) => m.id));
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
        ids.map((id) => dispatch(destroyMember(id)).unwrap())
      );
      const failed = results.filter((r) => r.status === "rejected").length;
      const succeeded = ids.length - failed;

      if (succeeded > 0) {
        onToast?.(
          failed > 0
            ? `✅ تم حذف ${succeeded} وفشل حذف ${failed}`
            : `✅ تم حذف ${succeeded} عضو بنجاح`,
          failed > 0 ? "warn" : "success"
        );
      } else {
        onToast?.("❌ فشل حذف الأعضاء المختارين", "error");
      }
      dispatch(fetchTeam());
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
    let list = items.map((m, idx) => ({ ...m, __origIndex: idx }));

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((m) => {
        const ar = m.translations?.ar || {};
        const en = m.translations?.en || {};
        return (
          ar.name?.toLowerCase().includes(q) ||
          en.name?.toLowerCase().includes(q) ||
          ar.role?.toLowerCase().includes(q) ||
          ar.country?.toLowerCase().includes(q) ||
          m.type?.toLowerCase().includes(q)
        );
      });
    }

    list = [...list].sort((a, b) => {
      if (sortOrder === "oldest") return a.__origIndex - b.__origIndex;
      if (sortOrder === "name_az") {
        const na = a.translations?.ar?.name || "";
        const nb = b.translations?.ar?.name || "";
        return na.localeCompare(nb, "ar");
      }
      return b.__origIndex - a.__origIndex; // newest first
    });

    return list;
  }, [items, search, sortOrder]);

  const LangTabs = () => (
    <div className="adm-lang-tabs" style={{ margin: 0, background: "transparent", padding: 0 }}>
      <button type="button" className={`adm-lang-tab ${activeLang === "ar" ? "active" : ""}`} onClick={() => setActiveLang("ar")}>العربية</button>
      <button type="button" className={`adm-lang-tab ${activeLang === "en" ? "active" : ""}`} onClick={() => setActiveLang("en")}>English</button>
    </div>
  );

  // ── Edit view ──
  if (editItem !== null) {
    const t = editItem.translations?.[activeLang] || {};
    const dir = activeLang === "ar" ? "rtl" : "ltr";

    return (
      <div>
        <Card title={`${editItem.id ? "تعديل" : "عضو جديد"}: ${editItem.translations?.ar?.name}`} icon="👤">
          <ImagePicker label="صورة العضو" value={editItem.photo} onChange={(v) => setF("photo", v)} onRemove={addPendingDelete} height={180} />
          <div className="adm-field">
            <label className="adm-label">النوع</label>
            <select value={editItem.type} onChange={(e) => setF("type", e.target.value)} className="adm-input">
              <option value="staff">فريق العمل</option>
              <option value="partner">شريك</option>
            </select>
          </div>
        </Card>

        <Card title="المحتوى" icon="📝" tabs={<LangTabs />}>
          <Field label={activeLang === "ar" ? "الاسم" : "Name"}
            value={t.name ?? ""} onChange={(v) => setT(activeLang, "name", v)} dir={dir} />
          <div className="adm-grid-2">
            <Field label={activeLang === "ar" ? "الدولة" : "Country"}
              value={t.country ?? ""} onChange={(v) => setT(activeLang, "country", v)} dir={dir} />
            <Field label={activeLang === "ar" ? "المنصب" : "Role"}
              value={t.role ?? ""} onChange={(v) => setT(activeLang, "role", v)} dir={dir} />
          </div>
        </Card>

        {confirmItem && (
          <ConfirmDeleteDialog itemName={confirmItem.title} itemType="العضو"
            loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
        )}
      </div>
    );
  }

  // ── List view ──
  return (
    <>
      <SectionBanner variant="team" icon="👥" title="أعضاء الفريق"
        desc="أدر أعضاء الفريق والشركاء وبياناتهم" label="قسم الفريق" />

      <div className="ct-wrapper">
        {items.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">👥</span>
            <p className="ct-empty-state__text">لا يوجد أعضاء حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة عضو جديد» للبدء</p>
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
                  <th className="ct-th" style={{ width: 56 }}></th>
                  <th className="ct-th">الاسم</th>
                  <th className="ct-th">المنصب</th>
                  <th className="ct-th ct-th--badge">النوع</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {displayedItems.map((m, i) => {
                  const ar = m.translations?.ar || {};
                  const isChecked = selectedIds.has(m.id);
                  return (
                    <tr key={m.id ?? i} className="ct-row ct-row--clickable" onClick={() => openEdit(m)}>
                      {/* Checkbox */}
                      <td className="ct-td ct-td--index" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => toggleSelect(m.id, e)}
                        />
                      </td>

                      {/* Index */}
                      <td className="ct-td ct-td--index">{i + 1}</td>

                      {/* Thumbnail */}
                      <td className="ct-td" style={{ width: 56, padding: "8px 8px 8px 0" }}>
                        <div className="pt-thumb">
                          {m.photo
                            ? <img src={m.photo} alt="" loading="lazy" />
                            : <User size={18} style={{ opacity: 0.35, color: "var(--blue)" }} />
                          }
                        </div>
                      </td>

                      {/* Name + country */}
                      <td className="ct-td">
                        <span className="pt-title" dir="rtl">{ar.name || <span className="ct-empty">بدون اسم</span>}</span>
                        {ar.country && <span className="pt-sub" dir="rtl">{ar.country}</span>}
                      </td>

                      {/* Role */}
                      <td className="ct-td">
                        <span style={{ fontSize: "0.82rem", color: "var(--text2)", fontWeight: 500 }} dir="rtl">
                          {ar.role || <span className="ct-empty">—</span>}
                        </span>
                      </td>

                      {/* Type badge */}
                      <td className="ct-td ct-td--badge">
                        <span className={`ct-badge ${m.type === "partner" ? "ct-badge--new" : "ct-badge--active"}`}>
                          {TYPE_LABEL[m.type] ?? m.type}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
                        <div className="ct-actions">
                          <button type="button" className="ct-action-btn ct-action-btn--edit" onClick={() => openEdit(m)} title="تعديل">
                            <Edit3 size={13} />
                          </button>
                          <button type="button" className="ct-action-btn ct-action-btn--delete" onClick={(e) => requestDelete(m.id, ar.name, e)} title="حذف">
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
        <ConfirmDeleteDialog itemName={confirmItem.title} itemType="العضو"
          loading={saving} onConfirm={confirmDelete} onClose={() => setConfirmItem(null)} />
      )}
      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} عضو`}
          itemType="الأعضاء المحددين"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}