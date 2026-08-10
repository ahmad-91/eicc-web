import React, { useCallback, useEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import { Edit3, Trash2, X } from "lucide-react";
import * as BsIcons from "react-icons/bs";
import { updateTeamGroups, selectTeamGroups, fetchTeam } from "../../../store/teamSlice";
import SectionBanner from "../SectionBanner";
import { normalizeTeamGroup } from "../utils/normalizers";
import ConfirmDeleteDialog from "../dialogs/ConfirmDeleteDialog";
import { IconPicker } from "../pickers/IconPicker";

const ALL_ICON_NAMES = Object.keys(BsIcons).filter((n) => n !== "default");

const DEFAULT_COLOR_SWATCHES = [
  "#f59e0b", "#1d4ed8", "#ea580c", "#047857", "#0ea5e9",
  "#4d7c0f", "#2dd4bf", "#065f46", "#c2410c", "#7e22ce",
  "#7c3aed", "#ec4899", "#b91c1c", "#f43f5e", "#172554",
  "#06b6d4", "#4338ca", "#64748b", "#334155", "#0f172a",
  "#eab308", "#84cc16", "#34d399", "#15803d", "#f87171",
  "#c026d3", "#0369a1", "#57534e",
];

// ─── IconPicker ───────────────────────────────────────────────────────────────
 
// ─── color helpers ─────────────────────────────────────────────────────────
function hexToRgb(hex) {
  const h = (hex || "").replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  if (full.length !== 6 || Number.isNaN(n)) return { r: 0, g: 180, b: 216 };
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHex(r, g, b) {
  const c = (x) => Math.max(0, Math.min(255, Math.round(x || 0))).toString(16).padStart(2, "0");
  return `#${c(r)}${c(g)}${c(b)}`;
}
function hsvToRgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60)       { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else              { r = c; g = 0; b = x; }
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 };
}
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === r)      h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else                h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max === 0 ? 0 : d / max, v: max };
}

// ─── ColorPicker ──────────────────────────────────────────────────────────────
function ColorPicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [drag, setDrag] = useState(null);
  const btnRef = useRef(null);
  const panelRef = useRef(null);
  const svRef = useRef(null);
  const hueRef = useRef(null);

  const current = /^#[0-9a-fA-F]{6}$/.test(value || "") ? value : "#00b4d8";
  const { r, g, b } = hexToRgb(current);
  const { h, s, v } = rgbToHsv(r, g, b);

  const PANEL_W = 264, PANEL_H = 372, MARGIN = 8;

  const openPicker = () => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      const goAbove = spaceBelow < PANEL_H + MARGIN && spaceAbove > spaceBelow;
      const top = goAbove
        ? Math.max(MARGIN, rect.top - PANEL_H - 6)
        : Math.min(rect.bottom + 6, window.innerHeight - PANEL_H - MARGIN);
      const left = Math.min(Math.max(MARGIN, rect.left), window.innerWidth - PANEL_W - MARGIN);
      setCoords({ top, left });
    }
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (btnRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  const setFromSV = useCallback((clientX, clientY) => {
    const rect = svRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    const y = Math.min(Math.max(clientY - rect.top, 0), rect.height);
    const ns = x / rect.width;
    const nv = 1 - y / rect.height;
    const { r: nr, g: ng, b: nb } = hsvToRgb(h, ns, nv);
    onChange(rgbToHex(nr, ng, nb));
  }, [h, onChange]);

  const setFromHue = useCallback((clientX) => {
    const rect = hueRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    const nh = (x / rect.width) * 360;
    const { r: nr, g: ng, b: nb } = hsvToRgb(nh, s, v);
    onChange(rgbToHex(nr, ng, nb));
  }, [s, v, onChange]);

  useEffect(() => {
    if (!drag) return;
    const move = (e) => {
      const pt = e.touches ? e.touches[0] : e;
      if (drag === "sv") setFromSV(pt.clientX, pt.clientY);
      else setFromHue(pt.clientX);
    };
    const up = () => setDrag(null);
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move, { passive: false });
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, [drag, setFromSV, setFromHue]);

  const updateRgbChannel = (channel, raw) => {
    const n = Math.max(0, Math.min(255, Number(raw) || 0));
    const rgb = { r, g, b, [channel]: n };
    onChange(rgbToHex(rgb.r, rgb.g, rgb.b));
  };

  const hueRgb = hsvToRgb(h, 1, 1);
  const hueColor = rgbToHex(hueRgb.r, hueRgb.g, hueRgb.b);

  return (
    <div style={{ display: "inline-flex" }}>
      <button ref={btnRef} type="button" className="adm-input"
        style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", padding: "4px 8px", minWidth: 70 }}
        onClick={() => (open ? setOpen(false) : openPicker())}>
        <span style={{ width: 15, height: 15, borderRadius: 4, background: current, border: "1px solid rgba(0,0,0,0.15)", flexShrink: 0 }} />
        <span style={{ fontSize: 11, opacity: 0.55, fontFamily: "monospace" }} dir="ltr">{current}</span>
      </button>

      {open && createPortal(
        <div ref={panelRef} data-picker-panel="true" style={{
          position: "fixed", zIndex: 9999, top: coords.top, left: coords.left,
          width: PANEL_W, background: "#fff", border: "1px solid #e4e4e7",
          borderRadius: 14, padding: 14, boxShadow: "0 20px 48px rgba(0,0,0,.24)", fontFamily: "inherit",
        }}>
          <div ref={svRef}
            onMouseDown={(e) => { setDrag("sv"); setFromSV(e.clientX, e.clientY); }}
            onTouchStart={(e) => { setDrag("sv"); const t = e.touches[0]; setFromSV(t.clientX, t.clientY); }}
            style={{
              position: "relative", width: "100%", height: 150, borderRadius: 10,
              cursor: "crosshair", touchAction: "none",
              backgroundImage: `linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, ${hueColor})`,
              overflow: "hidden",
            }}>
            <div style={{
              position: "absolute", left: `${s * 100}%`, top: `${(1 - v) * 100}%`,
              width: 16, height: 16, borderRadius: "50%",
              border: "2px solid #fff", boxShadow: "0 0 0 1px rgba(0,0,0,.4), 0 2px 6px rgba(0,0,0,.3)",
              transform: "translate(-50%, -50%)", pointerEvents: "none", background: current,
            }} />
          </div>

          <div ref={hueRef}
            onMouseDown={(e) => { setDrag("hue"); setFromHue(e.clientX); }}
            onTouchStart={(e) => { setDrag("hue"); setFromHue(e.touches[0].clientX); }}
            style={{
              position: "relative", width: "100%", height: 14, borderRadius: 7, marginTop: 12,
              cursor: "pointer", touchAction: "none",
              backgroundImage: "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00)",
            }}>
            <div style={{
              position: "absolute", left: `${(h / 360) * 100}%`, top: "50%",
              width: 16, height: 16, borderRadius: "50%", background: hueColor,
              border: "2px solid #fff", boxShadow: "0 0 0 1px rgba(0,0,0,.4), 0 1px 4px rgba(0,0,0,.3)",
              transform: "translate(-50%, -50%)", pointerEvents: "none",
            }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(9,1fr)", gap: 5, marginTop: 12 }}>
            {DEFAULT_COLOR_SWATCHES.map((c) => (
              <button key={c} type="button" title={c} onClick={() => onChange(c)}
                style={{
                  width: "100%", aspectRatio: "1", borderRadius: 6, background: c, cursor: "pointer",
                  border: c.toLowerCase() === current.toLowerCase() ? "2px solid #222" : "1px solid rgba(0,0,0,0.08)",
                  padding: 0,
                }} />
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, paddingTop: 12, borderTop: "1px solid #eee" }}>
            <span style={{ width: 30, height: 30, borderRadius: 8, background: current, flexShrink: 0, border: "1px solid rgba(0,0,0,0.12)" }} />
            <input className="adm-input" dir="ltr" value={current} placeholder="#00b4d8"
              onChange={(e) => onChange(e.target.value)}
              style={{ flex: 1, fontFamily: "monospace", fontSize: 12, textAlign: "center" }} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6, marginTop: 8 }}>
            {[["r", r], ["g", g], ["b", b]].map(([channel, val2]) => (
              <div key={channel} style={{ textAlign: "center" }}>
                <input type="number" dir="ltr" min={0} max={255} value={Math.round(val2)}
                  onChange={(e) => updateRgbChannel(channel, e.target.value)}
                  className="adm-input"
                  style={{ width: "100%", textAlign: "center", fontSize: 12, padding: "4px 2px" }} />
                <div style={{ fontSize: 10, opacity: 0.4, marginTop: 2, textTransform: "uppercase" }}>{channel}</div>
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

// ─── GroupRow ─────────────────────────────────────────────────────────────────
function GroupRow({ group, index, selected, editing, arVal, enVal, keyVal, onArChange, onEnChange, onKeyChange, onEdit, onCancel, onCommit, onDelete, onSelect, checked, onCheck }) {
  const ar = group.translations?.ar?.title || "";
  const en = group.translations?.en?.title || "";
  const isDraft = !group.id && group._draftId;
  const rowRef = useRef(null);

  const handleBlur = (e) => {
    if (rowRef.current && rowRef.current.contains(e.relatedTarget)) return;
    if (e.relatedTarget && e.relatedTarget.closest('[data-picker-panel]')) return;
    if (editing) onCommit();
  };

  const handleRowClick = () => {
    if (!editing) {
      onEdit();
      onSelect();
    }
  };

  return (
    <tr
      ref={rowRef}
      onBlur={handleBlur}
      className={`ct-row${editing ? " ct-row--editing" : ""}${isDraft ? " ct-row--draft" : ""}${selected ? " ct-row--active" : ""}`}
      style={{ cursor: editing ? "default" : "pointer" }}
      onClick={handleRowClick}
    >
      {/* Checkbox — only for saved rows */}
      <td className="ct-td ct-td--index" onClick={(e) => e.stopPropagation()}>
        {group.id && (
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => onCheck(e)}
          />
        )}
      </td>

      <td className="ct-td ct-td--index">{index + 1}</td>

      <td className="ct-td" style={{ width: 120 }} onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={keyVal ?? ""} placeholder="my-group" dir="ltr" autoFocus={!!isDraft}
            onChange={(e) => onKeyChange(e.target.value)}
            className="adm-input ct-input" style={{ fontFamily: "monospace", fontSize: 12 }} />
        ) : (
          <code style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "rgba(0,0,0,0.06)", color: "var(--text-dim,#555)" }}>
            {group.key || <span style={{ opacity: 0.3 }}>—</span>}
          </code>
        )}
      </td>

      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={arVal ?? ar} placeholder="اسم المجموعة" dir="rtl"
            onChange={(e) => onArChange(e.target.value)}
            className="adm-input ct-input" />
        ) : (
          <span dir="rtl" className="ct-text">{ar || <span className="ct-empty">—</span>}</span>
        )}
      </td>

      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={enVal ?? en} placeholder="Group name" dir="ltr"
            onChange={(e) => onEnChange(e.target.value)}
            className="adm-input ct-input" />
        ) : (
          <span dir="ltr" className="ct-text">{en || <span className="ct-empty">—</span>}</span>
        )}
      </td>

      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
        <div className="ct-actions">
          {/* زر الإلغاء — مرئي فقط عند التعديل */}
          {group.id && (
            <button
              type="button"
              className="ct-action-btn ct-action-btn--cancel"
              onClick={() => onCancel()}
              title="إلغاء"
              style={{
                opacity: editing ? 1 : 0,
                pointerEvents: editing ? "auto" : "none",
                transition: "opacity 0.15s ease",
              }}
            >
              <X size={13} /><span>إلغاء</span>
            </button>
          )}

          {/* زر التعديل — مرئي فقط لما مو في التعديل */}
          <button
            type="button"
            className="ct-action-btn ct-action-btn--edit"
            onClick={() => { onEdit(); onSelect(); }}
            title="تعديل"
            style={{
              opacity: editing ? 0 : 1,
              pointerEvents: editing ? "none" : "auto",
              transition: "opacity 0.15s ease",
            }}
          >
            <Edit3 size={13} />
          </button>

          <button type="button" className="ct-action-btn ct-action-btn--delete" onClick={() => onDelete()} title="حذف">
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── ItemRow ──────────────────────────────────────────────────────────────────
function ItemRow({ item, index, editing, arVal, enVal, iconVal, colorVal, countVal, onArChange, onEnChange, onIconChange, onColorChange, onCountChange, onEdit, onCancel, onCommit, onDelete }) {
  const ar = item.translations?.ar?.title || "";
  const en = item.translations?.en?.title || "";
  const isDraft = !item.id && item._draftId;
  const Icon = BsIcons[editing ? iconVal : item.icon] || BsIcons.BsPersonFill;
  const color = editing ? (colorVal ?? item.color) : item.color;
  const displayColor = color || "#00b4d8";
  const rowRef = useRef(null);

  const handleBlur = (e) => {
    if (rowRef.current && rowRef.current.contains(e.relatedTarget)) return;
    if (e.relatedTarget && e.relatedTarget.closest('[data-picker-panel]')) return;
    if (editing) onCommit();
  };

  const handleRowClick = () => {
    if (!editing) onEdit();
  };

  return (
    <tr
      ref={rowRef}
      onBlur={handleBlur}
      className={`ct-row${editing ? " ct-row--editing" : ""}${isDraft ? " ct-row--draft" : ""}`}
      style={{ cursor: editing ? "default" : "pointer" }}
      onClick={handleRowClick}
    >
      <td className="ct-td ct-td--index">{index + 1}</td>

      <td className="ct-td" style={{ width: 100 }} onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <IconPicker value={iconVal ?? item.icon} onChange={onIconChange} />
        ) : (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              width: 28, height: 28, borderRadius: 7, background: `${displayColor}1a`,
            }}>
              <Icon size={14} style={{ color: displayColor }} />
            </span>
          </span>
        )}
      </td>

      <td className="ct-td" style={{ width: 90 }} onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <ColorPicker value={colorVal ?? item.color} onChange={onColorChange} />
        ) : (
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 15, height: 15, borderRadius: 4, background: displayColor, border: "1px solid rgba(0,0,0,0.1)", display: "inline-block" }} />
            <span style={{ fontSize: 11, opacity: 0.55, fontFamily: "monospace" }} dir="ltr">
              {item.color || <span className="ct-empty">—</span>}
            </span>
          </span>
        )}
      </td>

      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={arVal ?? ar} placeholder="اسم الخاصية" dir="rtl" autoFocus={!!isDraft}
            onChange={(e) => onArChange(e.target.value)} className="adm-input ct-input" />
        ) : (
          <span dir="rtl" className="ct-text">{ar || <span className="ct-empty">—</span>}</span>
        )}
      </td>

      <td className="ct-td" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input value={enVal ?? en} placeholder="Property name" dir="ltr"
            onChange={(e) => onEnChange(e.target.value)} className="adm-input ct-input" />
        ) : (
          <span dir="ltr" className="ct-text">{en || <span className="ct-empty">—</span>}</span>
        )}
      </td>

      <td className="ct-td ct-td--badge" onClick={(e) => editing && e.stopPropagation()}>
        {editing ? (
          <input type="number" dir="ltr"
            value={countVal ?? item.count ?? ""}
            onChange={(e) => onCountChange(e.target.value === "" ? "" : Number(e.target.value))}
            className="adm-input ct-input" style={{ textAlign: "center", width: 70 }} />
        ) : (
          <span className="ct-badge" style={{ background: `${displayColor}1f`, color: displayColor, fontWeight: 700, fontSize: 12 }}>
            {item.count ?? 0}
          </span>
        )}
      </td>

      <td className="ct-td ct-td--actions" onClick={(e) => e.stopPropagation()}>
        <div className="ct-actions">
          {/* زر الإلغاء — مرئي فقط عند التعديل */}
          {item.id && (
            <button
              type="button"
              className="ct-action-btn ct-action-btn--cancel"
              onClick={() => onCancel()}
              title="إلغاء"
              style={{
                opacity: editing ? 1 : 0,
                pointerEvents: editing ? "auto" : "none",
                transition: "opacity 0.15s ease",
              }}
            >
              <X size={13} /><span>إلغاء</span>
            </button>
          )}

          {/* زر التعديل — مرئي فقط لما مو في التعديل */}
          <button
            type="button"
            className="ct-action-btn ct-action-btn--edit"
            onClick={() => onEdit()}
            title="تعديل"
            style={{
              opacity: editing ? 0 : 1,
              pointerEvents: editing ? "none" : "auto",
              transition: "opacity 0.15s ease",
            }}
          >
            <Edit3 size={13} />
          </button>

          <button type="button" className="ct-action-btn ct-action-btn--delete" onClick={() => onDelete()} title="حذف">
            <Trash2 size={13} />
          </button>
        </div>
      </td>
    </tr>
  );
}

// ─── TeamGroupsEditor ─────────────────────────────────────────────────────────
export default function TeamGroupsEditor({ onToast, onStateChange, onSaveRef, onBarChange }) {
  const dispatch = useDispatch();
  const storedGroups = useSelector(selectTeamGroups);

  const [groups, setGroups] = useState(() => (storedGroups || []).map(normalizeTeamGroup));
  const [selectedGKey, setSelectedGKey] = useState(() => {
    const normalized = (storedGroups || []).map(normalizeTeamGroup);
    return normalized.length > 0 ? (normalized[0].id ?? normalized[0]._draftId) : null;
  });
  const [saving, setSaving] = useState(false);

  // group editing state
  const [gDrafts,      setGDrafts]      = useState([]);
  const [gEditingKeys, setGEditingKeys] = useState(() => new Set());
  const [gValues,      setGValues]      = useState({});

  // item state
  const [iDrafts,      setIDrafts]      = useState({});
  const [iEditingKeys, setIEditingKeys] = useState({});
  const [iValues,      setIValues]      = useState({});

  const [confirmItem, setConfirmItem] = useState(null);
  const [deleting,    setDeleting]    = useState(false);

  // ── بحث وترتيب للمجموعات ──
  const [gSearch, setGSearch] = useState("");
  const [gSort,   setGSort]   = useState("newest");

  // ── تحديد وحذف جماعي ──
  const [selectedIds,   setSelectedIds]   = useState(new Set());
  const [bulkDeleting,  setBulkDeleting]  = useState(false);
  const [confirmBulk,   setConfirmBulk]   = useState(false);

  // refs
  const groupsRef     = useRef(groups);     groupsRef.current     = groups;
  const gValuesRef    = useRef(gValues);    gValuesRef.current    = gValues;
  const gEditingRef   = useRef(gEditingKeys); gEditingRef.current = gEditingKeys;
  const gDraftsRef    = useRef(gDrafts);    gDraftsRef.current    = gDrafts;
  const iValuesRef    = useRef(iValues);    iValuesRef.current    = iValues;
  const iDraftsRef    = useRef(iDrafts);    iDraftsRef.current    = iDrafts;

  useEffect(() => {
    if (!storedGroups) return;
    const normalized = storedGroups.map(normalizeTeamGroup);
    setGroups(normalized);
    setSelectedGKey((prev) => {
      const stillExists = normalized.some((g) => (g.id ?? g._draftId) === prev);
      if (stillExists) return prev;
      return normalized.length > 0 ? (normalized[0].id ?? normalized[0]._draftId) : null;
    });
  }, [storedGroups]);

  useEffect(() => {
    setSelectedIds((prev) => {
      if (prev.size === 0) return prev;
      const visibleIds = new Set(groups.map((g) => g.id).filter(Boolean));
      let changed = false;
      const next = new Set();
      prev.forEach((id) => { if (visibleIds.has(id)) next.add(id); else changed = true; });
      return changed ? next : prev;
    });
  }, [groups]);

  const gKeyOf = (g)  => g.id  ?? g._draftId;
  const iKeyOf = (it) => it.id ?? it._draftId;

  const hasChanges = useMemo(() => (
    gDrafts.length > 0 ||
    Object.keys(gValues).length > 0 ||
    Object.values(iDrafts).some((a) => a.length > 0) ||
    Object.keys(iValues).length > 0
  ), [gDrafts, gValues, iDrafts, iValues]);

  // ── group ops ─────────────────────────────────────────────────────────────

  const handleEditGroup = useCallback((g) => {
    const k = gKeyOf(g);
    setGValues((v) => {
      if (v[k]) return v;
      return {
        ...v,
        [k]: {
          key: g.key ?? "",
          ar:  g.translations?.ar?.title ?? "",
          en:  g.translations?.en?.title ?? "",
        },
      };
    });
    setGEditingKeys((s) => new Set(s).add(k));
  }, []);

  const handleCancelGroup = useCallback((g) => {
    const k = gKeyOf(g);
    setGEditingKeys((s) => { const n = new Set(s); n.delete(k); return n; });
    setGValues((v) => { const nv = { ...v }; delete nv[k]; return nv; });
  }, []);

  const handleCommitGroup = useCallback((g) => {
    const k = gKeyOf(g);
    setGEditingKeys((s) => { const n = new Set(s); n.delete(k); return n; });
  }, []);

  const handleChangeGroup = useCallback((g, field, val) => {
    const k = gKeyOf(g);
    setGValues((v) => ({ ...v, [k]: { ...v[k], [field]: val } }));
  }, []);

  const addGroupDraft = useCallback(() => {
    const draftId = `gdraft-${Date.now()}`;
    const draft   = normalizeTeamGroup({
      id: null, _draftId: draftId, key: "",
      translations: { ar: { title: "" }, en: { title: "" } }, items: [],
    });
    setGDrafts((d) => [draft, ...d]);
    setGEditingKeys((s) => new Set(s).add(draftId));
    setGValues((v) => ({ ...v, [draftId]: { key: "", ar: "", en: "" } }));
    setSelectedGKey(draftId);
  }, []);

  const requestDeleteGroup = (g) => {
    if (!g.id) {
      setGDrafts((d) => d.filter((x) => x._draftId !== g._draftId));
      setGEditingKeys((s) => { const n = new Set(s); n.delete(g._draftId); return n; });
      setGValues((v) => { const nv = { ...v }; delete nv[g._draftId]; return nv; });
      if (selectedGKey === g._draftId) setSelectedGKey(null);
      return;
    }
    setConfirmItem({ type: "group", item: g });
  };

  // ── select helpers ────────────────────────────────────────────────────────

  const savedGroups = useMemo(() => groups.filter((g) => g.id), [groups]);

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
      prev.size === savedGroups.length && savedGroups.length > 0
        ? new Set()
        : new Set(savedGroups.map((g) => g.id))
    );
  }, [savedGroups]);

  // ── bulk delete ───────────────────────────────────────────────────────────

  const confirmBulkDelete = async () => {
    setBulkDeleting(true);
    const ids = Array.from(selectedIds);
    try {
      const updatedGroups = groupsRef.current.filter((g) => !ids.includes(g.id));
      setGroups(updatedGroups);
      if (ids.includes(selectedGKey)) {
        setSelectedGKey(updatedGroups.length > 0 ? gKeyOf(updatedGroups[0]) : null);
      }
      const resolved = updatedGroups.map((g) => buildGroupPayload(g));
      await dispatch(updateTeamGroups({ groups: resolved })).unwrap();
      await dispatch(fetchTeam());
      onToast?.(`✅ تم حذف ${ids.length} مجموعة بنجاح`);
    } catch {
      onToast?.("❌ فشل الحذف الجماعي", "error");
    } finally {
      setSelectedIds(new Set());
      setConfirmBulk(false);
      setBulkDeleting(false);
    }
  };

  // ── item ops ──────────────────────────────────────────────────────────────

  const handleEditItem = useCallback((gKey, item) => {
    const k  = iKeyOf(item);
    const vk = `${gKey}::${k}`;
    setIValues((v) => {
      if (v[vk]) return v;
      return {
        ...v,
        [vk]: {
          ar:    item.translations?.ar?.title ?? "",
          en:    item.translations?.en?.title ?? "",
          icon:  item.icon  ?? "BsPersonFill",
          color: item.color ?? "#00b4d8",
          count: item.count ?? 0,
        },
      };
    });
    setIEditingKeys((prev) => {
      const s = new Set(prev[gKey] || []);
      s.add(k);
      return { ...prev, [gKey]: s };
    });
  }, []);

  const handleCancelItem = useCallback((gKey, item) => {
    const k  = iKeyOf(item);
    const vk = `${gKey}::${k}`;
    setIEditingKeys((prev) => {
      const s = new Set(prev[gKey] || []);
      s.delete(k);
      return { ...prev, [gKey]: s };
    });
    setIValues((v) => { const nv = { ...v }; delete nv[vk]; return nv; });
  }, []);

  const handleCommitItem = useCallback((gKey, item) => {
    const k = iKeyOf(item);
    setIEditingKeys((prev) => {
      const s = new Set(prev[gKey] || []);
      s.delete(k);
      return { ...prev, [gKey]: s };
    });
  }, []);

  const handleChangeItem = useCallback((gKey, item, field, val) => {
    const vk = `${gKey}::${iKeyOf(item)}`;
    setIValues((v) => ({ ...v, [vk]: { ...v[vk], [field]: val } }));
  }, []);

  const addItemDraft = useCallback((gKey) => {
    const draftId = `idraft-${Date.now()}`;
    const draft   = {
      id: null, _draftId: draftId,
      icon: "BsPersonFill", color: "#00b4d8", count: 0,
      translations: { ar: { title: "" }, en: { title: "" } },
    };
    setIDrafts((prev) => ({ ...prev, [gKey]: [draft, ...(prev[gKey] || [])] }));
    setIEditingKeys((prev) => {
      const s = new Set(prev[gKey] || []);
      s.add(draftId);
      return { ...prev, [gKey]: s };
    });
    setIValues((v) => ({
      ...v,
      [`${gKey}::${draftId}`]: { ar: "", en: "", icon: "BsPersonFill", color: "#00b4d8", count: 0 },
    }));
  }, []);

  const requestDeleteItem = (gKey, item) => {
    if (!item.id) {
      setIDrafts((prev) => ({ ...prev, [gKey]: (prev[gKey] || []).filter((x) => x._draftId !== item._draftId) }));
      setIEditingKeys((prev) => {
        const s = new Set(prev[gKey] || []);
        s.delete(item._draftId);
        return { ...prev, [gKey]: s };
      });
      setIValues((v) => { const nv = { ...v }; delete nv[`${gKey}::${item._draftId}`]; return nv; });
      return;
    }
    setConfirmItem({ type: "item", item, groupKey: gKey });
  };

  const confirmDelete = async () => {
    if (!confirmItem) return;
    setDeleting(true);
    try {
      if (confirmItem.type === "group") {
        const updatedGroups = groupsRef.current.filter((g) => g.id !== confirmItem.item.id);
        setGroups(updatedGroups);
        if (selectedGKey === confirmItem.item.id) {
          setSelectedGKey(updatedGroups.length > 0 ? gKeyOf(updatedGroups[0]) : null);
        }
        const resolved = updatedGroups.map((g) => buildGroupPayload(g));
        await dispatch(updateTeamGroups({ groups: resolved })).unwrap();
        await dispatch(fetchTeam());
      } else {
        const updatedGroups = groupsRef.current.map((g) =>
          gKeyOf(g) !== confirmItem.groupKey ? g
            : { ...g, items: g.items.filter((it) => it.id !== confirmItem.item.id) }
        );
        setGroups(updatedGroups);
        const resolved = updatedGroups.map((g) => buildGroupPayload(g));
        await dispatch(updateTeamGroups({ groups: resolved })).unwrap();
        await dispatch(fetchTeam());
      }
      setConfirmItem(null);
      onToast?.("✅ تم الحذف");
    } catch {
      onToast?.("❌ فشل الحذف", "error");
    }
    setDeleting(false);
  };

  // ── helper: build one group payload ──────────────────────────────────────
  const buildGroupPayload = (g) => {
    const k   = gKeyOf(g);
    const val = gValuesRef.current[k];
    return {
      key: ((val ? val.key : g.key) || "").trim(),
      sort_order: g.sort_order ?? 0,
      translations: {
        ar: { title: val ? val.ar : (g.translations?.ar?.title ?? "") },
        en: { title: val ? val.en : (g.translations?.en?.title ?? "") },
      },
      items: [...(iDraftsRef.current[k] || []), ...(g.items || [])].map((it) => {
        const iVal = iValuesRef.current[`${k}::${iKeyOf(it)}`];
        return {
          sort_order: it.sort_order ?? 0,
          icon:  iVal ? iVal.icon  : (it.icon  || "BsPersonFill"),
          color: (iVal ? iVal.color : it.color) || "#00b4d8",
          count: iVal ? Number(iVal.count) : Number(it.count) || 0,
          translations: {
            ar: { title: iVal ? iVal.ar : (it.translations?.ar?.title ?? "") },
            en: { title: iVal ? iVal.en : (it.translations?.en?.title ?? "") },
          },
        };
      }),
    };
  };

  // ── save ──────────────────────────────────────────────────────────────────
  const handleSaveAll = useCallback(async () => {
    const allGroups = [...gDraftsRef.current, ...groupsRef.current];
    const resolved  = allGroups.map((g) => {
      const k   = gKeyOf(g);
      const val = gValuesRef.current[k];
      return {
        key: ((val ? val.key : g.key) || "").trim(),
        sort_order: g.sort_order ?? 0,
        translations: {
          ar: { title: val ? val.ar : (g.translations?.ar?.title ?? "") },
          en: { title: val ? val.en : (g.translations?.en?.title ?? "") },
        },
        items: [...(iDraftsRef.current[k] || []), ...(g.items || [])].map((it) => {
          const iVal = iValuesRef.current[`${k}::${iKeyOf(it)}`];
          return {
            sort_order: it.sort_order ?? 0,
            icon:  iVal ? iVal.icon  : (it.icon  || "BsPersonFill"),
            color: (iVal ? iVal.color : it.color) || "#00b4d8",
            count: iVal ? Number(iVal.count) : Number(it.count) || 0,
            translations: {
              ar: { title: iVal ? iVal.ar : (it.translations?.ar?.title ?? "") },
              en: { title: iVal ? iVal.en : (it.translations?.en?.title ?? "") },
            },
          };
        }),
      };
    });

    const keys = resolved.map((g) => g.key).filter(Boolean);
    if (new Set(keys).size !== keys.length) {
      onToast?.("⚠️ يوجد مجموعتان بنفس المفتاح", "warn"); return;
    }
    if (resolved.some((g) => !g.key)) {
      onToast?.("⚠️ كل مجموعة لازم يكون لها مفتاح", "warn"); return;
    }

    setSaving(true);
    try {
      await dispatch(updateTeamGroups({ groups: resolved })).unwrap();
      setGDrafts([]);
      setGEditingKeys(new Set());
      setGValues({});
      setIDrafts({});
      setIEditingKeys({});
      setIValues({});
      await dispatch(fetchTeam());
      onToast?.("✅ تم حفظ مجموعات الفريق");
    } catch (e) {
      console.error(e);
      onToast?.("❌ فشل الحفظ — حاول مرة أخرى", "error");
    }
    setSaving(false);
  }, [dispatch, onToast]);

  useEffect(() => { onSaveRef?.(handleSaveAll); }, [handleSaveAll, onSaveRef]);
  useEffect(() => {
    onStateChange?.({ hasChanges, saving, saved: false, error: false });
  }, [hasChanges, saving, onStateChange]);

  useEffect(() => {
    onBarChange?.({
      count: groups.length, countLabel: "مجموعة",
      onAdd: addGroupDraft, addLabel: "إضافة مجموعة",
      hasChanges, saving, saved: false, error: false,
      onSave: handleSaveAll,
      onCancel: () => {
        setGDrafts([]);
        setGEditingKeys(new Set());
        setGValues({});
        setIDrafts({});
        setIEditingKeys({});
        setIValues({});
      },
      searchValue: gSearch,
      onSearchChange: setGSearch,
      sortOrder: gSort,
      onSortChange: setGSort,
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
  }, [groups.length, addGroupDraft, hasChanges, saving, handleSaveAll, onBarChange, gSearch, gSort, selectedIds, bulkDeleting]);

  // ── derived ───────────────────────────────────────────────────────────────
  const rawGroupCards = [...gDrafts, ...groups];

  const allGroupCards = useMemo(() => {
    let list = rawGroupCards.map((g, idx) => ({ ...g, __origIndex: idx }));

    const q = gSearch.trim().toLowerCase();
    if (q) {
      list = list.filter((g) => {
        const ar  = g.translations?.ar?.title || "";
        const en  = g.translations?.en?.title || "";
        const key = g.key || "";
        return (
          ar.toLowerCase().includes(q) ||
          en.toLowerCase().includes(q) ||
          key.toLowerCase().includes(q)
        );
      });
    }

    list = [...list].sort((a, b) => {
      if (gSort === "oldest") return a.__origIndex - b.__origIndex;
      return b.__origIndex - a.__origIndex;
    });

    return list;
  }, [rawGroupCards, gSearch, gSort]);

  const activeGroup = allGroupCards.find((g) => gKeyOf(g) === selectedGKey) ?? null;
  const activeGKey  = activeGroup ? gKeyOf(activeGroup) : null;
  const activeItems = activeGroup
    ? [...(iDrafts[activeGKey] || []), ...(activeGroup.items || [])]
    : [];

  // ── render ────────────────────────────────────────────────────────────────
  return (
    <>
      <SectionBanner
        variant="team" icon="🗂️" title="مجموعات الفريق"
        desc="أدر تصنيفات الفريق والعناصر داخل كل مجموعة"
        label="قسم الفريق"
      />

      {/* ══ GROUPS TABLE ══════════════════════════════════════════════════════ */}
      <div className="ct-wrapper">
        {rawGroupCards.length === 0 ? (
          <div className="ct-empty-state">
            <span className="ct-empty-state__icon">🗂️</span>
            <p className="ct-empty-state__text">لا توجد مجموعات حتى الآن</p>
            <p className="ct-empty-state__hint">اضغط «إضافة مجموعة» من الشريط أعلاه</p>
          </div>
        ) : allGroupCards.length === 0 ? (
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
                      checked={savedGroups.length > 0 && selectedIds.size === savedGroups.length}
                      onChange={toggleSelectAll}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </th>
                  <th className="ct-th ct-th--index">#</th>
                  <th className="ct-th">المفتاح</th>
                  <th className="ct-th">الاسم بالعربي</th>
                  <th className="ct-th">الاسم بالإنجليزي</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {allGroupCards.map((g, gi) => {
                  const k       = gKeyOf(g);
                  const editing = gEditingKeys.has(k);
                  const val     = gValues[k];
                  const displayedGroup = val
                    ? {
                        ...g,
                        key: val.key,
                        translations: {
                          ar: { ...(g.translations?.ar || {}), title: val.ar },
                          en: { ...(g.translations?.en || {}), title: val.en },
                        },
                      }
                    : g;
                  return (
                    <GroupRow
                      key={k}
                      group={displayedGroup}
                      index={gi}
                      selected={selectedGKey === k}
                      editing={editing}
                      keyVal={val?.key}
                      arVal={val?.ar}
                      enVal={val?.en}
                      checked={selectedIds.has(g.id)}
                      onCheck={(e) => toggleSelect(g.id, e)}
                      onKeyChange={(v) => handleChangeGroup(g, "key", v)}
                      onArChange={(v)  => handleChangeGroup(g, "ar",  v)}
                      onEnChange={(v)  => handleChangeGroup(g, "en",  v)}
                      onEdit={()   => handleEditGroup(g)}
                      onCancel={()  => handleCancelGroup(g)}
                      onCommit={() => handleCommitGroup(g)}
                      onDelete={()  => requestDeleteGroup(g)}
                      onSelect={()  => setSelectedGKey(k)}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ══ ITEMS TABLE ═══════════════════════════════════════════════════════ */}
      {activeGroup && (
        <div className="ct-wrapper">
          <div className="ct-table-container">
            <div className="ct-items-header border-bottom">
              <div className="ct-items-header-left">
                <span className="ct-items-header-icon">📋</span>
                <div className="ct-items-header-text">
                  <span className="ct-items-header-group">
                    {activeGroup.translations?.ar?.title || activeGroup.key || "المجموعة"}
                  </span>
                </div>
                <span className="ct-items-header-count">{activeItems.length}</span>
              </div>
              <button
                type="button"
                className="ct-items-header-add"
                onClick={() => addItemDraft(activeGKey)}
              >
                + إضافة خاصية
              </button>
            </div>

            <table className="ct-table">
              <thead>
                <tr className="ct-thead-row">
                  <th className="ct-th ct-th--index">#</th>
                  <th className="ct-th">أيقونة</th>
                  <th className="ct-th">اللون</th>
                  <th className="ct-th">الاسم بالعربي</th>
                  <th className="ct-th">الاسم بالإنجليزي</th>
                  <th className="ct-th ct-th--badge">العدد</th>
                  <th className="ct-th ct-th--actions">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {activeItems.map((item, ii) => {
                  const ik      = iKeyOf(item);
                  const editing = (iEditingKeys[activeGKey] || new Set()).has(ik);
                  const val     = iValues[`${activeGKey}::${ik}`];
                  const displayedItem = val
                    ? {
                        ...item,
                        icon: val.icon,
                        color: val.color,
                        count: val.count,
                        translations: {
                          ar: { ...(item.translations?.ar || {}), title: val.ar },
                          en: { ...(item.translations?.en || {}), title: val.en },
                        },
                      }
                    : item;
                  return (
                    <ItemRow
                      key={ik}
                      item={displayedItem}
                      index={ii}
                      editing={editing}
                      arVal={val?.ar}
                      enVal={val?.en}
                      iconVal={val?.icon}
                      colorVal={val?.color}
                      countVal={val?.count}
                      onArChange={(v)    => handleChangeItem(activeGKey, item, "ar",    v)}
                      onEnChange={(v)    => handleChangeItem(activeGKey, item, "en",    v)}
                      onIconChange={(v)  => handleChangeItem(activeGKey, item, "icon",  v)}
                      onColorChange={(v) => handleChangeItem(activeGKey, item, "color", v)}
                      onCountChange={(v) => handleChangeItem(activeGKey, item, "count", v)}
                      onEdit={()   => handleEditItem(activeGKey, item)}
                      onCancel={()  => handleCancelItem(activeGKey, item)}
                      onCommit={() => handleCommitItem(activeGKey, item)}
                      onDelete={()  => requestDeleteItem(activeGKey, item)}
                    />
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {!activeGroup && allGroupCards.length > 0 && (
        <div style={{ textAlign: "center", padding: "32px 0", opacity: 0.3 }}>
          <p style={{ fontSize: 13, margin: 0 }}>👆 اضغط على مجموعة لعرض خصائصها</p>
        </div>
      )}

      {/* ── Confirm dialogs ───────────────────────────────────────────────── */}
      {confirmItem && (
        <ConfirmDeleteDialog
          itemName={
            confirmItem.type === "group"
              ? confirmItem.item.translations?.ar?.title || confirmItem.item.key
              : confirmItem.item.translations?.ar?.title
          }
          itemType={confirmItem.type === "group" ? "المجموعة" : "الخاصية"}
          loading={deleting}
          onConfirm={confirmDelete}
          onClose={() => setConfirmItem(null)}
        />
      )}

      {confirmBulk && (
        <ConfirmDeleteDialog
          itemName={`${selectedIds.size} مجموعة`}
          itemType="المجموعات المحددة"
          loading={bulkDeleting}
          onConfirm={confirmBulkDelete}
          onClose={() => setConfirmBulk(false)}
        />
      )}
    </>
  );
}