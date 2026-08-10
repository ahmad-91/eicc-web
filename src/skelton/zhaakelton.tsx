import React, { useEffect, useState } from "react";

/* ════════════════════════════════════════════════════════════════
   zhaakelton.tsx — سكيلتون صفحة ZHA (نسخة كاملة)
   ════════════════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────────────
   Helpers
   ────────────────────────────────────────────────────────────── */

export function SkLine({
  w = "100%",
  h = "14px",
  rounded = "8px",
  className = "",
}: {
  w?: string;
  h?: string;
  rounded?: string;
  className?: string;
}) {
  return (
    <span
      className={`sk block ${className}`}
      style={{ width: w, height: h, borderRadius: rounded }}
    />
  );
}

export function SkBlock({
  w = "100%",
  h = "100%",
  rounded = "16px",
  className = "",
  style,
}: {
  w?: string;
  h?: string;
  rounded?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      className={`sk block ${className}`}
      style={{ width: w, height: h, borderRadius: rounded, ...style }}
    />
  );
}

function SkCircle({
  size = "48px",
  className = "",
}: {
  size?: string;
  className?: string;
}) {
  return (
    <span
      className={`sk sk-circle block ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

 /* ════════════════════════════════════════════════════════════════
   AboutPreviewSkeleton
   ════════════════════════════════════════════════════════════════ */

export function AboutPreviewSkeleton() {
  return (
    <section className="py-[88px] px-[5%]">
      <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* الصورة — order-2 */}
        <div className="order-2 md:order-2 relative">
          {/* الصورة الرئيسية */}
          <SkBlock w="100%" h="420px" rounded="24px" />

          {/* شارة ISO */}
          <div className="absolute bottom-6 left-6 bg-white dark:bg-darksurface rounded-2xl shadow-lift px-4 py-3 flex items-center gap-3 max-w-[240px]">
            <SkBlock w="44px" h="44px" rounded="12px" className="shrink-0" />
            <div className="flex flex-col gap-2 flex-1">
              <SkLine w="90px" h="12px" rounded="5px" />
              <SkLine w="120px" h="10px" rounded="5px" />
            </div>
          </div>
        </div>

        {/* النص — order-1 */}
        <div className="order-1 md:order-1 flex flex-col">

          {/* Kicker */}
          <SkLine w="80px" h="13px" rounded="100px" className="mb-4" />

          {/* العنوان */}
          <SkLine w="75%" h="36px" rounded="8px" className="mb-2" />
          <SkLine w="55%" h="36px" rounded="8px" className="mb-6" />

          {/* الوصف */}
          <div className="flex flex-col gap-[10px] mt-2">
            <SkLine w="100%" h="14px" rounded="6px" />
            <SkLine w="97%"  h="14px" rounded="6px" />
            <SkLine w="90%"  h="14px" rounded="6px" />
            <SkLine w="70%"  h="14px" rounded="6px" />
          </div>

          {/* الإحصائيات */}
          <div className="mt-8 grid grid-cols-3 gap-5 bg-white/50 dark:bg-white/5 p-4 rounded-3xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl p-4">
                {/* أيقونة */}
                <SkBlock w="30px" h="30px" rounded="8px" className="shrink-0" />
                <div className="flex flex-col gap-2">
                  {/* الرقم */}
                  <SkLine w="40px" h="22px" rounded="6px" />
                  {/* التسمية */}
                  <SkLine w="55px" h="10px" rounded="5px" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
  
/* ════════════════════════════════════════════════════════════════
   VmvSkeleton
   ════════════════════════════════════════════════════════════════ */
export function VmvSkeleton() {
  return (
    <div className="vmv-grid grid grid-cols-1 md:grid-cols-3 gap-6">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="sticky-card">

          {/* الهيدر: أيقونة + تاق + عنوان */}
          <div className="sticky-card-head">
            <SkBlock w="44px" h="44px" rounded="12px" className="shrink-0" />
            <div className="flex flex-col gap-2 flex-1">
              <SkLine w="60px" h="11px" rounded="100px" />
              <SkLine w="120px" h="18px" rounded="6px" />
            </div>
          </div>

          {/* الجسم */}
          <div className="flex flex-col gap-[10px] mt-4">
            <SkLine w="100%" h="13px" rounded="6px" />
            <SkLine w="95%"  h="13px" rounded="6px" />
            <SkLine w="85%"  h="13px" rounded="6px" />
            <SkLine w="65%"  h="13px" rounded="6px" />
          </div>

          {/* chips — تظهر فقط في الكارد الثالث */}
          {i === 2 && (
            <div className="vmv-chips mt-4">
              {Array.from({ length: 5 }).map((_, j) => (
                <SkBlock key={j} w="90px" h="28px" rounded="100px" />
              ))}
            </div>
          )}

        </div>
      ))}
    </div>
  );
}
/* ════════════════════════════════════════════════════════════════
   MarqueeSkeleton — سكيلتون قسم شعارات العملاء (Marquee)
   ════════════════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════════════════
   MarqueeSkeleton — سكيلتون قسم شعارات العملاء (clients4)
   ════════════════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════════════════════════
   MarqueeSkeleton — سكيلتون قسم شعارات العملاء (clients4)
   ════════════════════════════════════════════════════════════════ */
export function MarqueeSkeleton() {
  return (
    <div className="clients4">
      <div className="container-fluid">
        <div className="clients-slider">
          <div className="clients-track static-track flex justify-start gap-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="clients-slide flex items-center justify-center flex-1 m-0 p-0 min-w-0"
              >
                <SkBlock
                  w="100%"
                  h="100%"
                  rounded="16px"
                  className="!bg-black/[0.06] h-full w-full block"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
} 

  export function ProjectCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <article className="proj-card h-100" data-aos="fade-up" data-aos-delay={delay}>

      {/* الصورة */}
      <div className="proj-img-wrap">
        <SkBlock w="100%" h="100%" rounded="0" />
      </div>

      {/* veil */}
      <div className="proj-base-veil" />

      {/* status badge */}
      <SkLine
        w="64px"
        h="24px"
        rounded="100px"
        className="proj-status !bg-white/20"
      />

      {/* teaser */}
      <div className="proj-teaser">
        <SkLine w="60%" h="18px" rounded="6px" className="!bg-white/30 mb-3" />
        <div className="teaser-meta flex gap-3">
          <SkLine w="80px" h="12px" rounded="5px" className="!bg-white/20" />
          <SkLine w="70px" h="12px" rounded="5px" className="!bg-white/20" />
        </div>
      </div>

    </article>
  );
}
 
/* ══
══════════════════════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════════════════════════ */

export function FooterSkeleton() {
  return (
    <footer className=" border-t bg-navy dark:bg-darkbg text-white px-[5%] pt-16 pb-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:2fr_1fr_0.6fr_1.2fr] gap-10 lg:gap-12 mb-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex flex-col items-start gap-0 mb-4 mt-0 mb-0">
            <img
              src="/logo22.png"
              alt=""
              className="w-[110px] h-auto object-contain"
            />
            <span className="text-sm font-bold text-white">
             </span>
          </div>
          <div className="text-sm text-white/55 leading-loose mb-6 mt-6 max-w-xs">
            <ul className="flex flex-col gap-3">
              {Array.from({ length: 2 }).map((_, i) => (
                <li key={i}>
                  <SkLine
                    w={i % 2 ? "65%" : "85%"}
                    h="11px"
                    className="!bg-white/10"
                  />
                </li>
              ))}
            </ul>{" "}
          </div>
          <div className="flex gap-2.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <SkBlock
                key={i}
                w="42px"
                h="42px"
                rounded="10px"
                className="!bg-white/10"
              />
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5">خدماتنا</h4>
          <ul className="flex flex-col gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i}>
                <SkLine
                  w={i % 2 ? "65%" : "85%"}
                  h="11px"
                  className="!bg-white/10"
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-5">روابط سريعة</h4>
          <ul className="flex flex-col gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <li key={i}>
                <SkLine
                  w={i % 2 ? "45%" : "65%"}
                  h="11px"
                  className="!bg-white/10"
                />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-5">تواصل معنا</h4>
          <ul className="flex flex-col gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <li key={i} className="flex items-start gap-3">
                <SkBlock
                  w="28px"
                  h="28px"
                  rounded="7px"
                  className="shrink-0 !bg-white/10"
                />
                <span className="flex-1 pt-1">
                  <SkLine w="80%" h="10px" className="!bg-white/10" />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
       </div>
    </footer>
  );
}

 export function ContactSkeleton() {
  return (
    <>
      <div className="grid lg:grid-cols-[50%_50%] gap-8 items-stretch">

        {/* الكروت */}
        <div className="flex flex-col gap-4 order-2 lg:order-1">
          <div className="mb-2 flex flex-col gap-2">
            <SkLine w="160px" h="28px" rounded="8px" />
            <SkLine w="100%" h="12px" rounded="6px" />
            <SkLine w="80%"  h="12px" rounded="6px" />
          </div>

          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl py-5 flex flex-row items-start gap-3">
              <SkBlock w="48px" h="48px" rounded="10px" className="shrink-0" />
              <div className="flex flex-col gap-2 flex-1 pt-1">
                <SkLine w="90px"  h="14px" rounded="6px" />
                <SkLine w="160px" h="11px" rounded="6px" />
                {(i === 0 || i === 3) && (
                  <SkLine w="130px" h="11px" rounded="6px" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* الفورم */}
        <div className="h-full bg-white rounded-2xl shadow-[0_10px_30px_rgba(43,37,133,0.12)] py-10 md:py-12 px-8 md:px-10 flex flex-col gap-5 order-1 lg:order-2">
          <div className="mb-2 flex flex-col gap-2">
            <SkLine w="180px" h="28px" rounded="8px" />
            <SkLine w="100%" h="12px" rounded="6px" />
            <SkLine w="70%"  h="12px" rounded="6px" />
          </div>

          {/* حقول × 3 */}
          {Array.from({ length: 3 }).map((_, i) => (
            <SkBlock key={i} w="100%" h="48px" rounded="12px" />
          ))}

          {/* textarea — flex-1 + min-h مطابق للأصل */}
          <div className="flex flex-col gap-2 flex-1">
            <SkBlock
              w="100%"
              h="100%"
              rounded="12px"
              style={{ minHeight: 140 }}
            />
          </div>

          {/* زر */}
          <SkBlock w="100%" h="52px" rounded="100px" />
        </div>

      </div>

      {/* الخريطة — نفس h-[350px] و rounded-2xl الأصل */}
      <div className="mt-8 h-[350px] rounded-2xl overflow-hidden">
        <SkBlock w="100%" h="100%" rounded="16px" />
      </div>
    </>
  );
}
function PhotoGallerySkeleton() {
  return (
    <div>
      <div className="relative rounded-[20px] overflow-hidden bg-white dark:bg-darksurface border border-sky/10 dark:border-sky/15 shadow-soft aspect-[4/3]">
        <SkBlock w="100%" h="100%" rounded="0px" />

        {/* أسهم التنقل */}
        <span className="absolute top-1/2 -translate-y-1/2 right-4 w-11 h-11 rounded-full !bg-white/40 dark:!bg-darksurface/40 block" />
        <span className="absolute top-1/2 -translate-y-1/2 left-4 w-11 h-11 rounded-full !bg-white/40 dark:!bg-darksurface/40 block" />

        {/* dots */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-20">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className={`h-2.5 rounded-full !bg-white/50 block ${i === 0 ? "w-7" : "w-2.5"}`}
            />
          ))}
        </div>
      </div>

      {/* thumbnails */}
      <div className="grid grid-cols-4 gap-3 mt-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkBlock key={i} w="100%" rounded="12px" style={{ aspectRatio: "1/1" }} />
        ))}
      </div>
    </div>
  );
}

export function ProjectDetailHeroSkeleton() {
  return (
    <section className="relative overflow-hidden text-white py-24 md:py-32 px-[5%]">
      {/* Background — نفس التدرج، بدون صورة */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-primary to-navy" />

      {/* Overlays — نفس الأصلي بالضبط */}
      <div className="absolute inset-0 page-hero-overlay" aria-hidden />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #a5b4fc 0, transparent 40%), radial-gradient(circle at 80% 70%, #6366f1 0, transparent 40%)",
        }}
        aria-hidden
      />
      <div className="hero-light-sweep" aria-hidden />

      {/* Content */}
      <div className="relative max-w-[1280px] mx-auto text-center">
        {/* tag skeleton */}
        <span className="hero-fade inline-block mb-5">
          <SkLine w="110px" h="26px" rounded="100px" className="!bg-white/15" />
        </span>

        {/* title skeleton */}
        <h1 className="mb-4 flex flex-col items-center gap-3">
          <SkLine w="380px" h="42px" rounded="10px" className="!bg-white/25 max-w-[80vw]" />
        </h1>

        {/* subtitle skeleton */}
        <div className="hero-fade max-w-2xl mx-auto flex flex-col items-center gap-2" style={{ animationDelay: ".25s" }}>
          <SkLine w="280px" h="14px" rounded="6px" className="!bg-white/15" />
          <SkLine w="200px" h="14px" rounded="6px" className="!bg-white/15" />
        </div>

        {/* Breadcrumb skeleton — نفس الشكل والـ pill */}
        <nav
          className="crumb hero-fade mt-8 inline-flex mx-auto items-center gap-2 text-xs md:text-sm text-white/70 bg-white/10 backdrop-blur px-4 py-2 rounded-full ring-1 ring-white/20"
          style={{ animationDelay: ".4s" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <SkBlock w="14px" h="14px" rounded="4px" className="!bg-white/25" />
            <SkLine w="55px" h="11px" rounded="4px" className="!bg-white/20" />
          </span>
          <span className="opacity-40 select-none">/</span>
          <SkLine w="70px" h="11px" rounded="4px" className="!bg-white/20" />
          <span className="opacity-40 select-none">/</span>
          <SkLine w="90px" h="11px" rounded="4px" className="!bg-white/25" />
        </nav>
      </div>
    </section>
  );
}export function ProjectDetailSkeleton() {
  return (
    <div dir="rtl" className="font-cairo bg-cream dark:bg-darkbg min-h-screen">

      {/* Hero */}
      <ProjectDetailHeroSkeleton/>

      <section className="px-[5%] pt-8 pb-16">
        <div className="max-w-[1300px] mx-auto grid grid-cols-[1.1fr_1fr] gap-[52px] items-start max-[980px]:grid-cols-1 max-[980px]:gap-8">

         <PhotoGallerySkeleton />

          {/* ─── معلومات المشروع ─── */}
          <div className="mt-4">

            {/* status badge */}
            <div className="mb-5">
              <SkLine w="90px" h="30px" rounded="100px" />
            </div>

            {/* العنوان */}
            <SkLine w="70%" h="30px" rounded="8px" className="mb-2" />
            <SkLine w="40%" h="30px" rounded="8px" />

            {/* الكروت */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 bg-white dark:bg-darksurface border border-sky/10 dark:border-sky/15 rounded-2xl px-4 py-3 shadow-sm ${
                    i === 4 ? "col-span-2" : ""
                  }`}
                >
                  <SkBlock w="40px" h="40px" rounded="12px" className="shrink-0" />
                  <div className="flex flex-col gap-2 flex-1">
                    <SkLine w="50px" h="10px" rounded="5px" />
                    <SkLine w={i === 4 ? "60%" : "80%"} h="14px" rounded="6px" />
                  </div>
                </div>
              ))}
            </div>

            {/* وصف المشروع */}
            <div className="mt-8 pt-7 border-t border-sky/10 dark:border-sky/15">
              <div className="flex items-center gap-2 mb-4">
                <SkBlock w="4px" h="18px" rounded="4px" />
                <SkLine w="110px" h="16px" rounded="6px" />
              </div>
              <div className="flex flex-col gap-[10px]">
                <SkLine w="100%" h="14px" rounded="6px" />
                <SkLine w="97%"  h="14px" rounded="6px" />
                <SkLine w="90%"  h="14px" rounded="6px" />
                <SkLine w="94%"  h="14px" rounded="6px" />
                <SkLine w="70%"  h="14px" rounded="6px" />
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
/* ════════════════════════════════════════════════════════════════
   FLOATING BUTTONS
   ════════════════════════════════════════════════════════════════ */

 
/* ════════════════════════════════════════════════════════════════
   SKELETON
   ════════════════════════════════════════════════════════════════ */

 /* ─── helper مش موجود في الملف الأصلي، أضفناه للـ features ─── */

/* ════════════════════════════════════════════════════════════════
   ZhaPageSkeleton
   ════════════════════════════════════════════════════════════════ */

 