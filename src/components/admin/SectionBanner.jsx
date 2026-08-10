const BANNER_THEMES = {
  services: {
    iconBg: "linear-gradient(135deg,#e0f0fb,#c5e8f5)",
    leftBar: "linear-gradient(180deg,#0077b6,#00b4d8)",
    borderColor: "rgba(0,180,216,0.2)",
    labelBg: "rgba(0,119,182,0.1)",
    labelColor: "#0077b6",
    decoBg: "radial-gradient(circle,#00b4d8,transparent)",
  },
  projects: {
    iconBg: "linear-gradient(135deg,#fff3e0,#ffdfb0)",
    leftBar: "linear-gradient(180deg,#fb8500,#ffb703)",
    borderColor: "rgba(251,133,0,0.2)",
    labelBg: "rgba(251,133,0,0.1)",
    labelColor: "#fb8500",
    decoBg: "radial-gradient(circle,#ffb703,transparent)",
  },
  why: {
    iconBg: "linear-gradient(135deg,#d8f3dc,#b7e4c7)",
    leftBar: "linear-gradient(180deg,#2d6a4f,#52b788)",
    borderColor: "rgba(45,106,79,0.2)",
    labelBg: "rgba(45,106,79,0.1)",
    labelColor: "#2d6a4f",
    decoBg: "radial-gradient(circle,#52b788,transparent)",
  },
};

/**
 * SectionBanner
 * @param {"services"|"projects"|"why"} variant
 * @param {string} icon   — emoji
 * @param {string} title
 * @param {string} desc   — يظهر تحت العنوان
 * @param {string} label  — الـ pill على الطرف الآخر
 */
export default function SectionBanner({
  variant = "services",
  icon,
  title,
  desc,
  label,
}) {
  const t = BANNER_THEMES[variant] ?? BANNER_THEMES.services;

  return (
     
  <></>
  );
}



export   function SectionBanner2({
  variant = "services",
  icon,
  title,
  desc,
  label,
}) {
  const t = BANNER_THEMES[variant] ?? BANNER_THEMES.services;

  return (
    <div className="adm-card">
      {/* ── رأس البطاقة ── */}
      <div
        className="adm-card-head"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          height:"85px",
          position: "relative",
          overflow: "hidden",
          direction: "rtl",
        }}
      >
        {/* شريط جانبي ملوّن (يمين في RTL) */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: 4,
             background: t.leftBar,
          }}
        />

        {/* دائرة ديكور خلفية */}
       
        {/* الأيقونة */}
        <span className="adm-card-head-icon" style={{ position: "relative", zIndex: 1 }}>
          {icon}
        </span>

        {/* العنوان + الوصف — يأخذ المساحة الكاملة */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            position: "relative",
            zIndex: 1,
          }}
        >
          <span className="adm-card-head-title" style={{ lineHeight: 1.3 }}>
            {title}
          </span>
         {desc && (
            <span
             className="adm-label"
            >
              {desc}
            </span>
          )}
        </div>

        {/* الـ pill — طرف اليسار (نهاية الـ flex في RTL) */}
        {label && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 800,
              padding: "4px 11px",
              borderRadius: 20,
              background: t.labelBg,
              color: t.labelColor,
              flexShrink: 0,
              letterSpacing: 0.3,
              position: "relative",
              zIndex: 1,
            }}
          >
            {label}
          </span>
        )}
      </div>
 
    </div>
  );
}




 

 