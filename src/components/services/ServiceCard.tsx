"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import type { IconType } from "react-icons";
import { Icon } from "components/common/Icon";

type ServiceCardProps = {
  serviceKey: string;
  IconCmp: IconType;
  index?: number;
  href?: string;
  id?: string;
};

export function ServiceCard({
  serviceKey,
  IconCmp,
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
      className="group card-surface flex h-full scroll-mt-28 flex-col p-6 text-start transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-lift focus-within:ring-2 focus-within:ring-primary/30"
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 80}
    >
      <div
        className="mb-4 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-indigo-500 text-white shadow-md ring-4 ring-primary/10 transition-transform duration-300 group-hover:scale-105"
        aria-hidden
      >
        <IconCmp size={26} />
      </div>

      <h3 className="mb-2 min-h-[3rem] text-base font-bold leading-snug text-navy line-clamp-2">
        {title}
      </h3>

      <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-3">
        {desc}
      </p>

      {href ? (
        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-all group-hover:gap-2.5">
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
