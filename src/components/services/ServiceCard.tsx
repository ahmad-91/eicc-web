"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Icon } from "components/common/Icon";

type ServiceCardProps = {
  serviceKey: string;
  icon: string;
  index?: number;
  href?: string;
  id?: string;
};

export function ServiceCard({
  serviceKey,
  icon,
  index = 0,
  href,
  id,
}: ServiceCardProps) {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");
  const title = t(`servicesSection.items.${serviceKey}.title`);
  const desc = t(`servicesSection.items.${serviceKey}.desc`);

  const body = (
    <article
      id={id}
      className="group card-surface flex h-full scroll-mt-28 flex-col p-5 sm:p-6 text-start transition-colors duration-200 hover:border-primary/25 focus-within:ring-2 focus-within:ring-primary/30"
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 80}
    >
      <div
        className="mb-4 flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white shadow-md ring-4 ring-primary/10"
        aria-hidden
      >
        <Icon name={icon} size={26} />
      </div>

      <h3 className="mb-2 min-h-[3rem] text-base font-bold leading-snug text-navy dark:text-white line-clamp-2">
        {title}
      </h3>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
        {desc}
      </p>

      {href ? (
        <span className="mt-auto inline-flex self-start items-center gap-1.5 text-sm font-bold text-primary dark:text-sky transition-all group-hover:gap-2.5">
          {t("servicesSection.learnMore")}
          <Icon name="arrow" size={14} className={isRtl ? "" : "rotate-180"} />
        </span>
      ) : null}
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full rounded-2xl outline-none">
        {body}
      </Link>
    );
  }

  return body;
}
