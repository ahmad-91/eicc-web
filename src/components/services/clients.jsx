import React from "react";
import { useTranslation } from "react-i18next";

export default function ClientsSection({ clients = [], direction }) {
  const { t, i18n } = useTranslation();
  const locale = i18n.language?.startsWith("ar") ? "ar" : "en";

  if (!clients.length) {
    return (
      <div id="clients4" className={`clients4 ${locale === "ar" ? "rtl" : "ltr"}`}>
        <div className="container-fluid">
          <p className="text-center text-sm text-navy/70 dark:text-white/80">{t("clientsSection.empty")}</p>
        </div>
      </div>
    );
  }

  const MIN_ITEMS_FOR_ANIMATION = 5;
  const shouldAnimate = clients.length >= MIN_ITEMS_FOR_ANIMATION;

  // كرري العناصر بس إذا رح نحرك الشريط (يمنع الفراغ بالأنيميشن)
  const MIN_ITEMS = 16;
  const repeatedClients = !shouldAnimate
    ? clients
    : clients.length >= MIN_ITEMS
    ? clients
    : Array.from(
        { length: Math.ceil(MIN_ITEMS / clients.length) },
        () => clients
      ).flat();

const renderItem = (item, index) => (
  <div
    key={`${item.id ?? item.name}-${index}`}
    className="clients-slide flex items-center justify-center"
  >
    {item.image ? (
      <img
        src={item.image}
        alt={item.name || ""}
        className="bg-contain max-w-[150px] max-h-[60px] opacity-90 hover:opacity-100 transition-opacity"
      />
    ) : (
      <span className="text-sm font-bold text-navy/70 hover:text-primary transition-colors max-w-[150px] text-center px-4 leading-snug">
        {item.name}
      </span>
    )}
  </div>
);  return (
    <div
      id="clients4"
      className={`clients4    ${locale === "ar" ? "rtl" : "ltr"} ${
        !shouldAnimate ? "no-animate" : ""
      }`}
    >
      <div className="container-fluid" data-aos="fade-up" data-aos-delay="100">
        {/* Track 1 */}
        <div className="clients-slider">
          {direction === "right" && (
            <div
              className={`clients-track track-1 ${!shouldAnimate ? "static-track" : ""}`}
              data-aos="fade-right"
              data-aos-delay="200"
            >
              {repeatedClients.map(renderItem)}
            </div>
          )}
          {direction === "left" && (
            <div
              className={`clients-track track-2 ${!shouldAnimate ? "static-track" : ""}`}
              data-aos="fade-left"
              data-aos-delay="300"
            >
              {repeatedClients.slice().reverse().map(renderItem)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}