// src/features/projects/Projects.jsx
import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  fetchProjects,
  selectProjects,
  selectProjectsError,
  selectProjectsLoading,
} from "store/projectsSlice";
import { selectServices, selectServicesLoading } from "store/servicesSlice";
import { SectionHead } from "components/common/sectionTitle";
import AsyncWidget from "utils/AsyncWidget";
import ProjectsSkeleton from "skelton/ProjectsSkelton";
import ProjectCard from "components/projects/ProjectCard";

export default function Projects() {
  const dispatch = useDispatch();
  const projects = useSelector(selectProjects);
  const services = useSelector(selectServices);
  const loading = useSelector(selectProjectsLoading);
  const servicesLoading = useSelector(selectServicesLoading);
  const error = useSelector(selectProjectsError);

  const [activeServiceId, setActiveServiceId] = useState("all");

  const serviceFilters = useMemo(
    () => [
      { id: "all", label: "الكل" },
      ...services.map((s) => ({
        id: String(s.id),
        label: s.title,
      })),
    ],
    [services],
  );

  const serviceById = useMemo(() => {
    const map = new Map();
    services.forEach((s) => {
      if (s.id != null) map.set(String(s.id), s);
    });
    return map;
  }, [services]);

  const linkedProjects = useMemo(
    () => projects.filter((p) => p.serviceId != null),
    [projects],
  );

  const visible = useMemo(() => {
    if (activeServiceId === "all") return linkedProjects;
    return linkedProjects.filter(
      (p) => String(p.serviceId) === activeServiceId,
    );
  }, [linkedProjects, activeServiceId]);

  const isLoading = loading || servicesLoading;

  return (
    <section id="projects" className="bg-white ">
      <SectionHead
        delay={140}
        tag=" مشاريعنا "
        desscription="   نخبة من المشاريع التي نفذناها بدقة واحترافية عالية
"
      >
        أبرز <em>مشاريعنا المنجزة</em>
      </SectionHead>

      {serviceFilters.length > 1 && (
        <div
          className="flex items-center justify-center gap-3 flex-wrap mb-10"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {serviceFilters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${activeServiceId === f.id ? "active" : ""}`}
              onClick={() => setActiveServiceId(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <AsyncWidget
        loading={isLoading}
        error={error}
        dataList={projects.length}
        skeleton={<ProjectsSkeleton />}
        onRetry={() => dispatch(fetchProjects())}
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visible.map((p, i) => (
            <ProjectCard
              key={p.id ?? i}
              project={p}
              service={serviceById.get(String(p.serviceId))}
              delay={i * 80}
            />
          ))}

          {visible.length === 0 && (
            <div className="col-span-full text-center py-16 text-slate-400 text-sm">
              {activeServiceId === "all"
                ? "لا توجد مشاريع حالياً"
                : "لا توجد مشاريع مرتبطة بهذه الخدمة حالياً"}
            </div>
          )}
        </div>
      </AsyncWidget>

      {/* ── زر عرض الكل ── */}
      <div className="text-center mt-10">
        <Link to="/projects" className="btn-soft3 inline-block">
          <i className="bi bi-diagram-project-fill"></i> عرض كل المشاريع
        </Link>
      </div>
    </section>
  );
}
