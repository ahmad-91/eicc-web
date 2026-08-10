import { type ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/Icon";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Header />
      <main className="flex-1 pt-[74px]">{children}</main>
      <Footer />
    </div>
  );
}

export function PageHero({
  title,
  subtitle,
  tag,
  image,
  crumb,
}: {
  title: string;
  subtitle?: string;
  tag?: string;
  image?: string;
  crumb?: string;
}) {
  return (
    <section className="relative overflow-hidden text-white py-24 md:py-32 px-[5%]">
      {image ? (
        <img
          src={image}
          alt=""
          className="absolute inset-0 w-full h-full object-cover hero-zoom"
          aria-hidden
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-primary to-navy" />
      )}
      <div className="absolute inset-0 page-hero-overlay" aria-hidden />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, #a5b4fc 0, transparent 40%), radial-gradient(circle at 80% 70%, #6366f1 0, transparent 40%)",
        }}
        aria-hidden
      />

      <div className="hero-light-sweep" aria-hidden />
      <div className="relative max-w-[1280px] mx-auto text-center">
        {tag && (
          <span className="hero-fade inline-block px-4 py-1.5 rounded-full bg-white/15 text-skylight text-xs font-bold mb-5 ring-1 ring-skylight/40 backdrop-blur">
            {tag}
          </span>
        )}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          <span className="title-sweep" data-aos="zoom-in">{title}</span>
        </h1>
        {subtitle && (
          <p className="hero-fade max-w-2xl mx-auto text-white/85 leading-loose" style={{ animationDelay: ".25s" }}>
            {subtitle}
          </p>
        )}

        <nav
          className="crumb hero-fade mt-8 inline-flex mx-auto items-center gap-2 text-xs md:text-sm text-white/70 bg-white/10 backdrop-blur px-4 py-2 rounded-full ring-1 ring-white/20"
          style={{ animationDelay: ".4s" }}
          aria-label="breadcrumbs"
        >
          <Link to="/" className="inline-flex items-center gap-1.5 text-white/85 hover:text-white">
            <Icon name="work" size={14} /> الرئيسية
          </Link>
          <span className="opacity-50">/</span>
          <span className="text-skylight font-bold">{crumb ?? title}</span>
        </nav>
      </div>
    </section>
  );
}
