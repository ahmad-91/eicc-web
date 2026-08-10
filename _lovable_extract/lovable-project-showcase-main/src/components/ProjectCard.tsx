import warehouseImg from "@/assets/proj-warehouse.jpg";
import fuelstationImg from "@/assets/proj-fuelstation.jpg";
import instituteImg from "@/assets/proj-institute.jpg";
import officeImg from "@/assets/proj-office.jpg";
import retailImg from "@/assets/proj-retail.jpg";

export const projectImgs: Record<string, string> = {
  warehouse: warehouseImg,
  fuelstation: fuelstationImg,
  institute: instituteImg,
  office: officeImg,
  retail: retailImg,
};

type Project = {
  status: string;
  title: string;
  desc: string;
  date: string;
  location: string;
  value: string;
  duration?: string;
  client?: string;
  image?: string;
};

export function ProjectCard({ p }: { p: Project }) {
  const img = (p.image && projectImgs[p.image]) || officeImg;
  const statusClass = /منجز|منجزة|Done/i.test(p.status) ? "done" : "wip";
  return (
    <article className="proj-card">
      <div className="proj-img-wrap">
        <img src={img} alt={p.title} loading="lazy" />
      </div>
      <div className="proj-base-veil" />
      <span className={`proj-status ${statusClass}`}>{p.status}</span>
      {/* Teaser (visible until hover) */}
      <div className="proj-teaser">
        <h3>{p.title}</h3>
        <div className="teaser-meta">
          <span>{p.location}</span>
          <span>{p.date}</span>
        </div>
      </div>
      {/* Hover reveal from left */}
      <div className="proj-reveal">
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="reveal-info">
          <div className="cell"><span>القيمة</span><b>{p.value}</b></div>
          {p.duration && <div className="cell"><span>المدة</span><b>{p.duration}</b></div>}
          <div className="cell"><span>الموقع</span><b>{p.location}</b></div>
          <div className="cell"><span>التاريخ</span><b>{p.date}</b></div>
        </div>
        {p.client && (
          <div className="reveal-client">
            العميل: <b>{p.client}</b>
          </div>
        )}
      </div>
    </article>
  );
}
