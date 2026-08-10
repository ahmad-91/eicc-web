// src/features/contact/ContactSection.jsx
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import emailjs from "emailjs-com";
import {
  fetchContact,
  selectContact,
  selectContactLoading,
  selectContactError,
} from "../../store/contactSlice";
import { SectionHead } from "components/common/sectionTitle";
import AsyncWidget from "utils/AsyncWidget";
import { ContactSkeleton } from "skelton/zhaakelton";

// ─── بيانات البطاقات ──────────────────────────────────────────────────────────

const DEFAULT_MAP =
  "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3326.4416958070465!2d36.32168868479898!3d33.51589998075522!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzPCsDMwJzU3LjIiTiAzNsKwMTknMTAuMiJF!5e0!3m2!1sar!2snl!4v1762344140422!5m2!1sar!2snl";

const getCards = (contact) => [
  {
    icon: "bi bi-geo-alt-fill",
    label: "العنوان",
    lines: [
      contact?.address1 && { text: contact.address1 },
      contact?.address2 && { text: contact.address2 },
    ],
  },
  {
    icon: "bi bi-clock-fill",
    label: "ساعات العمل",
    lines: [
      contact?.workHours1 && { text: contact.workHours1 },
      contact?.workHours2 && { text: contact.workHours2 },
    ],
  },
  {
    icon: "bi bi-envelope-fill",
    label: "البريد الإلكتروني",
    dir: "ltr",
    lines: [
      contact?.email1 && {
        text: contact.email1,
        href: `mailto:${contact.email1}`,
      },
      contact?.email2 && {
        text: contact.email2,
        href: `mailto:${contact.email2}`,
      },
    ],
  },
  {
    icon: "bi bi-telephone-fill",
    label: "الهاتف",
    dir: "ltr",
    lines: [
      contact?.phone1 && {
        text: contact.phone1,
        href: `tel:${contact.phone1}`,
      },
      contact?.phone2 && {
        text: contact.phone2,
        href: `https://wa.me/${contact.phone2}`,
      },
    ],
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactSection() {
  const dispatch = useDispatch();
  const contact = useSelector(selectContact);
  const loading = useSelector(selectContactLoading);
  const error = useSelector(selectContactError);

  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error"
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    emailjs
      .sendForm(
        "service_7awku5b",
        "template_e2rb8j9",
        form.current,
        "781zZnIOliDnsFuub",
      )
      .then(
        () => {
          setSending(false);
          setStatus("success");
          setFormData({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
          });
        },
        () => {
          setSending(false);
          setStatus("error");
        },
      );
  };

  const cards = getCards(contact);
  const mapSrc = contact?.map || DEFAULT_MAP;

  return (
    <section id="contact" className="  bg-white dark:bg-darksurface ">
      {/* ── العنوان ── */}

      <SectionHead
        delay={140}
        tag="   تواصل معنا "
        desscription=" تواصل مع فريقنا المتخصص للحصول على استشارة مجانية أو عرض سعر مخصص لمشروعك

          
          "
      >
        نحن هنا
        <em> لخدمتك دائماً</em>
      </SectionHead>

      {/* ── AsyncWidget ── */}
      <AsyncWidget
        loading={loading}
        error={error}
        skeleton={<ContactSkeleton />}
        onRetry={() => dispatch(fetchContact())}
      >
        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* ── يسار: بطاقات + خريطة ── */}
          <div className="flex flex-col gap-5 h-full">
            {/* البطاقات 2×2 */}
            <div className="grid sm:grid-cols-2 gap-4">
              {cards.map((card, i) => (
                <div
                  key={i}
                  className="card-surface p-5 flex flex-col items-start gap-3"
                  data-aos="flip-left"
                  data-aos-delay={150 + i * 130}
                  data-aos-duration="800"
                >
                  <div className="icon-chip">
                    <i className={card.icon}></i>
                  </div>
                  <div>
                    <h5 className="text-xs text-slate-600 font-semibold dark:text-slate-400 mb-1">
                      {card.label}
                    </h5>
                    <p
                      className="text-start text-sm font-extrabold text-navy dark:text-white leading-relaxed"
                      dir="rtl"
                    >
                      {" "}
                      {card.lines.map(
                        (line, j) =>
                          line && (
                            <span key={j}>
                              {j > 0 && <br />}
                              {line.href ? (
                                <a
                                  href={line.href}
                                  target={
                                    line.href.startsWith("http")
                                      ? "_blank"
                                      : undefined
                                  }
                                  rel="noreferrer"
                                  className="hover:text-primary transition-colors"
                                >
                                  {line.text}
                                </a>
                              ) : (
                                line.text
                              )}
                            </span>
                          ),
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* الخريطة */}
            <div
              className="card-surface overflow-hidden flex-1 min-h-[220px]"
              data-aos="zoom-in"
              data-aos-delay="680"
              data-aos-duration="900"
            >
              <iframe
                key={mapSrc}
                src={mapSrc}
                className="w-full h-full min-h-[220px] border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* ── يمين: الفورم ── */}
          <div
            className="card-surface p-8 md:p-10 flex flex-col h-full"
            data-aos="fade-left"
            data-aos-delay="200"
            data-aos-duration="900"
          >
            <h3 className="font-extrabold text-navy dark:text-white text-xl mb-1">
              أرسل لنا رسالة
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-7">
              سنتواصل معك خلال 24 ساعة من الاستلام
            </p>

            {/* رسائل الحالة */}
            {status === "success" && (
              <div className="bg-green-50 text-green-800 rounded-xl px-4 py-3 mb-5 text-sm font-semibold">
                ✅ تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!
              </div>
            )}
            {status === "error" && (
              <div className="bg-red-50 text-red-800 rounded-xl px-4 py-3 mb-5 text-sm font-semibold">
                ❌ حدث خطأ في الإرسال، يرجى المحاولة مجدداً.
              </div>
            )}

            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col flex-1"
            >
              {/* الاسم + الهاتف */}
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-navy dark:text-white mb-2">
                    الاسم الكامل
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="أدخل اسمك الكامل"
                    className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/10 bg-cream dark:bg-white/5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-navy dark:text-white mb-2">
                    رقم الهاتف
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    dir="ltr"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+963..."
                    className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/10 bg-cream dark:bg-white/5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </div>
              </div>

              {/* الإيميل */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-navy dark:text-white mb-2">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  name="email"
                  dir="ltr"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/10 bg-cream dark:bg-white/5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              {/* الموضوع */}
              <div className="mb-4">
                <label className="block text-xs font-bold text-navy dark:text-white mb-2">
                  عنوان الرسالة
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="موضوع رسالتك..."
                  className="w-full px-4 py-3 rounded-xl border border-primary/15 dark:border-white/10 bg-cream dark:bg-white/5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              {/* التفاصيل */}
              <div className="mb-5 flex-1 flex flex-col">
                <label className="block text-xs font-bold text-navy dark:text-white mb-2">
                  تفاصيل المشروع
                </label>
                <textarea
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="أخبرنا عن مشروعك ومتطلباتك..."
                  className="w-full flex-1 min-h-[100px] px-4 py-3 rounded-xl border border-primary/15 dark:border-white/10 bg-cream dark:bg-white/5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                />
              </div>

              {/* زر الإرسال */}
              <button
                type="submit"
                disabled={sending}
                className="w-full py-4 rounded-xl bg-gradient-to-l from-primary to-sky text-white font-extrabold shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {sending ? (
                  "جاري الإرسال..."
                ) : (
                  <>
                    إرسال الرسالة <i className="bi bi-send-fill"></i>
                  </>
                )}
              </button>

              <p className="text-center text-[11px] text-slate-400 mt-3">
                <i className="bi bi-shield-lock-fill"></i> معلوماتك محمية ولن
                تُشارك مع أي طرف ثالث
              </p>
            </form>
          </div>
        </div>
      </AsyncWidget>
    </section>
  );
}
