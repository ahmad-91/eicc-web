

import { SkBlock } from "./zhaakelton";
import React from "react";

function SkLine({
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

/* ── سكيلتون قسم المجموعات ── */
 export function GroupsContentSkeleton() {
  return (
    < >
 
        {/* التابات */}
        <div className="flex gap-2 border-b border-slate-200 mb-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <SkBlock key={i} w="120px" h="44px" rounded="8px 8px 0 0" />
          ))}
        </div>

        {/* الكروت */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="card-surface bg-white border border-slate-100 p-6 flex flex-col items-center text-center gap-3"
            >
              <SkBlock w="56px" h="56px" rounded="100%" />
              <div className="w-full flex flex-col items-center gap-2">
                <SkLine w="80%" h="14px" rounded="6px" />
                <SkLine w="40%" h="12px" rounded="6px" />
              </div>
            </div>
          ))}
        </div>

      </>
   );
}

/* ── سكيلتون قسم الأعضاء ── */
export function MembersContentSkeleton() {
  return (
    < >

        {/* الكروت */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card-surface overflow-hidden">
              {/* الصورة */}
              <SkBlock w="100%" h="220px" rounded="0" />
              {/* المعلومات */}
              <div className="p-2 flex flex-col items-center gap-2 mt-1">
                <SkLine w="75%" h="13px" rounded="6px" />
                <SkLine w="55%" h="11px" rounded="6px" />
                <SkLine w="45%" h="10px" rounded="6px" />
              </div>
            </div>
          ))}
        </div>

      </ >
   );
}

/* ── التصدير الرئيسي ── */
export function TeamSectionSkeleton() {
  return (
    <>
      <GroupsContentSkeleton />
      <MembersContentSkeleton />
    </>
  );
}