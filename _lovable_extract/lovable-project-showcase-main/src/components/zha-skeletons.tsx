// Skeleton loaders matching the real ZHA page layout exactly.
// Section/Footer titles are REAL (static), only data-driven parts shimmer.

const ZSK_STYLE = `
@keyframes zskLight { 0% { background-position: -700px 0 } 100% { background-position: 700px 0 } }
.zsk {
  display: block;
  border-radius: 8px;
  background: linear-gradient(90deg, #d4ecf7 0%, #e9f6fc 42%, #d4ecf7 84%);
  background-size: 700px 100%;
  animation: zskLight 1.55s ease-in-out infinite;
}
.dark .zsk {
  background: linear-gradient(90deg, rgba(255,255,255,.05) 0%, rgba(255,255,255,.13) 42%, rgba(255,255,255,.05) 84%);
  background-size: 700px 100%;
}
.zsk-d {
  display: block;
  border-radius: 8px;
  background: linear-gradient(90deg, rgba(255,255,255,.06) 0%, rgba(255,255,255,.20) 42%, rgba(255,255,255,.06) 84%);
  background-size: 700px 100%;
  animation: zskLight 1.55s ease-in-out infinite;
}
.zsk-d1 { animation-delay: .12s }
.zsk-d2 { animation-delay: .24s }
.zsk-d3 { animation-delay: .36s }
`;

const S = ({ w, h, r = 8, cls = "", style = {} }: { w?: string | number; h?: string | number; r?: number; cls?: string; style?: React.CSSProperties }) => (
  <span className={`zsk ${cls}`} style={{ width: w, height: h, borderRadius: r, ...style }} />
);
const SD = ({ w, h, r = 8, cls = "", style = {} }: { w?: string | number; h?: string | number; r?: number; cls?: string; style?: React.CSSProperties }) => (
  <span className={`zsk-d ${cls}`} style={{ width: w, height: h, borderRadius: r, ...style }} />
);

/* ─────────── NAV ─────────── */
export function NavSkeleton() {
  return (
    <nav className="fixed top-0 inset-x-0 z-[1000] h-[76px] flex items-center justify-between px-[5%] backdrop-blur-md bg-white/85 dark:bg-darksurface/90 border-b border-primary/10 dark:border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-primary to-sky flex items-center justify-center text-white font-black text-lg shadow-md">ZHA</div>
        <div className="flex flex-col leading-tight">
          <span className="text-[17px] font-extrabold text-navy dark:text-white">الحاج علي الذهبية</span>
          <span className="text-[11px] font-medium text-primary dark:text-sky">ZHA Engineering Solutions</span>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-4">
        {Array.from({ length: 5 }).map((_, i) => <S key={i} w={70} h={14} />)}
      </div>
      <div className="flex items-center gap-2">
        <S w={40} h={40} r={10} />
        <S w={112} h={40} r={10} cls="hidden md:block" />
      </div>
    </nav>
  );
}

/* ─────────── HERO ─────────── */
export function HeroSkeleton() {
  return (
    <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #03045e 0%, #0077b6 54%, #00b4d8 100%)" }} />
      <div className="relative z-10 w-full px-[8%] max-w-[900px] mx-auto">
        <div className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 mb-7 border" style={{ background: "rgba(144,224,239,.11)", borderColor: "rgba(144,224,239,.24)" }}>
          <span className="w-[7px] h-[7px] rounded-full" style={{ background: "rgba(144,224,239,.5)" }} />
          <SD w={205} h={13} r={6} />
        </div>
        <div className="flex flex-col gap-3.5 mb-6">
          <SD w="50%" h={56} r={10} style={{ maxWidth: 248 }} />
          <SD w="74%" h={56} r={10} cls="zsk-d1" style={{ maxWidth: 400 }} />
          <SD w="60%" h={56} r={10} cls="zsk-d2" style={{ maxWidth: 306 }} />
        </div>
        <div className="flex flex-col gap-2 mb-10 max-w-[580px]">
          <SD w="100%" h={15} />
          <SD w="87%" h={15} cls="zsk-d1" />
          <SD w="65%" h={15} cls="zsk-d2" />
        </div>
        <div className="flex gap-4 flex-wrap">
          <SD w={170} h={52} r={12} style={{ background: "linear-gradient(90deg, rgba(251,133,0,.18) 0%, rgba(255,183,3,.36) 42%, rgba(251,133,0,.18) 84%)", backgroundSize: "700px 100%" }} />
          <SD w={170} h={52} r={12} cls="zsk-d1" />
        </div>
      </div>
    </section>
  );
}

/* ─────────── ABOUT ─────────── */
export function AboutSkeleton() {
  return (
    <section className="bg-white dark:bg-darksurface py-24 px-[5%]">
      <div className="max-w-[1280px] mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div className="flex flex-col">
          <S w={90} h={34} r={100} cls="mb-6" />
          <div className="flex flex-col gap-2.5 mb-6">
            <S w="78%" h={36} r={10} />
            <S w="55%" h={36} r={10} cls="zsk-d1" />
          </div>
          <div className="flex flex-col gap-2 mb-9">
            <S w="100%" h={14} /><S w="96%" h={14} cls="zsk-d1" /><S w="88%" h={14} cls="zsk-d2" /><S w="74%" h={14} cls="zsk-d1" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[0,1,2,3].map(i => (
              <div key={i} className="feat-card" style={{ pointerEvents: "none" }}>
                <S w={44} h={44} r={12} />
                <div className="flex-1 flex flex-col gap-2">
                  <S w="62%" h={14} /><S w="100%" h={12} /><S w="78%" h={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <S w="100%" h={520} r={28} />
          <div className="absolute top-7 left-7 w-[120px] h-[86px] rounded-[20px] flex flex-col items-center justify-center gap-1.5 p-4" style={{ background: "linear-gradient(135deg, rgba(255,183,3,.15), rgba(251,133,0,.15))" }}>
            <S w={52} h={38} r={8} /><S w={72} h={12} cls="zsk-d1" />
          </div>
          <S w={200} h={160} r={20} cls="zsk-d2 absolute -bottom-7 -right-7 border-[5px] border-white dark:border-darksurface" />
        </div>
      </div>
    </section>
  );
}

/* ─────────── VMM ─────────── */
export function VmmSkeleton() {
  return (
    <div className="max-w-[1280px] mx-auto dark:bg-darkbg py-20 px-[5%]">
      <div className="grid md:grid-cols-3 gap-5">
        {[0,1,2].map(i => (
          <div key={i} className="card-surface p-9 flex flex-col gap-4">
            <S w={58} h={58} r={14} cls={`zsk-d${i}`} />
            <S w="42%" h={11} cls={`zsk-d${i}`} />
            <S w="68%" h={19} r={9} cls={`zsk-d${i}`} />
            <div className="flex flex-col gap-2 mt-1">
              <S w="100%" h={13} cls={`zsk-d${i}`} />
              <S w="92%" h={13} cls={`zsk-d${i}`} />
              <S w="76%" h={13} cls={`zsk-d${i}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────── SERVICES ─────────── */
export function ServicesSkeleton() {
  return (
    <section className="bg-white dark:bg-darksurface py-24 px-[5%]">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="section-tag">مجالات عملنا</span>
        <h2 className="section-title">حلول هندسية<br /><em>متكاملة لكل احتياجاتك</em></h2>
        <p className="section-desc">نقدم طيفاً واسعاً من الخدمات الهندسية المتخصصة بأعلى معايير الجودة والكفاءة</p>
      </div>
      <div className="max-w-[1280px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[0,1,2,3].map(i => (
          <div key={i} className="card-surface overflow-hidden">
            <S w="100%" h={210} r={0} cls={`zsk-d${i}`} />
            <div className="px-6 pb-7 relative">
              <S w={64} h={64} r={18} cls={`zsk-d${i} block border-4 border-white dark:border-darksurface`} style={{ marginTop: -32, marginBottom: 16 }} />
              <div className="flex flex-col gap-2 mb-5">
                <S w="65%" h={18} cls={`zsk-d${i}`} />
                <S w="100%" h={13} cls={`zsk-d${i}`} />
                <S w="88%" h={13} cls={`zsk-d${i}`} />
                <S w="72%" h={13} cls={`zsk-d${i}`} />
              </div>
              <S w={105} h={14} cls={`zsk-d${i}`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────── WHY ─────────── */
export function WhySkeleton() {
  return (
    <section className="bg-cream dark:bg-darkbg py-24 px-[5%]">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="section-tag">لماذا نحن</span>
        <h2 className="section-title">ما يميز <em>ZHA</em></h2>
        <p className="section-desc">قيم نلتزم بها في كل مشروع نتولاه</p>
      </div>
      <div className="max-w-[1280px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[0,1,2,3].map(i => (
          <div key={i} className="card-surface p-7 flex flex-col items-center text-center gap-3">
            <S w={64} h={64} r={16} cls={`zsk-d${i}`} />
            <S w="65%" h={16} cls={`zsk-d${i}`} />
            <S w="100%" h={13} cls={`zsk-d${i}`} />
            <S w="90%" h={13} cls={`zsk-d${i}`} />
            <S w="72%" h={13} cls={`zsk-d${i}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
 /* ─────────── PRODUCTS ─────────── */
export function ProductsSkeleton() {
  return (
    <section className="bg-white dark:bg-darkbg py-[90px] px-[5%]">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="section-tag">منتجاتنا</span>
        <h2 className="section-title">معدات وتجهيزات<br /><em>بجودة موثوقة</em></h2>
        <p className="section-desc">تشكيلة من المعدات والمستلزمات الأصلية التي نعتمدها في مشاريعنا</p>
      </div>
      <div className="max-w-[1300px] mx-auto grid md:grid-cols-[220px_1fr] gap-9 items-start">
        <aside className="bg-cream dark:bg-darksurface rounded-[20px] p-6 border border-sky/15">
          <S w="70%" h={16} cls="mb-4" />
          <div className="flex flex-col gap-2.5">
            {Array.from({ length: 6 }).map((_, i) => <S key={i} w="100%" h={40} r={12} />)}
          </div>
        </aside>
        <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(200px,1fr))]">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="prod-card" style={{ pointerEvents: "none" }}>
              <S w="100%" h={160} r={0} />
              <div className="p-4 flex flex-col gap-2">
                <S w="80%" h={14} /><S w="55%" h={12} />
                <div className="flex items-center justify-between mt-2">
                  <S w={60} h={16} /><S w={60} h={26} r={8} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROJECTS ─────────── */
export function ProjectsSkeleton() {
  return (
    <section className="bg-white dark:bg-darksurface py-24 px-[5%]">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="section-tag">مشاريعنا</span>
        <h2 className="section-title">أحدث <em>مشاريعنا المنجزة</em></h2>
        <p className="section-desc">نخبة من المشاريع التي نفذناها بدقة واحترافية عالية</p>
      </div>
      <div className="flex items-center justify-center gap-3 flex-wrap mb-10">
        {[0,1,2,3].map(i => <S key={i} w={70} h={34} r={100} />)}
      </div>
      <div className="max-w-[1280px] mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[0,1,2,3].map(i => <S key={i} w="100%" h={256} r={16} cls={`zsk-d${i}`} />)}
      </div>
    </section>
  );
}

/* ─────────── CTA ─────────── */
export function CtaSkeleton() {
  return (
    <section className="bg-cream dark:bg-darkbg py-24 px-[5%]">
      <div className="max-w-4xl mx-auto rounded-[32px] px-8 py-16 md:py-20 flex flex-col items-center gap-5" style={{ background: "linear-gradient(135deg, #0077b6, #00b4d8)" }}>
        <SD w="70%" h={36} r={10} />
        <SD w="50%" h={14} cls="zsk-d1" />
        <SD w={240} h={52} r={16} cls="zsk-d2" />
      </div>
    </section>
  );
}

/* ─────────── CONTACT ─────────── */
export function ContactSkeleton() {
  return (
    <section className="bg-white dark:bg-darksurface py-24 px-[5%]">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="section-tag">تواصل معنا</span>
        <h2 className="section-title">نحن هنا<br /><em>لخدمتك دائماً</em></h2>
        <p className="section-desc">تواصل مع فريقنا المتخصص للحصول على استشارة مجانية أو عرض سعر مخصص لمشروعك</p>
      </div>
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-8 items-stretch">
        <div className="flex flex-col gap-5">
          <div className="grid sm:grid-cols-2 gap-4">
            {[0,1,2,3].map(i => (
              <div key={i} className="card-surface p-5 flex flex-col gap-3">
                <S w={54} h={54} r={16} cls={`zsk-d${i}`} />
                <S w="55%" h={14} cls={`zsk-d${i}`} />
                <S w="90%" h={12} cls={`zsk-d${i}`} />
                <S w="75%" h={12} cls={`zsk-d${i}`} />
              </div>
            ))}
          </div>
          <S w="100%" h={240} r={18} cls="flex-1" />
        </div>
        <div className="card-surface p-8 md:p-10 flex flex-col gap-4">
          <S w="40%" h={22} r={9} />
          <S w="65%" h={14} />
          <div className="grid sm:grid-cols-2 gap-4 mt-3">
            <div className="flex flex-col gap-2"><S w={80} h={13} /><S w="100%" h={46} r={12} /></div>
            <div className="flex flex-col gap-2"><S w={90} h={13} cls="zsk-d1" /><S w="100%" h={46} r={12} cls="zsk-d1" /></div>
          </div>
          <div className="flex flex-col gap-2"><S w={120} h={13} /><S w="100%" h={46} r={12} /></div>
          <div className="flex flex-col gap-2"><S w={100} h={13} cls="zsk-d1" /><S w="100%" h={46} r={12} cls="zsk-d1" /></div>
          <div className="flex flex-col gap-2 flex-1"><S w={110} h={13} cls="zsk-d2" /><S w="100%" h={140} r={12} cls="zsk-d2" /></div>
          <S w="100%" h={52} r={14} cls="zsk-d3" />
        </div>
      </div>
    </section>
  );
}

/* ─────────── FOOTER ─────────── */
export function FooterSkeleton() {
  return (
    <footer className="bg-navy dark:bg-black text-white px-[5%] pt-16 pb-8">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:2fr_1fr_0.6fr_1.2fr] gap-10 lg:gap-12 mb-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-[46px] h-[46px] rounded-xl bg-gradient-to-br from-primary to-sky flex items-center justify-center font-black">ZHA</div>
            <div className="flex flex-col leading-tight">
              <span className="font-extrabold">الحاج علي الذهبية</span>
              <span className="text-[11px] text-skylight">ZHA Engineering Solutions</span>
            </div>
          </div>
          <div className="flex flex-col gap-2 mb-6 max-w-xs">
            <SD w="95%" h={13} /><SD w="84%" h={13} cls="zsk-d1" /><SD w="68%" h={13} cls="zsk-d2" />
          </div>
          <div className="flex gap-2.5">
            {[0,1,2,3].map(i => <SD key={i} w={42} h={42} r={10} cls={`zsk-d${i}`} />)}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5">خدماتنا</h4>
          <div className="flex flex-col gap-3">
            {[82, 68, 88, 62, 74].map((w, i) => <SD key={i} w={`${w}%`} h={13} cls={`zsk-d${i % 4}`} />)}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5">روابط سريعة</h4>
          <div className="flex flex-col gap-3">
            {[58, 72, 66].map((w, i) => <SD key={i} w={`${w}%`} h={13} cls={`zsk-d${i % 4}`} />)}
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-5">تواصل معنا</h4>
          <div className="flex flex-col gap-4">
            {[0,1,2].map(i => (
              <div key={i} className="flex items-start gap-3">
                <SD w={28} h={28} r={7} cls={`zsk-d${i}`} />
                <div className="flex flex-col gap-1.5 flex-1">
                  <SD w="80%" h={11} cls={`zsk-d${i}`} />
                  <SD w="60%" h={11} cls={`zsk-d${i}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto pt-6 border-t border-white/10 flex justify-between">
        <SD w={230} h={12} r={6} /><SD w={95} h={12} r={6} />
      </div>
    </footer>
  );
}

/* ─────────── FULL PAGE ─────────── */
export function ZhaPageSkeleton() {
  return (
    <div className="bg-cream dark:bg-darkbg">
      <style dangerouslySetInnerHTML={{ __html: ZSK_STYLE }} />
      <NavSkeleton />
      <HeroSkeleton />
      <AboutSkeleton />
      <VmmSkeleton />
      <ServicesSkeleton />
      <WhySkeleton />
      <ProductsSkeleton />
      <ProjectsSkeleton />
      <CtaSkeleton />
      <ContactSkeleton />
      <FooterSkeleton />
    </div>
  );
}
