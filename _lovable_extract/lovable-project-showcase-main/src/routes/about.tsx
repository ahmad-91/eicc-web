import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Icon, toneVars } from "@/components/Icon";

import { VmvSection } from "@/components/VmvSection";
import aboutImg from "@/assets/about-team.jpg";
import aboutFitout from "@/assets/about-fitout.jpg";
import aboutCollab from "@/assets/about-collab.jpg";
import heroAbout from "@/assets/hero-about.jpg";
import {
  company, applications, staff,
  partnerManpower, designPartners, clients, contractTypes,
} from "@/data/eicc";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن | شركة العماد المتكاملة للمقاولات EICC" },
      { name: "description", content: "شركة سعودية تأسست عام 2025 بقيادة المهندس عماد إسكندر سعد، متخصصة في المقاولات العامة والتشطيبات والأعمال الكهروميكانيكية." },
      { property: "og:title", content: "من نحن — EICC" },
      { property: "og:description", content: "خبرة تتجاوز 30 عامًا في قطاع الإنشاءات السعودي." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHero
        image={heroAbout}
        tag="من نحن"
        title="من نحن"
        subtitle={`تعرّف على قصة ${company.nameAr} ورؤيتنا ورسالتنا وقيمنا.`}
      />

      {/* Story with images on the LEFT */}
      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div data-aos="fade-left" className="order-2 md:order-2">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[520px]">
              <img src={aboutImg} alt="فريق EICC" className="col-span-4 row-span-4 w-full h-full object-cover rounded-3xl shadow-lift" />
              <img src={aboutFitout} alt="تشطيبات EICC" className="col-span-2 row-span-3 w-full h-full object-cover rounded-3xl shadow-soft" />
              <img src={aboutCollab} alt="مشروع EICC" className="col-span-2 row-span-3 w-full h-full object-cover rounded-3xl shadow-soft" />
              <div className="col-span-4 row-span-2 rounded-3xl bg-gradient-to-br from-primary to-sky text-white p-6 flex flex-col justify-center shadow-lift">
                <div className="text-4xl font-extrabold">30+</div>
                <div className="text-xs text-skylight mt-1">عام من الخبرة القيادية</div>
              </div>
            </div>
          </div>

          <div data-aos="fade-right" className="order-1 md:order-1">
            <span className="section-tag">من هي EICC؟</span>
            <h2 className="section-title">شركة سعودية <em>متكاملة</em></h2>
            <p className="section-desc mb-4 max-w-none">
              شركة العماد المتكاملة للمقاولات "EICC" شركة سعودية تأسست عام {company.founded} على يد {company.founder}،
              بخبرة تتجاوز 30 عامًا في قطاع الإنشاءات، مدعومة بفريق من المهنيين المهرة.
            </p>
            <p className="section-desc max-w-none">
              تتخصص الشركة في المقاولات العامة والتشطيبات والأعمال الكهروميكانيكية، وتقدم استشارات فنية لمشاريع MEP على مستوى المملكة،
              وقادرة على تنفيذ المشاريع في أي مدينة دون استثناء.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              <Mini label="سجل تجاري" value={company.cr} />
              <Mini label="ISO" value="9001/14001/45001" />
              <Mini label="التأسيس" value={String(company.founded)} />
            </div>
          </div>
        </div>
      </section>

      <VmvSection />

      {/* Applications with colored icons */}
      <section className="py-[88px] px-[5%] bg-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-10">
            <span className="section-tag">التطبيقات المتنوعة</span>
            <h2 className="section-title">مجالات <em>العمل</em></h2>
            <p className="section-desc mx-auto">نُنفّذ مشاريعنا في مختلف القطاعات — من الحكومي والصحي حتى الصناعي والتعليمي.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {applications.map((a, i) => (
              <div data-aos="fade-up" data-aos-delay={i * 40}>
                <div className="rounded-2xl bg-white border border-primary/10 py-3 px-4 flex items-center gap-3 shadow-sm hover:shadow-soft hover:-translate-y-0.5 transition">
                  <div className="icon-plain" style={toneVars(a.tone)}>
                    <Icon name={a.icon} size={26} />
                  </div>
                  <div className="text-sm font-semibold text-navy">{a.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[88px] px-[5%] bg-pale/40">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-8">
          <div className="card-surface p-8">
            <h3 className="text-xl font-extrabold text-navy mb-4 flex items-center gap-2">
              <Icon name="users" size={22} className="text-primary" /> فريق التنفيذ لدى EICC
            </h3>
            <table className="w-full text-sm">
              <tbody>
                {staff.map((s) => (
                  <tr key={s.role} className="border-b border-primary/10 last:border-0">
                    <td className="py-2 text-slate-600">{s.role}</td>
                    <td className="py-2 font-bold text-navy text-left">{s.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card-surface p-8">
            <h3 className="text-xl font-extrabold text-navy mb-4 flex items-center gap-2">
              <Icon name="handshake" size={22} className="text-primary" /> عمالة عبر شراكات
            </h3>
            <table className="w-full text-sm mb-4">
              <tbody>
                {partnerManpower.map((s) => (
                  <tr key={s.role} className="border-b border-primary/10 last:border-0">
                    <td className="py-2 text-slate-600">{s.role}</td>
                    <td className="py-2 font-bold text-navy text-left">{s.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-xs text-slate-500 leading-relaxed">
              نحتفظ بقاعدة بيانات لكوادر مجربة من أوروبا والهند وباكستان وبنغلاديش ونيبال والفلبين، ونضمن جاهزية نحو 50 عاملًا للتعبئة عند الحاجة.
            </p>
          </div>
        </div>
      </section>

      <section className="py-[88px] px-[5%] bg-white">
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-3 gap-8">
          <ListCard title="عملاء رئيسيون" icon="briefcase" items={clients} />
          <ListCard title="شركاء التصميم" icon="ruler" items={designPartners} />
          <ListCard title="صيغ التعاقد المتاحة" icon="sign" items={contractTypes} />
        </div>
      </section>
    </PageShell>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-cream rounded-xl border border-primary/10 p-3">
      <div className="text-[10px] text-slate-500 mb-1">{label}</div>
      <div className="text-xs font-extrabold text-navy break-words">{value}</div>
    </div>
  );
}

function ListCard({ title, icon, items }: { title: string; icon: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-lg font-extrabold text-navy mb-4 flex items-center gap-2">
        <Icon name={icon} size={20} className="text-primary" /> {title}
      </h3>
      <ul className="space-y-2 text-sm text-slate-600">
        {items.map((c) => (
          <li key={c} className="flex items-start gap-2">
            <Icon name="check" size={16} className="text-primary mt-1 shrink-0" /> {c}
          </li>
        ))}
      </ul>
    </div>
  );
}