import Image from "next/image";
import { useTranslation } from "react-i18next";

const LOGO_SRC = "/logo22.png";

export default function Logo({ logoType }) {
  const { t } = useTranslation();
  return (
    <div className={`w-12 h-12 rounded-[10px] bg-cream border border-primary/15 flex items-center justify-center overflow-hidden ${logoType ?? ""}`}>
      <Image src={LOGO_SRC} alt={t("logo.alt")} width={40} height={40} className="object-contain" />
    </div>
  );
}

export function LogoHeader({ logoType }) {
  const { t } = useTranslation();
  return (
    <div className={`h-9 sm:h-11 w-auto flex items-center justify-center ${logoType ?? ""}`}>
      <Image
        src={LOGO_SRC}
        alt={t("logo.alt")}
        width={132}
        height={44}
        className="h-9 sm:h-11 w-auto object-contain"
        priority
      />
    </div>
  );
}
