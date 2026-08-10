import { useState, useRef, useMemo, useEffect, useLayoutEffect } from "react";
import * as HiIcons from "react-icons/hi2";
import * as BsIcons from "react-icons/bs";
import { createPortal } from "react-dom";

// دمج المكتبتين — نفس المنطق المستخدم بالموقع العام (VmvSection)
const AllIcons = { ...HiIcons, ...BsIcons };

export function IconPicker({ value, onChange }) {
  const ALL_ICON_NAMES = Object.keys(AllIcons).filter((n) => n !== "default");

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [manualValue, setManualValue] = useState(value || "");
  const [coords, setCoords] = useState({ top: 0, left: 0, ready: false });
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    setManualValue(value || "");
  }, [value]);

  const filtered = useMemo(() => {
    if (!search.trim()) return ALL_ICON_NAMES.slice(0, 200);
    const q = search.toLowerCase();
    return ALL_ICON_NAMES.filter((n) => n.toLowerCase().includes(q)).slice(0, 200);
  }, [search]);

  // fallback بيدور أول شي بمكتبة Hi وبعدين Bs
  const SelectedIcon = AllIcons[value] || HiIcons.HiOutlineSparkles || BsIcons.BsPersonFill;

  const MARGIN = 8;

  const openPicker = () => {
    // فتح مبدئي تحت الزر، رح نصححه بعد الرسم الفعلي بـ useLayoutEffect
    const rect = btnRef.current?.getBoundingClientRect();
    if (rect) {
      setCoords({ top: rect.bottom + 4, left: rect.left, ready: false });
    }
    setOpen(true);
  };

  // بعد ما الـ panel يترسم فعلياً، نقيس حجمه الحقيقي ونصحح موقعه
  useLayoutEffect(() => {
    if (!open || !panelRef.current || !btnRef.current) return;

    const rect = btnRef.current.getBoundingClientRect();
    const panelRect = panelRef.current.getBoundingClientRect();
    const panelW = panelRect.width;
    const panelH = panelRect.height;

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const goAbove = spaceBelow < panelH + MARGIN && spaceAbove > spaceBelow;

    const OFFSET_UP = 40; // تحكم بمقدار الرفع لفوق شوي لما يفتح تحت الزر

    const top = goAbove
      ? Math.max(MARGIN, rect.top - panelH - 6)
      : Math.min(rect.bottom + 4 - OFFSET_UP, window.innerHeight - panelH - MARGIN);

    const left = Math.min(Math.max(MARGIN, rect.left), window.innerWidth - panelW - MARGIN);

    setCoords({ top, left, ready: true });
  }, [open, search, manualValue]);

  useEffect(() => {
    if (!open) return;
    const fn = (e) => {
      if (btnRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, [open]);

  const applyManualValue = () => {
    const trimmed = manualValue.trim();
    if (trimmed) onChange(trimmed);
  };

  return (
    <div style={{ display: "inline-flex" }}>
      <button
        ref={btnRef}
        type="button"
        className="adm-input"
        style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer", padding: "4px 8px", minWidth: 90 }}
        onClick={() => (open ? setOpen(false) : openPicker())}
      >
        <SelectedIcon size={15} />
        <span style={{ fontSize: 11, opacity: 0.55 }}>{value || "أيقونة"}</span>
      </button>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            data-picker-panel="true"
            style={{
              position: "fixed",
              zIndex: 9999,
              top: coords.top,
              left: coords.left,
              width: 320,
              background: "#fff",
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 8,
              boxShadow: "0 8px 24px rgba(0,0,0,.18)",
              // نخفيها لحد ما تنحسب المكان الصح، منعاً لوميض بمكان غلط
              visibility: coords.ready ? "visible" : "hidden",
            }}
          >
            <input
              autoFocus
              className="adm-input"
              dir="ltr"
              placeholder="search... person, star, check"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(8,1fr)",
                gap: 5,
                marginTop: 8,
                maxHeight: 200,
                overflowY: "auto",
              }}
            >
              {filtered.map((name) => {
                const Icon = AllIcons[name];
                return (
                  <button
                    key={name}
                    type="button"
                    title={name}
                    className="adm-btn-icon"
                    onClick={() => {
                      onChange(name);
                      setSearch("");
                      setOpen(false);
                    }}
                  >
                    <Icon size={15} />
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <span style={{ fontSize: 12, opacity: 0.5, gridColumn: "1/-1" }}>ما في نتائج</span>
              )}
            </div>

            {/* إدخال يدوي لاسم الأيقونة */}
            <div style={{ marginTop: 8, borderTop: "1px solid #eee", paddingTop: 8 }}>
              <label style={{ fontSize: 11, opacity: 0.6, display: "block", marginBottom: 4 }}>
                أو دخّلي اسم الأيقونة يدوياً (مثلاً HiOutlineSparkles أو BsStarFill)
              </label>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  className="adm-input"
                  dir="ltr"
                  placeholder="HiOutlineSparkles"
                  value={manualValue}
                  onChange={(e) => setManualValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      applyManualValue();
                      setOpen(false);
                    }
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  type="button"
                  className="adm-btn-icon"
                  style={{ width: "auto", padding: "0 10px", fontSize: 11 }}
                  onClick={() => {
                    applyManualValue();
                    setOpen(false);
                  }}
                >
                  تأكيد
                </button>
              </div>
              {manualValue.trim() && !AllIcons[manualValue.trim()] && (
                <span style={{ fontSize: 10, color: "#b45309", display: "block", marginTop: 4 }}>
                  ⚠️ هاي الأيقونة مو موجودة بمكتبتَي Hi2 أو Bs — رح تنحفظ بس ما رح تظهر
                </span>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}