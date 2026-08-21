import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { selectContact } from "../../store/contactSlice";

/* ══════════════════════════════════════════════════════════════
   ZHA — Floating Buttons
   • زر الواتساب      ← bottom-right  (مع pulse animation)
   • زر الرجوع للأعلى ← bottom-left
══════════════════════════════════════════════════════════════ */

export default function FloatingButtons() {
  const contact = useSelector(selectContact);
  const waNumber = String(contact?.social?.whatsapp || contact?.phone1 || "").replace(/\D/g, "");

  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
 
  const visible = "opacity-100 translate-y-0 scale-100";
  const hidden = "opacity-0 translate-y-4 scale-90 pointer-events-none";

  return (
    <>
      {/* ── زر الرجوع للأعلى — يسار ── */}
      <button
        title="العودة للأعلى"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-7 right-7 z-[2000] w-12 h-12 rounded-full
          bg-primary text-white
          flex items-center justify-center
          shadow-[0_6px_20px_rgba(0,119,182,0.35)]
          transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          hover:-translate-y-1 hover:scale-105 hover:bg-navy
          ${show ? visible : hidden}`}
      >
        <i className="fa-solid fa-arrow-up text-lg" />
      </button>

      {/* ── زر الواتساب — يمين ── */}
      <div
        className={`fixed bottom-6 left-7 z-[2000] transition-all duration-300 ${show && waNumber ? visible : hidden}`}
      >
        {/* حلقة الـ pulse */}
        <span className="wa-pulse" aria-hidden="true" />

        <button
          title="تواصل عبر واتساب"
          onClick={() => waNumber && window.open(`https://wa.me/${waNumber}`, "_blank")}
          className="relative w-[60px] h-[60px] rounded-full
            bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white
            flex items-center justify-center
            shadow-[0_8px_28px_rgba(37,211,102,0.45)]
            transition-all duration-300
            hover:scale-110 hover:shadow-[0_14px_36px_rgba(37,211,102,0.55)]"
        >
          <i className="fa-brands fa-whatsapp text-[28px]" />
        </button>
      </div>
    </>
  );
}
