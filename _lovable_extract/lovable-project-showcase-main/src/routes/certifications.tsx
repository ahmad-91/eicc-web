import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import heroCerts from "@/assets/hero-certifications.jpg";
import { certifications, standards } from "@/data/eicc";

export const Route = createFileRoute("/certifications")({
  head: () => ({
    meta: [
      { title: "الشهادات والاعتمادات | EICC" },
      { name: "description", content: "شهادات ISO 9001 / 14001 / 45001، السجل التجاري، الرقم الضريبي، وعضوية غرفة الرياض." },
      { property: "og:title", content: "الشهادات — EICC" },
      { property: "og:description", content: "شركة معتمدة وفق أعلى المعايير المحلية والدولية." },
    ],
  }),
  component: Certs,
});

function Certs() {
  const iso = certifications.slice(0, 3);
  const accred = certifications.slice(3);
  return (
    <PageShell>
      <PageHero
        image={heroCerts}
        tag="الاعتمادات"
        title="الشهادات والاعتمادات"
        subtitle="نلتزم بأعلى معايير الجودة والسلامة والبيئة، ومسجلون رسميًا في المملكة."
      />

      {/* ISO cards */}
      <section className="py-[88px] px-[5%] bg-gradient-to-br from-white via-pale to-white">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            align="center"
            num="01 · شهادات ISO"
            title={<>شهادات <em>ISO</em></>}
            desc="التزام مؤسسي بالجودة والسلامة والبيئة."
          />
          <div className="home-certs-grid">
            {iso.map((c, i) => (
              <div key={c.number} data-aos="fade-up" data-aos-delay={i * 90}>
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
                    <div className="c"><dt>الانتهاء</dt><dd>{c.expiry}</dd></div>
                    <div className="c"><dt>الجهة</dt><dd>{c.body}</dd></div>
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-[88px] px-[5%] bg-white">
        <div className="max-w-[1280px] mx-auto">
          <SectionHeading
            align="center"
            num="02 · الاعتمادات"
            title={<>الاعتمادات <em>الرسمية</em></>}
            desc="السجل التجاري، الرقم الضريبي، وعضوية غرفة الرياض."
          />
          <div className="home-certs-grid">
            {accred.map((c, i) => (
              <div key={c.number} data-aos="fade-up" data-aos-delay={i * 90}>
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
                    <div className="c"><dt>الانتهاء</dt><dd>{c.expiry}</dd></div>
                    <div className="c"><dt>الجهة</dt><dd>{c.body}</dd></div>
                  </dl>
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
            num="03 · المعايير"
            title={<>المعايير التي <em>نلتزم بها</em></>}
            desc="سياسة السلامة لدينا تلبي المعايير المطلوبة من قبل كبار المشغلين والهيئات."
          />
          <div className="flex flex-wrap gap-2 justify-center mt-8">
            {standards.map((s, i) => (
              <span key={s} data-aos="zoom-in" data-aos-delay={i * 30} className="text-sm px-4 py-2 rounded-full bg-white border border-primary/15 font-semibold text-navy shadow-sm">{s}</span>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
