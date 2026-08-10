import { AsyncStatus } from "./common";

export interface CertificationTranslation {
  name: string | null;
  subject: string | null;
  body: string | null;
}

export interface Certification {
  id: number;
  slug: string;
  image_ar: string | null;
  image_en: string | null;
  badge: string | null;
  number: string | null;
  issue: string | null;
  expiry: string | null;
  sort_order: number;
  translations: {
    ar: CertificationTranslation;
    en: CertificationTranslation;
  };
}

export interface CertificationState {
  data: Certification[];
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyTranslation = (): CertificationTranslation => ({
  name: null, subject: null, body: null,
});

export function createCertificationModel(raw: Partial<Certification> = {}): Certification {
  return {
    id: raw.id ?? 0,
    slug: raw.slug ?? "",
    image_ar: raw.image_ar ?? null,
    image_en: raw.image_en ?? null,
    badge: raw.badge ?? null,
    number: raw.number ?? null,
    issue: raw.issue ?? null,
    expiry: raw.expiry ?? null,
    sort_order: raw.sort_order ?? 0,
    translations: {
      ar: { ...emptyTranslation(), ...raw.translations?.ar },
      en: { ...emptyTranslation(), ...raw.translations?.en },
    },
  };
}