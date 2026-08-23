import { asArray, asObject } from "./formatters";

export function emptyHero() {
  return {
    image: null,
    translations: {
      ar: { title: null, description: null },
      en: { title: null, description: null },
    },
  };
}

export function formatHero(hero: any) {
  const t = asObject(hero.translations);
  const ar = asObject(t.ar);
  const en = asObject(t.en);
  return {
    image: hero.image ?? null,
    translations: {
      ar: { title: ar.title ?? null, description: ar.description ?? null },
      en: { title: en.title ?? null, description: en.description ?? null },
    },
  };
}

function emptyLocaleVm() {
  return {
    title: null,
    description: null,
    vision: { title: null, description: null },
    mission: { title: null, description: null },
    values: { title: null, description: null, items: [] as any[] },
  };
}

export function emptyAbout() {
  return {
    translations: { ar: emptyLocaleVm(), en: emptyLocaleVm() },
    vision_image: null,
    mission_image: null,
    values_image: null,
    stats: { years: 0, services: 0, projects: 0, iso: 0 },
    commercial_register: null,
    tax_number: null,
    riyadh_membership: null,
    images: [null, null, null, null],
    iso_certificate: null,
    value_icons: [] as any[],
    show_sectors: false,
  };
}

export function formatAbout(about: any) {
  const t = asObject(about.translations);
  const icons = asArray(about.valueIcons);
  const buildLocale = (locale: string) => {
    const loc = asObject(t[locale]);
    const vision = asObject(loc.vision);
    const mission = asObject(loc.mission);
    const values = asObject(loc.values);
    const items = asArray(values.items).map((item: any, i: number) => ({
      icon: icons[i]?.icon ?? item?.icon ?? null,
      description: item?.description ?? null,
    }));
    return {
      title: loc.title ?? null,
      description: loc.description ?? null,
      vision: { title: vision.title ?? null, description: vision.description ?? null },
      mission: { title: mission.title ?? null, description: mission.description ?? null },
      values: {
        title: values.title ?? null,
        description: values.description ?? null,
        items,
      },
    };
  };

  return {
    translations: {
      ar: buildLocale("ar"),
      en: buildLocale("en"),
    },
    vision_image: about.visionImage ?? null,
    mission_image: about.missionImage ?? null,
    values_image: about.valuesImage ?? null,
    stats: {
      years: about.statYears ?? 0,
      services: about.statServices ?? 0,
      projects: about.statProjects ?? 0,
      iso: about.statIso ?? 0,
    },
    commercial_register: about.commercialRegister ?? null,
    tax_number: about.taxNumber ?? null,
    riyadh_membership: about.riyadhMembership ?? null,
    images: [about.image1 ?? null, about.image2 ?? null, about.image3 ?? null, about.image4 ?? null],
    iso_certificate: about.isoCertificate ?? null,
    value_icons: icons,
    show_sectors: Boolean(about.showSectors),
  };
}

export function emptyContact() {
  return {
    email1: null,
    email2: null,
    phone1: null,
    phone2: null,
    map_embed: null,
    social: {
      whatsapp: null,
      facebook: null,
      instagram: null,
      linkedin: null,
      twitter: null,
      tiktok: null,
      snapchat: null,
      telegram: null,
      youtube: null,
    },
    translations: {
      ar: { address1: null, address2: null, working_hours1: null, working_hours2: null },
      en: { address1: null, address2: null, working_hours1: null, working_hours2: null },
    },
  };
}

export function formatContact(c: any) {
  const t = asObject(c.translations);
  const ar = asObject(t.ar);
  const en = asObject(t.en);
  return {
    email1: c.email1 ?? null,
    email2: c.email2 ?? null,
    phone1: c.phone1 ?? null,
    phone2: c.phone2 ?? null,
    map_embed: c.mapEmbed ?? null,
    social: {
      whatsapp: c.whatsapp ?? null,
      facebook: c.facebook ?? null,
      instagram: c.instagram ?? null,
      linkedin: c.linkedin ?? null,
      twitter: c.twitter ?? null,
      tiktok: c.tiktok ?? null,
      snapchat: c.snapchat ?? null,
      telegram: c.telegram ?? null,
      youtube: c.youtube ?? null,
    },
    translations: {
      ar: {
        address1: ar.address1 ?? null,
        address2: ar.address2 ?? null,
        working_hours1: ar.working_hours1 ?? null,
        working_hours2: ar.working_hours2 ?? null,
      },
      en: {
        address1: en.address1 ?? null,
        address2: en.address2 ?? null,
        working_hours1: en.working_hours1 ?? null,
        working_hours2: en.working_hours2 ?? null,
      },
    },
  };
}

export function formatTeam(groups: any[], members: any[]) {
  return {
    groups: groups.map((g) => {
      const t = asObject(g.translations);
      return {
        id: g.id,
        key: g.key,
        translations: {
          ar: { title: asObject(t.ar).title ?? null },
          en: { title: asObject(t.en).title ?? null },
        },
        items: (g.items || []).map((item: any) => {
          const it = asObject(item.translations);
          return {
            id: item.id,
            count: item.count ?? 0,
            icon: item.icon ?? null,
            color: item.color ?? null,
            translations: {
              ar: { title: asObject(it.ar).title ?? null },
              en: { title: asObject(it.en).title ?? null },
            },
          };
        }),
      };
    }),
    members: members.map((m) => {
      const t = asObject(m.translations);
      const ar = asObject(t.ar);
      const en = asObject(t.en);
      return {
        id: m.id,
        photo: m.photo ?? null,
        type: m.type || "staff",
        sort_order: m.sortOrder ?? 0,
        translations: {
          ar: { name: ar.name ?? null, country: ar.country ?? null, role: ar.role ?? null },
          en: { name: en.name ?? null, country: en.country ?? null, role: en.role ?? null },
        },
      };
    }),
  };
}

export function formatNamedItem(row: any) {
  const t = asObject(row.translations);
  return {
    id: row.id,
    sort_order: row.sortOrder ?? 0,
    image: row.image ?? null,
    translations: {
      ar: { name: asObject(t.ar).name ?? null },
      en: { name: asObject(t.en).name ?? null },
    },
  };
}

export function formatProject(row: any) {
  const t = asObject(row.translations);
  return {
    id: row.id,
    slug: row.slug,
    image: row.image ?? null,
    gallery: asArray(row.gallery),
    value: row.value ?? null,
    sort_order: row.sortOrder ?? 0,
    translations: {
      ar: asObject(t.ar),
      en: asObject(t.en),
    },
  };
}

function fmtDate(d: Date | null | undefined) {
  if (!d) return null;
  return d.toISOString().slice(0, 10);
}

export function formatCertificate(row: any) {
  const t = asObject(row.translations);
  return {
    id: row.id,
    slug: row.slug,
    image_ar: row.imageAr ?? null,
    image_en: row.imageEn ?? null,
    badge: row.badge ?? null,
    number: row.number ?? null,
    issue: fmtDate(row.issue),
    expiry: fmtDate(row.expiry),
    sort_order: row.sortOrder ?? 0,
    translations: {
      ar: asObject(t.ar),
      en: asObject(t.en),
    },
  };
}
