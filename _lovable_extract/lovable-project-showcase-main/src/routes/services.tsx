import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Icon, toneVars } from "@/components/Icon";
import { SectionHeading, Kicker } from "@/components/SectionHeading";
import heroServices from "@/assets/hero-services.jpg";
import { services, lightingBrands, applications } from "@/data/eicc";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "خدماتنا | EICC — مقاولات وتشطيبات وأعمال كهروميكانيكية" },
      { name: "description", content: "أكثر من 19 خدمة متخصصة تشمل المقاولات المدنية، التشطيبات، أعمال MEP، الغرف النظيفة، أنظمة الطاقة والإضاءة." },
      { property: "og:title", content: "خدماتنا — EICC" },
      { property: "og:description", content: "حلول متكاملة من الفكرة حتى التسليم." },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <PageShell>
      <PageHero
        image={heroServices}
        tag="خدماتنا"
        title="مجالات عملنا"
        subtitle="طيف واسع من الخدمات المتخصصة بجودة عالية على مستوى المملكة."
      />

      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            align="center"
            num="01 · خدماتنا"
            title={<>حلول <em>متكاملة</em></>}
            desc="من الأعمال المدنية إلى الكهروميكانيك، غرف نظيفة، طاقة شمسية، وأنظمة إدارة مباني."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {services.map((s, i) => (
              <div key={s.title} data-aos="fade-up" data-aos-delay={i * 55}>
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

      {/* Sectors / Applications — dark section */}
      <section className="apps-section">
        <div className="max-w-[1280px] mx-auto">
          <div className="section-head" style={{ marginBottom: 48 }}>
            <Kicker num="02 · Applications" center variant="light" />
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
              من المساجد والمستشفيات إلى المصانع والمطارات.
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

      <section className="py-[88px] px-[5%] bg-pale/40">
        <div className="max-w-[1280px] mx-auto text-center">
          <SectionHeading
            align="center"
            num="03 · الإنارة"
            title={<>علامات <em>موثوقة</em> لوحدات الإنارة</>}
            desc="نورد وحدات الإنارة من مصنعين معتمدين ذوي سمعة عالمية."
          />
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            {lightingBrands.map((b) => (
              <span key={b} className="px-6 py-3 rounded-xl bg-white border border-primary/10 font-bold text-navy shadow-sm">{b}</span>
            ))}
          </div>
        </div>
      </section>

    </PageShell>
  );
}
