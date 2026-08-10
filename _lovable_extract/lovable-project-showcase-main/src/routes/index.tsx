import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { Icon, toneVars } from "@/components/Icon";
import { SectionHeading, Kicker } from "@/components/SectionHeading";
import { VmvSection } from "@/components/VmvSection";

import heroImg from "@/assets/hero-construction.jpg";
import aboutImg from "@/assets/about-team.jpg";
import aboutFitout from "@/assets/about-fitout.jpg";
import aboutCollab from "@/assets/about-collab.jpg";
import { company, services, values, projects, certifications } from "@/data/eicc";

/* Sectors / Applications (from HTML reference) */
const applications: { name: string; icon: string; tone: string }[] = [
  { name: "المباني الحكومية", icon: "landmark", tone: "indigo" },
  { name: "المباني المكتبية", icon: "briefcase", tone: "blue" },
  { name: "المكتبات", icon: "book", tone: "amber" },
  { name: "مقاسم الاتصالات", icon: "radio", tone: "purple" },
  { name: "المستشفيات", icon: "hospital", tone: "rose" },
  { name: "المراكز التجارية", icon: "shop", tone: "fuchsia" },
  { name: "المجمعات السكنية", icon: "home", tone: "teal" },
  { name: "محطات الكهرباء", icon: "zap", tone: "yellow" },
  { name: "القصور والفلل", icon: "diamond", tone: "violet" },
  { name: "الفنادق", icon: "hotel", tone: "orange" },
  { name: "محطات الوقود", icon: "fuel", tone: "amber" },
  { name: "المجمعات العسكرية", icon: "guard", tone: "slate" },
  { name: "المرافق التعليمية", icon: "grad", tone: "sky" },
  { name: "المطارات", icon: "plane", tone: "cyan" },
  { name: "المصانع", icon: "factory", tone: "zinc" },
  { name: "المؤسسات المالية", icon: "bank", tone: "emerald" },
  { name: "المساجد", icon: "mosque", tone: "green" },
  { name: "المرافق الرياضية", icon: "trophy", tone: "red" },
  { name: "المرافق الصناعية", icon: "warehouse", tone: "slate" },
  { name: "الغرف النظيفة", icon: "clean", tone: "cyan" },
];

const clientsMarquee = [
  "Al Khateeb United Co.",
  "Wi Connect",
  "Saudi Constructioneers Est. (Saudico)",
  "New Look for Electrical & Electronics",
  "Ehab Hana Contracting Co.",
  "Afaq Q Tech (Amazon)",
  "Medical Supplies & Service Co.",
  "Tashilat Marketing Co. (TMC)",
  "STC – Sale Advance Co.",
  "وزارة الثقافة (MOC)",
  "وزارة العمل (MOL)",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "شركة العماد المتكاملة للمقاولات | EICC — مقاولات عامة وتشطيبات وكهروميكانيك" },
      { name: "description", content: "شركة سعودية متخصصة في المقاولات العامة والتشطيبات والأعمال الكهروميكانيكية على مستوى المملكة، بخبرة تتجاوز 30 عامًا." },
      { property: "og:title", content: "EICC — شركة العماد المتكاملة للمقاولات" },
      { property: "og:description", content: "مقاولات عامة، تشطيبات، وأعمال كهروميكانيكية بجودة معتمدة ISO 9001 / 14001 / 45001." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      {/* Hero */}
      <section className="relative min-h-[88vh] flex items-center overflow-hidden">
        <img src={heroImg} alt="مشروع إنشائي" width={1600} height={1024} className="absolute inset-0 w-full h-full object-cover hero-zoom" />
        <div className="absolute inset-0 bg-gradient-to-l from-navy/95 via-navy/80 to-navy/40" />
        <div className="hero-light-sweep" aria-hidden />
        <div className="relative z-10 max-w-[1280px] mx-auto px-[5%] py-24 w-full">

          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-skylight/20 text-skylight text-xs font-bold mb-6 ring-1 ring-skylight/40">
            <span className="w-2 h-2 rounded-full bg-skylight" /> شركة سعودية معتمدة — تأسست {company.founded}
          </span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight mb-6 max-w-4xl">
            <span className="title-sweep" data-aos="zoom-in">{company.nameAr}</span>
            <span className="block text-skylight text-2xl md:text-4xl mt-3">{company.nameEn}</span>
          </h1>
          <p className="text-white/80 max-w-2xl text-lg leading-loose mb-8">
            حلول متكاملة في المقاولات المدنية، التشطيبات، والأعمال الكهروميكانيكية — بقيادة {company.founder} و{company.founderExp}.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/projects" className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-skylight text-navy font-bold hover:bg-white transition">
              <Icon name="briefcase" size={18} /> استعرض مشاريعنا
            </Link>
            <Link to="/contact" className="btn-outline-light">
              <Icon name="send" size={18} /> طلب عرض سعر
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            {[
              { n: "30+", l: "عام خبرة القيادة" },
              { n: projects.length + "+", l: "مشروع" },
              { n: "3", l: "شهادات ISO" },
              { n: "19+", l: "خدمة متخصصة" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-4 text-center">
                <div className="text-3xl font-extrabold text-skylight">{s.n}</div>
                <div className="text-xs text-white/80 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About preview */}
      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-2" data-aos="fade-left">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[520px]">
              <img src={aboutImg} alt="فريق EICC" className="col-span-4 row-span-4 w-full h-full object-cover rounded-3xl shadow-lift" />
              <img src={aboutFitout} alt="تشطيبات EICC" className="col-span-2 row-span-3 w-full h-full object-cover rounded-3xl shadow-soft" />
              <img src={aboutCollab} alt="مشروع EICC" className="col-span-2 row-span-3 w-full h-full object-cover rounded-3xl shadow-soft" />
              <div className="col-span-4 row-span-2 rounded-3xl bg-gradient-to-br from-primary to-sky text-white p-6 flex flex-col justify-center shadow-lift">
                <div className="text-4xl font-extrabold">30+</div>
                <div className="text-sm text-skylight/90 mt-1">عام خبرة قيادية</div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-1" data-aos="fade-right">
            <Kicker num="01 · من نحن" />
            <h2 className="section-title" data-aos="wipe-right">
              شريكك الموثوق في <em>المقاولات المتكاملة</em>
            </h2>
            <p className="section-desc mx-0 text-right">
              شركة "EICC" هي شركة مقاولات سعودية تأسست عام {company.founded} على يد {company.founder}،
              متخصصة في المقاولات العامة والتشطيبات والأعمال الكهروميكانيكية، وتقدم استشارات فنية لمشاريع MEP على مستوى المملكة.
            </p>
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {values.slice(0, 4).map((v, i) => (
                <div key={v.title} data-aos="fade-up" data-aos-delay={i * 90}>
                  <div className="feat-card h-full">
                    <div className="icon-chip"><Icon name={v.icon} size={22} /></div>
                    <div>
                      <div className="font-bold text-navy">{v.title}</div>
                      <div className="text-xs text-slate-500 mt-1 leading-relaxed">{v.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/about" className="btn-soft mt-8">اقرأ المزيد <Icon name="arrow" size={16} /></Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            num="03 · خدماتنا"
            title={<>حلول <em>متكاملة</em> لكل المشاريع</>}
            desc="من الأعمال المدنية إلى الكهروميكانيك، غرف نظيفة، طاقة شمسية، وأنظمة إدارة مباني."
            buttonLabel="عرض كل الخدمات"
            buttonTo="/services"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {services.slice(0, 8).map((s, i) => (
              <div key={s.title} data-aos="fade-up" data-aos-delay={i * 60}>
                <div className="card-surface p-6 hover:-translate-y-1 hover:shadow-lift transition h-full">
                  <div className="tile mb-4" style={toneVars(s.tone)}>
                    <Icon name={s.icon} size={26} />
                  </div>
                  <h3 className="font-bold text-navy mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VmvSection />

      {/* Sectors */}
      <section className="apps-section">
        <div className="max-w-[1280px] mx-auto">
          <div className="section-head" style={{ marginBottom: 48 }}>
            <Kicker num="04 · Applications" center variant="light" />
            <h2
              className="section-title"
              data-aos="wipe-right"
              style={{
                backgroundImage: "linear-gradient(135deg,#fff,#a5b4fc)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              مجالات{" "}
              <em
                style={{
                  background: "#a5b4fc",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                العمل
              </em>
            </h2>
            <p className="section-desc mx-auto" style={{ color: "rgba(255,255,255,0.7)" }}>
              نُنفّذ مشاريعنا في مختلف القطاعات — من الحكومي والصحي حتى الصناعي والتعليمي.
            </p>
          </div>
          <div className="apps-grid">
            {applications.map((a, i) => (
              <div key={a.name} data-aos="fade-up" data-aos-delay={i * 30}>
                <div className="app-tile">
                  <span className={`app-icon tone-${a.tone}`}>
                    <Icon name={a.icon} size={30} />
                  </span>
                  <span className="app-label">{a.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects preview */}
      <section className="py-[88px] px-[5%] bg-pale/40">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            num="05 · أعمالنا"
            title={<>مشاريع <em>نفتخر بها</em></>}
            desc="نخبة من مشاريعنا المنجزة والحالية مع كبار العملاء في المملكة."
            buttonLabel="جميع المشاريع"
            buttonTo="/projects"
          />
          <div className="projects-grid grid-5 mt-10">
            {projects.slice(0, 5).map((p) => (
              <ProjectCard key={p.title} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Clients marquee */}
      <section style={{ background: "#fff", padding: "60px 0" }}>
        <div className="max-w-[1280px] mx-auto px-[5%]">
          <div className="section-head" style={{ marginBottom: 32 }}>
            <Kicker num="06 · شركاء النجاح" center />
            <h2 className="section-title" data-aos="wipe-right" style={{ fontSize: "clamp(22px,4vw,34px)" }}>
              <em>عملاؤنا</em> ومقاولونا
            </h2>
          </div>
        </div>
        <div className="marquee-wrap">
          <div className="marquee-track">
            {[...clientsMarquee, ...clientsMarquee].map((name, i) => (
              <div key={i} className="marquee-item">
                <Icon name="handshake" size={14} className="m-ico" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications preview */}
      <section className="py-[88px] px-[5%] bg-gradient-to-br from-white via-pale to-white">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            num="07 · الاعتمادات"
            title={<>شهادات <em>الجودة</em> والاعتمادات</>}
            desc="نلتزم بأعلى المعايير الدولية في الجودة والسلامة والبيئة."
            buttonLabel="جميع الاعتمادات"
            buttonTo="/certifications"
          />
          <div className="home-certs-grid">
            {certifications.slice(0, 3).map((c, i) => (
              <div key={c.number} data-aos="fade-up" data-aos-delay={i * 90}>
                <Link to="/certifications" className="block h-full">
                  <div className="cert-card">
                    <div className="cert-tile">
                      <Icon name="award" size={26} />
                    </div>
                    <h3>{c.name}</h3>
                    <div className="cert-subject">{c.subject}</div>
                    <div className="cert-scope">{c.scope}</div>
                    <dl className="cert-grid">
                      <div className="c"><dt>الرقم</dt><dd>{c.number}</dd></div>
                      <div className="c"><dt>الإصدار</dt><dd>{c.issue}</dd></div>
                    </dl>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          <div className="home-certs-grid mt-6">
            {certifications.slice(3, 6).map((c, i) => (
              <div key={c.number} data-aos="fade-up" data-aos-delay={i * 90}>
                <Link to="/certifications" className="block h-full">
                  <div className="cert-card">
                    <div className="cert-tile" style={{ background: "linear-gradient(135deg,#0d9488,#059669)", boxShadow: "0 6px 20px rgba(13,148,136,.35)" }}>
                      <Icon name="sign" size={26} />
                    </div>
                    <h3>{c.name}</h3>
                    <div className="cert-subject">{c.subject}</div>
                    <div className="cert-scope">{c.scope}</div>
                    <dl className="cert-grid">
                      <div className="c"><dt>الرقم</dt><dd>{c.number}</dd></div>
                      <div className="c"><dt>الإصدار</dt><dd>{c.issue}</dd></div>
                    </dl>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-[88px] px-[5%] bg-cream">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-br from-navy via-primary to-navy p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-4">جاهز لبدء مشروعك القادم؟</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">فريقنا مستعد لتقديم استشارة مجانية وعرض سعر مخصص يناسب متطلباتك.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-skylight text-navy font-bold hover:bg-white transition">
            <Icon name="send" size={18} /> اتصل بنا الآن
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
