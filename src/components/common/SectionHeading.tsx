import type { CSSProperties, ReactNode } from "react";
import Link from 'next/link';
import { useTranslation } from "react-i18next";
import { Icon } from "./Icon";
import React from "react";

type Align = "start" | "center" | "end";

export function Kicker({
  num,
  center = false,
  variant = "primary",
}: {
  num: string;
  center?: boolean;
  variant?: "primary" | "light";
}) {
  const isLight = variant === "light";
  return (
    <></>
  );
}

export type SectionHeadingProps = {
  num?: string;
  title: ReactNode;
  desc?: ReactNode;
  align?: Align;
  kickerVariant?: "primary" | "light";
  titleStyle?: CSSProperties;
  descStyle?: CSSProperties;
  buttonLabel?: string;
  buttonTo?: string;
  buttonIcon?: string;
  action?: ReactNode;
};

export function SectionHeading({
  title,
  num,
  desc,
  align = "start",
  kickerVariant = "primary",
  titleStyle,
  descStyle,
  buttonLabel,
  buttonTo,
  buttonIcon = "arrow",
  action,
}: SectionHeadingProps) {
  const { i18n } = useTranslation();
  const isRtl = i18n.language?.startsWith("ar");

  const cta =
    action ??
    (buttonLabel && buttonTo ? (
      <Link href={buttonTo} className="btn-soft shrink-0">
        {buttonLabel} <Icon name={buttonIcon} size={16} />
      </Link>
    ) : null);

  if (align === "center") {
    return (
      <div className="section-head">
        {num && <Kicker num={num} center variant={kickerVariant} />}
        <h2
          className="section-title"
          data-aos={isRtl ? "wipe-right" : "wipe-left"}
          style={titleStyle}
        >
          {title}
        </h2>
        {desc && (
          <p className="section-desc  max-w-7xl mx-auto mt-2" style={descStyle}>
            {desc}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="section-head-split" dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex-1 min-w-0 text-start">
        {num && <Kicker num={num} variant={kickerVariant} />}
        <h2
          className="section-title"
          data-aos={isRtl ? "wipe-right" : "wipe-left"}
          style={titleStyle}
        >
          {title}
        </h2>
        {desc && (
          <p className="section-desc mt-4" style={descStyle}>
            {desc}
          </p>
        )}
      </div>
      {cta && (
        <div
          className="shrink-0 mt-3 md:pb-2"
          data-aos={isRtl ? "fade-right" : "fade-left"}
        >
          {cta}
        </div>
      )}
    </div>
  );
}