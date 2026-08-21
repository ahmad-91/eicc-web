import { useTranslation } from "react-i18next";
import heroAbout from "assets/about-fitout.jpg";

export default function CallToAction() {
  const { t } = useTranslation();

  return (
    <section id="call-to-action" className="call-to-action    section dark-background">
      <img src={heroAbout} alt="" />
      <div className="container max-w-7xl mx-auto text-center">
        <div className="row justify-content-center  " data-aos="zoom-in" data-aos-delay="100">
          <div className="col-xl-10">
            <div className="text-center   ">
              <h3 className="mb-2">{t("callToAction.title")}</h3>
              <p className="mb-2">{t("callToAction.desc")}</p>
              <a className="cta-btn" href="/contact">{t("callToAction.buttonLabel")}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}