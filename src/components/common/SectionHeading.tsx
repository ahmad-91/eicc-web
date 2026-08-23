import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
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
    <div className={`kicker ${center ? "justify-center" : ""}`}>
      <span className="bar" aria-hidden />
      <span className="num" style={isLight ? { color: "#c7d2fe" } : undefined}>{num}</span>
    </div>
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
        <h2 className="section-title" style={titleStyle}>
          {title}
        </h2>
        {desc && (
          <p className="section-desc max-w-7xl mx-auto mt-2" style={descStyle}>
            {desc}
          </p>
        )}
        {cta && <div className="section-head-cta section-head-cta--center">{cta}</div>}
      </div>
    );
  }

  return (
    <div className="section-head-split" dir={isRtl ? "rtl" : "ltr"}>
      <div className="section-head-copy">
        {num && <Kicker num={num} variant={kickerVariant} />}
        <h2 className="section-title" style={titleStyle}>
          {title}
        </h2>
        {desc && (
          <p className="section-desc mt-4" style={descStyle}>
            {desc}
          </p>
        )}
        {cta && <div className="section-head-cta section-head-cta--stack">{cta}</div>}
      </div>
      {cta && <div className="section-head-cta section-head-cta--row">{cta}</div>}
    </div>
  );
}
