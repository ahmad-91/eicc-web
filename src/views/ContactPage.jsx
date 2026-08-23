import { useEffect ,useState} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { PageHero } from "components/common/PageShell";
import { Icon } from "components/common/Icon";
import AsyncWidget from "utils/AsyncWidget";
import heroContact from "assets/hero-contact.jpg";
import {
  fetchContact,
  selectContact,
  selectContactStatus,
  selectContactError,
} from "store/contactSlice";
import {ContactSkeleton} from "skelton/zhaakelton"
function mapEmbedSrc(value) {
  if (!value) return "";
  const html = String(value);
  const match = html.match(/src=["']([^"']+)["']/i);
  return match ? match[1] : html;
}

export default function ContactPage() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const contact = useSelector(selectContact);
  const status = useSelector(selectContactStatus);
  const error = useSelector(selectContactError);

  useEffect(() => {
    dispatch(fetchContact());
  }, [dispatch]);

  const lang = i18n.language?.startsWith("en") ? "en" : "ar";
  const tr = contact?.translations?.[lang] ?? {};

  return (
      <main>
      <PageHero
        image={heroContact}
        tag={t("contactPage.hero.tag")}
        title={t("contactPage.hero.title")}
        subtitle={t("contactPage.hero.subtitle")}
      />

      <section className="bg-cream/40 dark:bg-darkbg">
        <div className="max-w-6xl mx-auto">

          <AsyncWidget
            status={status}
            error={error}
            skeleton={<ContactSkeleton />}
          >
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

              {/* الكروت */}
              <div className="flex flex-col gap-4 order-2 lg:order-1">
                <div className="mb-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-navy dark:text-white">
                    {t("contactPage.infoHeading")}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                    {t("contactPage.infoLead")}
                  </p>
                </div>

                <InfoCard icon="mail" title={t("contactPage.info.email")}>
                  {contact?.email1 && (
                    <a href={`mailto:${contact.email1}`} className="block hover:text-primary transition" dir="ltr">{contact.email1}</a>
                  )}
                  {contact?.email2 && (
                    <a href={`mailto:${contact.email2}`} className="block hover:text-primary transition" dir="ltr">{contact.email2}</a>
                  )}
                </InfoCard>

                <InfoCard icon="globe" title={t("contactPage.info.website")}>
                  <a href={`https://${t("company.website")}`} target="_blank" rel="noreferrer" className="block hover:text-primary transition" dir="ltr">
                    {t("company.website")}
                  </a>
                </InfoCard>

                <InfoCard icon="pin" title={t("contactPage.info.address")}>
                  {tr.address1}<br />{tr.address2}
                </InfoCard>

                <InfoCard icon="calendar" title={t("contactPage.info.hours")}>
                  {tr.working_hours1}<br />{tr.working_hours2}
                </InfoCard>

                <InfoCard icon="phone" title={t("contactPage.info.phone")}>
                  {contact?.phone1 && (
                    <a href={`tel:${String(contact.phone1).replace(/\s/g, "")}`} className="block hover:text-primary transition" dir="ltr">{contact.phone1}</a>
                  )}
                  {contact?.phone2 && (
                    <a href={`tel:${String(contact.phone2).replace(/\s/g, "")}`} className="block hover:text-primary transition" dir="ltr">{contact.phone2}</a>
                  )}
                </InfoCard>
              </div>

              {/* الفورم */}
              <ContactForm t={t} />

            </div>

            {/* الخريطة */}
            {mapEmbedSrc(contact?.map_embed) && (
              <div className="mt-8 h-[240px] sm:h-[320px] md:h-[350px] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(43,37,133,0.1)]">
                <iframe
                  title="map"
                  src={mapEmbedSrc(contact.map_embed)}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </AsyncWidget>

        </div>
      </section>
    </main>
  );
}

function ContactForm({ t }) {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone?.value?.trim() || "",
      subject: form.subject.value.trim(),
      message: form.message.value.trim(),
    };

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      setStatus("missing");
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const emailjs = (await import("emailjs-com")).default;
      await emailjs.send(serviceId, templateId, payload, publicKey);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="h-full rounded-2xl bg-white dark:bg-darksurface shadow-[0_10px_30px_rgba(43,37,133,0.12)] dark:shadow-none py-6 px-4 sm:py-10 sm:px-8 md:py-12 md:px-10 flex flex-col gap-5 order-1 lg:order-2"
    >
      <div className="mb-2">
        <h3 className="text-xl sm:text-2xl font-bold text-navy dark:text-white">
          {t("contactPage.form.title")}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
          {t("contactPage.form.desc")}
        </p>
      </div>

      <Field label={t("contactPage.form.name")} name="name" required />
      <Field label={t("contactPage.form.email")} name="email" type="email" required />
      <Field label={t("contactPage.form.phone")} name="phone" type="tel" />
      <Field label={t("contactPage.form.subject")} name="subject" required />
      <div className="flex flex-col gap-2 flex-1">
        <label htmlFor="message" className="text-sm font-bold text-navy dark:text-white">
          {t("contactPage.form.details")} *
        </label>
        <textarea
          id="message"
          name="message"
          placeholder={t("contactPage.form.details")}
          className="flex-1 min-h-[140px] rounded-xl border border-primary/10 dark:border-white/10 bg-cream dark:bg-darkbg/60 px-5 py-3.5 text-sm text-navy dark:text-white focus:border-primary focus:bg-white dark:focus:bg-darksurface focus:outline-none focus:ring-4 focus:ring-primary/10 transition resize-none"
          required
        />
      </div>

      <button
        type="submit"
        disabled={sending}
        className="w-full btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Icon name="send" size={16} /> {sending ? t("contactPage.form.sending") : t("contactPage.form.submit")}
      </button>

      {status === "success" && (
        <div className="text-sm text-emerald-600 font-bold text-center">
          {t("contactPage.form.success")}
        </div>
      )}
      {status === "error" && (
        <div className="text-sm text-red-600 font-bold text-center">
          {t("contactPage.form.error")}
        </div>
      )}
      {status === "missing" && (
        <div className="text-sm text-amber-700 font-bold text-center">
          {t("contactPage.form.missingConfig")}
        </div>
      )}
    </form>
  );
}

function InfoCard({ icon, title, children }) {
  return (
    <div className="rounded-xl py-5 flex flex-row items-start gap-3 hover:-translate-y-1 transition-all duration-300">
      <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <Icon name={icon} size={22} />
      </div>
      <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <h4 className="text-base font-bold text-navy dark:text-white mb-1.5">{title}</h4>
        {children}
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", required = false }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-bold text-navy dark:text-white">
        {label}{required ? " *" : ""}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={label}
        required={required}
        className="rounded-xl border border-primary/10 dark:border-white/10 bg-cream dark:bg-darkbg/60 px-5 py-3.5 text-sm text-navy dark:text-white focus:border-primary focus:bg-white dark:focus:bg-darksurface focus:outline-none focus:ring-4 focus:ring-primary/10 transition"
      />
    </div>
  );
}

 