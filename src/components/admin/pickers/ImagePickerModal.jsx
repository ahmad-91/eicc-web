/**
 * ImagePickerModal.jsx
 * يحتوي على ImageEditorModal مدمج في نفس الفايل
 *
 * Dependencies:
 *   npm install react-image-crop
 *   import "react-image-crop/dist/ReactCrop.css"; ← في main.jsx
 */

import { useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import {
  Upload,
  Link,
  X,
  Image,
  Check,
  Crop,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { isVideo } from "../../../functions/IsVideo";
import { IMAGE_RULES, IMAGE_RULES_WITH_VIDEO } from "../constants";
import {
  toLocalPreview,
  revokeLocalUrl,
  validateImageFile,
} from "../utils/fileHandling";

// ─────────────────────────────────────────────────────────────────────────────
// ImageEditorModal (مدمج)
// ─────────────────────────────────────────────────────────────────────────────

const RATIOS = [
  { label: "حر", value: null },
  { label: "1:1", value: 1 },
  { label: "4:3", value: 4 / 3 },
  { label: "3:4", value: 3 / 4 },
  { label: "16:9", value: 16 / 9 },
  { label: "9:16", value: 9 / 16 },
];

function getCroppedCanvas(image, crop, rotation, zoom) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;
  const px = crop.x * scaleX;
  const py = crop.y * scaleY;
  const pw = crop.width * scaleX;
  const ph = crop.height * scaleY;
  canvas.width = pw;
  canvas.height = ph;
  ctx.save();
  ctx.translate(pw / 2, ph / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.scale(zoom, zoom);
  ctx.translate(-pw / 2, -ph / 2);
  ctx.drawImage(image, px, py, pw, ph, 0, 0, pw, ph);
  ctx.restore();
  return canvas;
}

export function ImageEditorModal({ src, onConfirm, onClose }) {
  const imgRef = useRef(null);
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState(null);
  const [aspect, setAspect] = useState(null);
  const [isCircle, setIsCircle] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(1);

  const onImageLoad = useCallback((e) => {
    const { width, height } = e.currentTarget;
    const c = centerCrop(
      makeAspectCrop({ unit: "%", width: 80 }, width / height, width, height),
      width,
      height,
    );
    setCrop(c);
    setCompletedCrop(c);
  }, []);

  const applyRatio = (value) => {
    setAspect(value);
    setIsCircle(false);
    if (!imgRef.current) return;
    const { width, height } = imgRef.current;
    const c = centerCrop(
      makeAspectCrop(
        { unit: "%", width: 80 },
        value || width / height,
        width,
        height,
      ),
      width,
      height,
    );
    setCrop(c);
    setCompletedCrop(c);
  };

  const toggleCircle = () => {
    const next = !isCircle;
    setIsCircle(next);
    if (next) {
      setAspect(1);
      if (imgRef.current) {
        const { width, height } = imgRef.current;
        const c = centerCrop(
          makeAspectCrop({ unit: "%", width: 70 }, 1, width, height),
          width,
          height,
        );
        setCrop(c);
        setCompletedCrop(c);
      }
    }
  };

  const rotate = (deg) => setRotation((r) => (r + deg + 360) % 360);

  const handleConfirm = async () => {
    if (!imgRef.current || !completedCrop?.width) return;
    let canvas;
    try {
      canvas = getCroppedCanvas(imgRef.current, completedCrop, rotation, zoom);
    } catch (err) {
      console.error("Canvas draw failed:", err);
      return;
    }
    if (isCircle) {
      const cc = document.createElement("canvas");
      const size = Math.min(canvas.width, canvas.height);
      cc.width = cc.height = size;
      const ctx = cc.getContext("2d");
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(
        canvas,
        (canvas.width - size) / 2,
        (canvas.height - size) / 2,
        size,
        size,
        0,
        0,
        size,
        size,
      );
      canvas = cc;
    }
    try {
      canvas.toBlob(
        async (blob) => {
          if (!blob) return;
          const file = new File(
            [blob],
            "cropped-image." + (isCircle ? "png" : "jpg"),
            {
              type: isCircle ? "image/png" : "image/jpeg",
            },
          );
          const localBlobUrl = await toLocalPreview(file);
          onConfirm(localBlobUrl);
        },
        isCircle ? "image/png" : "image/jpeg",
        0.92,
      );
    } catch (err) {
      console.error("toBlob failed (tainted canvas):", err);
    }
  };

  return createPortal(
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        background: "rgba(0,0,0,0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 16,
          width: "100%",
          maxWidth: 560,
          maxHeight: "92vh",
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 12px 48px rgba(0,0,0,0.35)",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "14px 18px 10px",
            borderBottom: "1px solid #f0ede8",
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 15 }}>✂️ تعديل الصورة</span>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              display: "flex",
              padding: 4,
              borderRadius: 8,
              color: "#888",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Canvas */}
        <div
          style={{
            background: "#111",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: 200,
            padding: 16,
            overflow: "hidden",
          }}
        >
          <ReactCrop
            crop={crop}
            onChange={(c) => setCrop(c)}
            onComplete={(c) => setCompletedCrop(c)}
            aspect={isCircle ? 1 : aspect}
            circularCrop={isCircle}
            minWidth={20}
            minHeight={20}
            keepSelection
          >
            <img
              ref={imgRef}
              src={src}
              alt="edit"
              onLoad={onImageLoad}
              crossOrigin="anonymous"
              style={{
                maxWidth: "100%",
                maxHeight: 320,
                display: "block",
                transform: `rotate(${rotation}deg) scale(${zoom})`,
                transition: "transform .2s",
              }}
            />
          </ReactCrop>
        </div>

        {/* Controls */}
        <div
          style={{
            padding: "14px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          {/* Aspect ratio */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <label style={edLabel}>📐 نسبة الأبعاد</label>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {RATIOS.map((r) => {
                const active = aspect === r.value && !isCircle;
                return (
                  <button
                    key={r.label}
                    onClick={() => applyRatio(r.value)}
                    style={{
                      ...pill,
                      background: active ? "var(--blue,#2563eb)" : "#fff",
                      color: active ? "#fff" : "#333",
                      borderColor: active ? "var(--blue,#2563eb)" : "#ddd",
                    }}
                  >
                    {r.label}
                  </button>
                );
              })}
              <button
                onClick={toggleCircle}
                style={{
                  ...pill,
                  background: isCircle ? "var(--blue,#2563eb)" : "#fff",
                  color: isCircle ? "#fff" : "#333",
                  borderColor: isCircle ? "var(--blue,#2563eb)" : "#ddd",
                }}
              >
                ⭕ دائري
              </button>
            </div>
          </div>

          {/* Rotate */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <label style={edLabel}>🔄 التدوير</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <button onClick={() => rotate(-90)} style={iconBtn}>
                <RotateCcw size={17} />
              </button>
              <span style={badge}>{rotation}°</span>
              <button onClick={() => rotate(90)} style={iconBtn}>
                <RotateCw size={17} />
              </button>
            </div>
          </div>

          {/* Zoom */}
          <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
            <label style={edLabel}>🔍 تكبير / تصغير</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <ZoomOut size={15} color="#888" />
              <input
                type="range"
                min="0.5"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                style={{ flex: 1, accentColor: "var(--blue,#2563eb)" }}
              />
              <ZoomIn size={15} color="#888" />
              <span style={badge}>{Math.round(zoom * 100)}%</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            padding: "12px 18px 16px",
            borderTop: "1px solid #f0ede8",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "8px 18px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              border: "1.5px solid #ddd",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            إلغاء
          </button>
          <button
            onClick={handleConfirm}
            disabled={!completedCrop?.width}
            style={{
              padding: "8px 22px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              border: "none",
              background: "var(--blue,#2563eb)",
              color: "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
              opacity: completedCrop?.width ? 1 : 0.45,
            }}
          >
            <Check size={15} /> تطبيق التعديلات
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

// shared mini-styles للـ editor
const edLabel = { fontSize: 12, fontWeight: 600, color: "#666" };
const pill = {
  padding: "5px 13px",
  borderRadius: 20,
  fontSize: 12,
  fontWeight: 600,
  border: "1.5px solid #ddd",
  cursor: "pointer",
};
const iconBtn = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 38,
  height: 38,
  borderRadius: 10,
  border: "1.5px solid #ddd",
  background: "#fff",
  cursor: "pointer",
  color: "#333",
};
const badge = {
  fontSize: 12,
  fontWeight: 700,
  minWidth: 42,
  textAlign: "center",
  color: "#444",
};

// ─────────────────────────────────────────────────────────────────────────────
// ImagePickerModal (الرئيسي)
// ─────────────────────────────────────────────────────────────────────────────

export default function ImagePickerModal({
  current,
  onConfirm,
  onClose,
  allowVideo = false,
}) {
  const rules = allowVideo ? IMAGE_RULES_WITH_VIDEO : IMAGE_RULES;

  const [tab, setTab] = useState("upload");
  const [urlInput, setUrlInput] = useState(current || "");
  const [preview, setPreview] = useState(current || "");
  const [error, setError] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const fileRef = useRef();

  const hasChanged = preview && preview !== (current || "");
  const canEdit = preview && preview.startsWith("blob:");

  const handleFile = async (file) => {
    if (!file) return;
    setError("");
    const validationError = validateImageFile(file, rules);
    if (validationError) {
      setError(validationError);
      return;
    }
    try {
      const blobUrl = await toLocalPreview(file);
      setPreview(blobUrl);
      setUrlInput(blobUrl);
    } catch {
      setError("فشل تحميل الصورة — حاول مرة أخرى");
    }
  };

  const handleClose = () => {
    if (preview && preview !== (current || "") && preview.startsWith("blob:")) {
      revokeLocalUrl(preview);
    }
    onClose();
  };

  const handleEditorConfirm = (editedBlobUrl) => {
    if (preview && preview.startsWith("blob:")) revokeLocalUrl(preview);
    setPreview(editedBlobUrl);
    setUrlInput(editedBlobUrl);
    setEditOpen(false);
  };

  return (
    <>
      <div
        className="adm-modal-backdrop"
        onClick={(e) => e.target === e.currentTarget && handleClose()}
      >
        <div className="adm-modal">
          {/* Head */}
          <div className="adm-modal-head">
            <p className="adm-modal-title">تغيير الصورة</p>
            <button className="adm-modal-close" onClick={handleClose}>
              <X size={16} />
            </button>
          </div>

          {/* Preview */}
          {preview ? (
            <div style={{ position: "relative" }}>
              {isVideo(preview) ? (
                <video
                  src={preview}
                  className="adm-modal-preview"
                  controls
                  style={{
                    width: "100%",
                    borderRadius: 12,
                    marginBottom: 14,
                    maxHeight: 200,
                    display: "block",
                  }}
                />
              ) : (
                <img
                  loading="lazy"
                  src={preview}
                  className="adm-modal-preview"
                  alt="preview"
                />
              )}

              {/* زر تعديل — يظهر فقط على الصور المرفوعة محليًا (blob) لتفادي مشاكل CORS */}
              {!isVideo(preview) && canEdit && (
                <button
                  onClick={() => setEditOpen(true)}
                  style={{
                    position: "absolute",
                    bottom: 22,
                    left: 10,
                    background: "rgba(0,0,0,0.65)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "5px 11px",
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                  }}
                >
                  <Crop size={13} /> قص / تعديل
                </button>
              )}
            </div>
          ) : (
            <div
              style={{
                height: 150,
                borderRadius: 12,
                background: "var(--cream)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 14,
              }}
            >
              <Image size={36} color="var(--gray)" />
            </div>
          )}

          {/* Rules bar */}
          <div className="adm-img-rules-bar">
            <span>📐</span>
            <span>{IMAGE_RULES.hint}</span>
          </div>

          {/* Tabs */}
          <div className="adm-modal-tabs">
            <button
              className={`adm-modal-tab${tab === "upload" ? " active" : ""}`}
              onClick={() => setTab("upload")}
            >
              <Upload size={13} /> رفع صورة
            </button>
            <button
              className={`adm-modal-tab${tab === "url" ? " active" : ""}`}
              onClick={() => setTab("url")}
            >
              <Link size={13} /> رابط URL
            </button>
          </div>

          {tab === "upload" && (
            <div
              className="adm-modal-upload-area"
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFile(e.dataTransfer.files[0]);
              }}
            >
              <Upload size={28} color="var(--blue)" />
              <p>انقر أو اسحب صورة هنا</p>
              <p style={{ fontSize: 11, color: "var(--gray)" }}>
                {IMAGE_RULES.allowedLabel} · حتى {IMAGE_RULES.maxSizeMB} MB
              </p>
              <input
                ref={fileRef}
                type="file"
                accept={rules.allowedTypes.join(",")}
                onChange={(e) => handleFile(e.target.files[0])}
              />
            </div>
          )}

          {tab === "url" && (
            <div>
              <label className="adm-label">رابط الصورة</label>
              <input
                className="adm-input"
                value={urlInput}
                dir="ltr"
                onChange={(e) => {
                  setUrlInput(e.target.value);
                  setPreview(e.target.value);
                  setError("");
                }}
                placeholder="https://example.com/image.jpg"
              />
              <p style={{ fontSize: 11, color: "var(--gray)", marginTop: 6 }}>
                ⚠️ ميزة "قص/تعديل" غير متاحة لصور الروابط الخارجية بسبب قيود
                CORS
              </p>
            </div>
          )}

          {error && <div className="adm-img-error-bar">❌ {error}</div>}

          {/* Footer */}
          <div className="adm-modal-footer">
            <button className="adm-btn-secondary" onClick={handleClose}>
              إلغاء
            </button>
            <button
              className="adm-btn-primary"
              disabled={!hasChanged}
              onClick={() => onConfirm(preview || urlInput)}
            >
              <Check size={15} /> تأكيد
            </button>
          </div>
        </div>
      </div>

      {/* Editor — يُرندَر على document.body عبر portal */}
      {editOpen && canEdit && (
        <ImageEditorModal
          src={preview}
          onConfirm={handleEditorConfirm}
          onClose={() => setEditOpen(false)}
        />
      )}
    </>
  );
}
