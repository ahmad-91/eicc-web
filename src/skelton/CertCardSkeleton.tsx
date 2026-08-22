/* ── CertCardSkeleton — سكيلتون مطابق لـ CertCard ── */
import React from "react";
import { SkBlock ,SkLine} from "./zhaakelton";
 export function CertCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div data-aos="fade-up" data-aos-delay={delay}>
      <div className="relative block overflow-hidden rounded-xl border border-primary/10 bg-white shadow-[0_3px_10px_rgba(15,17,71,0.06),0_1px_2px_rgba(15,17,71,0.04)]">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          {/* الصورة */}
          <SkBlock w="100%" h="100%" rounded="0" />

          {/* badge */}
          <SkLine
            w="60px"
            h="24px"
            rounded="100px"
            className="absolute top-3 right-3 z-[3] !bg-white/70"
          />

          {/* التدرج السفلي */}
          <div className="absolute inset-x-0 bottom-0 z-[1] h-28 bg-gradient-to-t from-black/70 to-transparent" />

          {/* teaser: العنوان + الوصف */}
          <div className="absolute inset-x-0 bottom-0 z-[2] p-5 flex flex-col gap-2">
            <SkLine w="70%" h="16px" rounded="6px" className="!bg-white/40" />
            <SkLine w="45%" h="12px" rounded="6px" className="!bg-white/25" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="mt-8 grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <CertCardSkeleton key={i} delay={(i + 1) * 100} />
      ))}
    </div>
  );
}
