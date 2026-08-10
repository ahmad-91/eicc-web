import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";

type Align = "right" | "center" | "left";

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
    <div className="kicker" style={center ? { justifyContent: "center" } : undefined}>
      <span className="bar" style={isLight ? { background: "rgba(165,180,252,0.7)" } : undefined} />
      <span className="num" style={isLight ? { color: "#a5b4fc" } : undefined}>
        {num}
      </span>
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
  num,
  title,
  desc,
  align = "right",
  kickerVariant = "primary",
  titleStyle,
  descStyle,
  buttonLabel,
  buttonTo,
  buttonIcon = "arrow",
  action,
}: SectionHeadingProps) {
  const cta =
    action ??
    (buttonLabel && buttonTo ? (
      <Link to={buttonTo} className="btn-cta shrink-0">
        {buttonLabel} <Icon name={buttonIcon} size={16} />
      </Link>
    ) : null);

  if (align === "center") {
    return (
      <div className="section-head">
        {num && <Kicker num={num} center variant={kickerVariant} />}
        <h2 className="section-title" data-aos="wipe-right" style={titleStyle}>
          {title}
        </h2>
        {desc && (
          <p className="section-desc mx-auto mt-2" style={descStyle}>
            {desc}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="section-head-split">
      <div className="flex-1 min-w-0 text-right">
        {num && <Kicker num={num} variant={kickerVariant} />}
        <h2 className="section-title" data-aos="wipe-right" style={titleStyle}>
          {title}
        </h2>
        {desc && (
          <p className="section-desc mt-2" style={descStyle}>
            {desc}
          </p>
        )}
      </div>
      {cta && (
        <div className="shrink-0 md:pb-2" data-aos="fade-left">
          {cta}
        </div>
      )}
    </div>
  );
}
