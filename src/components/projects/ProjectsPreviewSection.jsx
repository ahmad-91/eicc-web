import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SectionHeading } from "../common/SectionHeading";
import ProjectCard from "./ProjectCard";
import AsyncWidget from "utils/AsyncWidget";
import { ProjectCardSkeleton } from "skelton/zhaakelton";
import {
  fetchProjects,
  selectProjects,
  selectProjectsStatus,
  selectProjectsError,
} from "store/projectsSlice";
import { useTranslation } from "react-i18next";

export function ProjectsPreviewSection() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const projects = useSelector(selectProjects);
  const status = useSelector(selectProjectsStatus);
  const error = useSelector(selectProjectsError);
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProjects());
    }
  }, [status, dispatch]);

  return (
    <section className="section bg-pale/40 dark:bg-darkbg">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          num={t("projectsSection.num")}
          title={<>{t("projectsSection.titlePrefix")} <em>{t("projectsSection.titleHighlight")}</em></>}
          desc={t("projectsSection.desc")}
          buttonLabel={t("projectsSection.buttonLabel")}
          buttonTo="/projects"
        />
        <AsyncWidget
          status={status}
          error={status === "failed" ? error : null}
           skeleton={
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">
              {Array.from({ length: 3 }).map((_, i) => (
                <ProjectCardSkeleton key={i} delay={i * 60} />
              ))}
            </div>
          }
        >
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">
            {projects.slice(0, 3).map((p,index) => (
              <ProjectCard key={p.id} p={p} delay={(index+1) * 100} />
            ))}
          </div>
        </AsyncWidget>
      </div>
    </section>
  );
}