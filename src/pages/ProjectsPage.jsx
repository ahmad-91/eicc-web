import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import heroProjects from "assets/hero-projects.jpg";

import { PageHero } from "components/common/PageShell";
import ProjectCard from "components/projects/ProjectCard";
import { ProjectCardSkeleton, SkBlock } from "skelton/zhaakelton";
import AsyncWidget from "utils/AsyncWidget";
import {
  fetchProjects,
  selectProjects,
  selectProjectsLoading,
  selectProjectsError,
  selectProjectsStatus,
} from "store/projectsSlice";

const FILTERS = ["all", "ongoing", "completed"];

export default function ProjectsPage() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const projects = useSelector(selectProjects);
  const loading  = useSelector(selectProjectsLoading);
  const error    = useSelector(selectProjectsError);
  const status   = useSelector(selectProjectsStatus);

  const [f, setF] = useState("all");

  useEffect(() => {
    if (status === "idle") dispatch(fetchProjects());
  }, [status, dispatch]);

  const visible =
    f === "all"
      ? projects
      : projects.filter((p) => p.status === f);

  return (
    <main>
      <PageHero
        image={heroProjects}
        tag={t("projectsPage.hero.tag")}
        title={t("projectsPage.hero.title")}
        subtitle={t("projectsPage.hero.subtitle")}
      />

      <section className=" ">

        <AsyncWidget
          loading={loading}
          error={error}
          dataList={projects.length}
          skeleton={
            <>
              {/* سكيلتون الفلاتر */}
              <div className="max-w-8xl mx-auto flex flex-wrap gap-3 justify-center mb-10">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkBlock key={i} w="90px" h="38px" rounded="100px" />
                ))}
              </div>

              {/* سكيلتون الشبكة */}
              <div className="max-w-8xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProjectCardSkeleton key={i} delay={i * 60} />
                ))}
              </div>
            </>
          }
          onRetry={() => dispatch(fetchProjects())}
        >
          {/* الفلاتر */}
          <div className="max-w-8xl mx-auto flex flex-wrap gap-3 justify-center mb-10">
            {FILTERS.map((key) => (
              <button
                key={key}
                onClick={() => setF(key)}
                className={`filter-pill ${f === key ? "active" : ""}`}
              >
                {t(`projectsPage.filters.${key}`)}
              </button>
            ))}
          </div>

          {/* الشبكة */}
          <div className="max-w-8xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((p, i) => (
              <div key={p.id ?? i} data-aos="fade-up" data-aos-delay={i * 60}>
                <ProjectCard p={p} />
              </div>
            ))}

            {visible.length === 0 && (
              <div className="col-span-full text-center py-16 text-slate-400 text-sm">
                {f === "all"
                  ? "لا توجد مشاريع حالياً"
                  : "لا توجد مشاريع في هذه الحالة"}
              </div>
            )}
          </div>
        </AsyncWidget>

      </section>
    </main>
  );
}