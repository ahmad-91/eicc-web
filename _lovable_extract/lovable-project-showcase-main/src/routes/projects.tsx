import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell, PageHero } from "@/components/layout/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import heroProjects from "@/assets/hero-projects.jpg";
import { projects } from "@/data/eicc";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "مشاريعنا | EICC — أعمال منجزة وحالية" },
      { name: "description", content: "قائمة مشاريع EICC مع Amazon، Aramco، TOTAL، وزارة العمل، وزارة الثقافة، STC وغيرها." },
      { property: "og:title", content: "مشاريعنا — EICC" },
      { property: "og:description", content: "مشاريع مع كبار العملاء في المملكة." },
    ],
  }),
  component: Projects,
});

const filters = ["الكل", "قيد التنفيذ", "منجز"] as const;

function Projects() {
  const [f, setF] = useState<(typeof filters)[number]>("الكل");
  const list = f === "الكل" ? projects : projects.filter((p) => p.status === f);

  return (
    <PageShell>
      <PageHero image={heroProjects} tag="مشاريعنا" title="أحدث مشاريعنا" subtitle="مشاريع نفتخر بتنفيذها بالجودة والاحترافية العالية." />

      <section className="py-[88px] px-[5%]">
        <div className="max-w-[1280px] mx-auto flex flex-wrap gap-3 justify-center mb-10">
          {filters.map((t) => (
            <button key={t} onClick={() => setF(t)} className={`filter-pill ${f === t ? "active" : ""}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <div key={p.title} data-aos="fade-up" data-aos-delay={i * 60}>
              <ProjectCard p={p} />
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
