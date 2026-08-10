import { AsyncStatus } from "./common";

export interface ContactSocial {
  whatsapp: string | null;
  facebook: string | null;
  instagram: string | null;
  linkedin: string | null;
  twitter: string | null;
  tiktok: string | null;
  snapchat: string | null;
  telegram: string | null;
  youtube: string | null;
}

export interface ContactTranslation {
  address1: string | null;
  address2: string | null;
  working_hours1: string | null;
  working_hours2: string | null;
}

export interface Contact {
  email1: string | null;
  email2: string | null;
  phone1: string | null;
  phone2: string | null;
  map_embed: string | null;
  social: ContactSocial;
  translations: {
    ar: ContactTranslation;
    en: ContactTranslation;
  };
}

export interface ContactState {
  data: Contact | null;
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

export function createContactModel(raw: Partial<Contact> = {}): Contact {
  return {
    email1: raw.email1 ?? null,
    email2: raw.email2 ?? null,
    phone1: raw.phone1 ?? null,
    phone2: raw.phone2 ?? null,
    map_embed: raw.map_embed ?? null,
    social: {
      whatsapp: raw.social?.whatsapp ?? null,
      facebook: raw.social?.facebook ?? null,
      instagram: raw.social?.instagram ?? null,
      linkedin: raw.social?.linkedin ?? null,
      twitter: raw.social?.twitter ?? null,
      tiktok: raw.social?.tiktok ?? null,
      snapchat: raw.social?.snapchat ?? null,
      telegram: raw.social?.telegram ?? null,
      youtube: raw.social?.youtube ?? null,
    },
    translations: {
      ar: {
        address1: raw.translations?.ar?.address1 ?? null,
        address2: raw.translations?.ar?.address2 ?? null,
        working_hours1: raw.translations?.ar?.working_hours1 ?? null,
        working_hours2: raw.translations?.ar?.working_hours2 ?? null,
      },
      en: {
        address1: raw.translations?.en?.address1 ?? null,
        address2: raw.translations?.en?.address2 ?? null,
        working_hours1: raw.translations?.en?.working_hours1 ?? null,
        working_hours2: raw.translations?.en?.working_hours2 ?? null,
      },
    },
  };
}