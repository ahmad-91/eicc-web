// Client-side: يطلب من نفس الـ origin (لا CORS)، والسيرفر يعمل proxy للـ Laravel API
export type ZhaData = {
  hero: { image: string };
  about: {
    image1: string;
    image2: string;
    description: string;
    vision: { icon: string; title: string; description: string };
    mission: { icon: string; title: string; description: string };
    message: { icon: string; title: string; description: string };
    features: Array<{ icon: string; color1: string; color2: string; title: string; description: string }>;
  };
  contact: { address1: string };
  services: Array<{
    id: number;
    badge: string | null;
    icon: string;
    icon_color1: string;
    icon_color2: string;
    title: string;
    description: string;
    card_image: string;
  }>;
  why: Array<{ icon: string; bg1: string; bg2: string; title: string; description: string }>;
};

export async function fetchAllZhaData(): Promise<ZhaData> {
  const res = await fetch("/api/zha", { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`Failed to load: ${res.status}`);
  const { hero, about, services, contact, why } = await res.json();

  const aboutFeatures = (about?.features ?? []).map((f: any) => ({
    icon: f.icon ?? "",
    color1: f.color1 ?? f.icon_color1 ?? "#0077b6",
    color2: f.color2 ?? f.icon_color2 ?? "#00b4d8",
    title: f.title ?? "",
    description: f.description ?? "",
  }));

  return {
    hero: { image: hero?.image ?? "" },
    about: {
      image1: about?.image1 ?? "",
      image2: about?.image2 ?? "",
      description: about?.description ?? "",
      vision: about?.vision ?? { icon: "🌟", title: "", description: "" },
      mission: about?.mission ?? { icon: "🎯", title: "", description: "" },
      message: about?.message ?? { icon: "💎", title: "", description: "" },
      features: aboutFeatures,
    },
    contact: { address1: contact?.address1 ?? "دمشق" },
    services: (Array.isArray(services) ? services : []).map((s: any) => ({
      id: s.id,
      badge: s.badge ?? null,
      icon: s.icon ?? "🔧",
      icon_color1: s.icon_color1 ?? "#0077b6",
      icon_color2: s.icon_color2 ?? "#00b4d8",
      title: s.title ?? "",
      description: s.description ?? "",
      card_image: s.card_image ?? "",
    })),
    why: (Array.isArray(why) ? why : []).map((w: any) => ({
      icon: w.icon ?? "",
      bg1: w.icon_bg_color1 ?? w.bg1 ?? "#e0f0fb",
      bg2: w.icon_bg_color2 ?? w.bg2 ?? "#c5e8f5",
      title: w.title ?? "",
      description: w.description ?? "",
    })),
  };
}
