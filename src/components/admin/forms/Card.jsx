export default function Card({ title, icon, children, tabs }) {
  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <span className="adm-card-head-icon">{icon}</span>
        <span className="adm-card-head-title">{title}</span>
        {tabs && <div className="adm-card-head-tabs">{tabs}</div>}
      </div>
      <div className="adm-card-body">{children}</div>
    </div>
  );
}
 