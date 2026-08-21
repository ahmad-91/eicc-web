import { Kicker } from "../common/SectionHeading";
import { useTranslation } from "react-i18next";
import { Icon } from "../common/Icon";
import React from "react";
import heroAbout from "assets/hero-about.jpg";
import { SectionHeading } from "../common/SectionHeading";

const sectorKeys: { key: string; icon: string; tone: string }[] = [
  { key: "gov",         icon: "landmark",  tone: "indigo"  },
  { key: "office",      icon: "briefcase", tone: "blue"    },
  { key: "library",     icon: "book",      tone: "amber"   },
  { key: "telecom",     icon: "radio",     tone: "purple"  },
  { key: "hospital",    icon: "hospital",  tone: "rose"    },
  { key: "mall",        icon: "shop",      tone: "fuchsia" },
  { key: "residential", icon: "home",      tone: "teal"    },
  { key: "power",       icon: "zap",       tone: "yellow"  },
  { key: "palace",      icon: "landmark",  tone: "violet"  },
  { key: "hotel",       icon: "hotel",     tone: "orange"  },
  { key: "fuel",        icon: "fuel",      tone: "amber"   },
  { key: "military",    icon: "guard",     tone: "slate"   },
  { key: "education",   icon: "grad",      tone: "sky"     },
  { key: "airport",     icon: "plane",     tone: "cyan"    },
  { key: "factory",     icon: "factory",   tone: "zinc"    },
  { key: "financial",   icon: "bank",      tone: "emerald" },
  { key: "mosque",      icon: "mosque",    tone: "green"   },
  { key: "sports",      icon: "trophy",    tone: "red"     },
  { key: "industrial",  icon: "warehouse", tone: "slate"   },
  { key: "cleanroom",   icon: "clean",     tone: "cyan"    },
];

export function SectorsSection2() {
  const { t } = useTranslation();
      /*    desc={t("servicesSection.desc")}*/

  return (
    <section className="call-to-action">
      <img src={typeof heroAbout === "string" ? heroAbout : heroAbout.src} alt="" />
      <div className="container max-w-8xl mx-auto">
        <SectionHeading
        desc={t("sectorsSection.desc")}
titleStyle={{
  backgroundImage: "linear-gradient(135deg,#fff,#a5b4fc)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
}}          align="center"
                   title={
                    <>
  {t("sectorsSection.title")}                    </>
                  }
                 />
        
        

        <div className="apps-grid">
          {sectorKeys.map((a, i) => (
            <div key={a.key} data-aos="zoom-in" data-aos-delay={(i + 1) * 50}>
              <div className="app-tile">
                <span className={`app-icon tone-${a.tone}`}>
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
 
 
export function SectorsSection() {
  const { t } = useTranslation();

  return (
    <section className=" bg-primary">
      <div className="max-w-8xl mx-auto">
               <SectionHeading
          num={t("sectorsSection.kicker")}
          align="center"
          kickerVariant="light"
          title={
            <>
              {t("sectorsSection.title")}{" "}
              <em
                style={{
                  background: "#a5b4fc",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {t("sectorsSection.titleEm")}
              </em>
            </>
          }
          desc={t("sectorsSection.desc")}
          titleStyle={{
            backgroundImage: "linear-gradient(135deg,#fff,#a5b4fc)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
          descStyle={{ color: "rgba(255,255,255,0.7)" }}
        />
 

        <div className="apps-grid">
          {sectorKeys.map((a, i) => (
            <div key={a.key} data-aos="zoom-in" data-aos-delay={(i+1) * 50}>
              <div className="app-tile">
                <span className={`app-icon tone-${a.tone}`}>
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