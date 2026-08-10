import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { Icon } from "@/components/Icon";
import heroContact from "@/assets/hero-contact.jpg";
import { company } from "@/data/eicc";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "تواصل معنا | EICC" },
      { name: "description", content: "تواصل مع شركة العماد المتكاملة للمقاولات — الرياض، المملكة العربية السعودية." },
      { property: "og:title", content: "تواصل معنا — EICC" },
      { property: "og:description", content: "الرياض، حي الملك عبدالعزيز، مبنى سوبر أوفيس." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <PageShell>
      <PageHero image={heroContact} tag="تواصل معنا" title="نحن هنا" subtitle="فريقنا جاهز للرد خلال 24 ساعة وتقديم استشارة مجانية أو عرض سعر مخصص لمشروعك." />

      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-4" data-aos="fade-right">
            <InfoCard icon="pin" title="عنوان المكتب">
              {company.address.line1}<br />
              {company.address.line2}<br />
              {company.address.country}<br />
              <span className="text-xs text-slate-500">الرمز البريدي: {company.address.postal}</span>
            </InfoCard>
            <InfoCard icon="phone" title="أرقام الاتصال">
              {company.phones.map((p) => (
                <div key={p} dir="ltr"><a href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-primary">{p}</a></div>
              ))}
            </InfoCard>
            <InfoCard icon="mail" title="البريد الإلكتروني">
              <a href={`mailto:${company.email}`} className="hover:text-primary" dir="ltr">{company.email}</a>
              <div className="text-xs text-slate-500 mt-1">{company.website}</div>
            </InfoCard>
            <InfoCard icon="id" title="المعلومات الرسمية">
              سجل تجاري: <b>{company.cr}</b><br />
              الرقم الضريبي: <b>{company.vat}</b><br />
              عضوية غرفة الرياض: <b>{company.membership}</b>
            </InfoCard>
          </div>

          <div data-aos="fade-left">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="card-surface p-8 md:p-10 flex flex-col gap-4"
            >
              <h3 className="text-2xl font-extrabold text-navy">أرسل لنا رسالة</h3>
              <p className="text-sm text-slate-500">نرد عادة خلال ساعات العمل الرسمية.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="الاسم الكامل" name="name" required />
                <Field label="رقم الجوال" name="phone" type="tel" required />
              </div>
              <Field label="البريد الإلكتروني" name="email" type="email" required />
              <Field label="موضوع الرسالة" name="subject" />
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-navy">تفاصيل المشروع</label>
                <textarea rows={5} className="rounded-xl border border-primary/15 bg-cream px-4 py-3 focus:border-primary focus:outline-none" required />
              </div>
              <button type="submit" className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary text-white font-bold hover:bg-navy transition">
                <Icon name="send" size={18} /> إرسال الرسالة
              </button>
              {sent && <div className="text-sm text-emerald-600 font-bold text-center">تم استلام رسالتك — سنتواصل معك قريبًا.</div>}
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function InfoCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="card-surface p-6 flex gap-4 hover:-translate-y-0.5 hover:shadow-lift transition">
      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15 flex items-center justify-center shrink-0">
        <Icon name={icon} size={20} />
      </div>
      <div className="text-sm text-slate-600 leading-relaxed">
        <div className="font-bold text-navy mb-1">{title}</div>
        {children}
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-bold text-navy">{label}</label>
      <input id={name} name={name} type={type} required={required} className="rounded-xl border border-primary/15 bg-cream px-4 py-3 focus:border-primary focus:outline-none" />
    </div>
  );
}
