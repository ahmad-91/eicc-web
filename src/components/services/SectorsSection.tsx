import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { Icon } from "../common/Icon";
import { SectionHeading } from "../common/SectionHeading";
import { fetchAbout, selectAbout } from "../../store/aboutSlice";

const sectorKeys: { key: string; icon: string }[] = [
  { key: "gov", icon: "landmark" },
  { key: "office", icon: "briefcase" },
  { key: "library", icon: "book" },
  { key: "telecom", icon: "radio" },
  { key: "hospital", icon: "hospital" },
  { key: "mall", icon: "shop" },
  { key: "residential", icon: "home" },
  { key: "power", icon: "zap" },
  { key: "palace", icon: "landmark" },
  { key: "hotel", icon: "hotel" },
  { key: "fuel", icon: "fuel" },
  { key: "military", icon: "guard" },
  { key: "education", icon: "grad" },
  { key: "airport", icon: "plane" },
  { key: "factory", icon: "factory" },
  { key: "financial", icon: "bank" },
  { key: "mosque", icon: "mosque" },
  { key: "sports", icon: "trophy" },
  { key: "industrial", icon: "warehouse" },
  { key: "cleanroom", icon: "clean" },
];

export function SectorsSection() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const about = useSelector(selectAbout);

  useEffect(() => {
    dispatch(fetchAbout());
  }, [dispatch]);

  if (!about?.showSectors) return null;

  return (
    <section className="bg-primary">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          num={t("sectorsSection.kicker")}
          align="center"
          kickerVariant="light"
          title={
            <>
              {t("sectorsSection.title")}{" "}
              <em style={{ color: "#c7d2fe" }}>{t("sectorsSection.titleEm")}</em>
            </>
          }
          desc={t("sectorsSection.desc")}
          titleStyle={{ color: "#fff" }}
          descStyle={{ color: "rgba(255,255,255,0.88)" }}
        />

        <div className="apps-grid">
          {sectorKeys.map((a, i) => (
            <div key={a.key} data-aos="fade-up" data-aos-delay={Math.min((i + 1) * 30, 240)}>
              <div className="app-tile">
                <span className="app-icon tone-indigo">
                  <Icon name={a.icon} size={30} />
                </span>
                <span className="app-label">{t(`sectorsSection.items.${a.key}`)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
