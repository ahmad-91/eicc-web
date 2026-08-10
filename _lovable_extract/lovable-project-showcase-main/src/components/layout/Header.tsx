import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon } from "@/components/Icon";

import { company } from "@/data/eicc";

const nav = [
  { to: "/", label: "الرئيسية" },
  { to: "/about", label: "من نحن" },
  { to: "/services", label: "خدماتنا" },
  { to: "/projects", label: "مشاريعنا" },
  { to: "/certifications", label: "الشهادات" },
  { to: "/contact", label: "تواصل معنا" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 backdrop-blur-md bg-white/90 border-b border-primary/10">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-5 md:px-8 h-[74px]">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-navy to-primary flex items-center justify-center text-white font-black text-xl shadow-md ring-1 ring-skylight/60">
            E

          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-extrabold text-navy">{company.nameAr}</span>
            <span className="text-[10px] font-medium text-sky tracking-wide">{company.nameEn}</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: n.to === "/" }}
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-l from-primary to-sky text-white font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition"
          >
            <Icon name="send" size={16} /> تواصل معنا
          </Link>
          <button
            className="lg:hidden w-10 h-10 rounded-lg border border-primary/20 text-navy flex items-center justify-center"
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>

        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-primary/10 bg-white px-5 py-3 flex flex-col gap-1">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: n.to === "/" }}
              className="nav-link"
              activeProps={{ className: "nav-link active" }}
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
