import { AsyncStatus } from "./common";

export interface AboutTranslationVisionMission {
  title: string | null;
  description: string | null;
}

export interface AboutTranslationValues {
  title: string | null;
  description: string | null;
  items: Array<{ icon: string | null; description: string | null }>;
}

export interface AboutTranslation {
  title: string | null;
  description: string | null;
  vision: AboutTranslationVisionMission;
  mission: AboutTranslationVisionMission;
  values: AboutTranslationValues;
}

export interface AboutStats {
  years: number;
  services: number;
  projects: number;
  iso: number;
}

export interface About {
  translations: {
    ar: AboutTranslation;
    en: AboutTranslation;
  };
  vision_image: string | null;
  mission_image: string | null;
  values_image: string | null;
  stats: AboutStats;
  commercialRegister: string | null;
  taxNumber: string | null;
  riyadhMembership: string | null;
  images: (string | null)[];
  isoCertificate: string | null;
  value_icons: Array<{ key: string; icon: string }>;
  showSectors: boolean;
}

export interface AboutState {
  data: About | null;
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyTranslation = (): AboutTranslation => ({
  title: null,
  description: null,
  vision:  { title: null, description: null },
  mission: { title: null, description: null },
  values:  { title: null, description: null, items: [] },
});

const parseTranslation = (raw: any): AboutTranslation => ({
  title:       raw?.title       ?? null,
  description: raw?.description ?? null,
  vision: {
    title:       raw?.vision?.title       ?? null,
    description: raw?.vision?.description ?? null,
  },
  mission: {
    title:       raw?.mission?.title       ?? null,
    description: raw?.mission?.description ?? null,
  },
  values: {
    title:       raw?.values?.title       ?? null,
    description: raw?.values?.description ?? null,
    items: Array.isArray(raw?.values?.items)
      ? raw.values.items.map((it: any) => ({
          icon:        it?.icon        ?? null,
          description: it?.description ?? null,
        }))
      : [],
  },
});

export function createAboutModel(raw: Partial<any> = {}): About {
  return {
    translations: {
      ar: raw.translations?.ar ? parseTranslation(raw.translations.ar) : emptyTranslation(),
      en: raw.translations?.en ? parseTranslation(raw.translations.en) : emptyTranslation(),
    },
    vision_image:  raw.vision_image  ?? null,
    mission_image: raw.mission_image ?? null,
    values_image:  raw.values_image  ?? null,
    stats: {
      years:    raw.stats?.years    ?? 0,
      services: raw.stats?.services ?? 0,
      projects: raw.stats?.projects ?? 0,
      iso:      raw.stats?.iso      ?? 0,
    },
    commercialRegister: raw.commercial_register ?? raw.commercialRegister ?? null,
    taxNumber:          raw.tax_number          ?? raw.taxNumber          ?? null,
    riyadhMembership:   raw.riyadh_membership   ?? raw.riyadhMembership   ?? null,
    images:      Array.isArray(raw.images) ? raw.images : [null, null, null, null],
    isoCertificate: raw.iso_certificate ?? raw.isoCertificate ?? null,
    value_icons: Array.isArray(raw.value_icons) ? raw.value_icons : [],
    showSectors: Boolean(raw.show_sectors ?? raw.showSectors),
  };
}