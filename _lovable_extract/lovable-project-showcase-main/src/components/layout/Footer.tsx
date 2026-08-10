import { Link } from "@tanstack/react-router";
import { company } from "@/data/eicc";
import { Icon } from "@/components/Icon";

export function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8 px-6 md:px-10">
      <div className="max-w-[1280px] mx-auto grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center font-black text-xl ring-1 ring-skylight/40">E</div>
            <div>
              <div className="font-extrabold">{company.nameAr}</div>
              <div className="text-[11px] text-skylight">{company.nameEn}</div>
            </div>
          </div>
          <p className="text-sm text-white/70 leading-loose">
            شركة مقاولات سعودية متكاملة — أعمال مدنية، تشطيبات، وأعمال كهروميكانيكية بجودة عالية على مستوى المملكة.
          </p>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-skylight">روابط سريعة</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/80">
            <li><Link to="/about" className="hover:text-skylight">من نحن</Link></li>
            <li><Link to="/services" className="hover:text-skylight">خدماتنا</Link></li>
            <li><Link to="/projects" className="hover:text-skylight">مشاريعنا</Link></li>
            <li><Link to="/certifications" className="hover:text-skylight">الشهادات</Link></li>
            <li><Link to="/contact" className="hover:text-skylight">تواصل معنا</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-skylight">معلومات الشركة</h4>
          <ul className="flex flex-col gap-2 text-sm text-white/80">
            <li>سجل تجاري: {company.cr}</li>
            <li>الرقم الضريبي: {company.vat}</li>
            <li>غرفة الرياض: {company.membership}</li>
            <li>ISO 9001 / 14001 / 45001</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-4 text-skylight">تواصل معنا</h4>
          <ul className="flex flex-col gap-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <Icon name="pin" size={18} className="text-skylight mt-0.5 shrink-0" />
              <span>{company.address.line1}<br />{company.address.line2}</span>
            </li>
            {company.phones.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Icon name="phone" size={16} className="text-skylight shrink-0" />
                <a href={`tel:${p.replace(/\s/g, "")}`} dir="ltr">{p}</a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <Icon name="mail" size={16} className="text-skylight shrink-0" />
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li className="flex items-center gap-2">
              <Icon name="globe" size={16} className="text-skylight shrink-0" />
              <span>{company.website}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-[1280px] mx-auto mt-10 pt-6 border-t border-white/10 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {company.nameAr} — جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
