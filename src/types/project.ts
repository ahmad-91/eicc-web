import { AsyncStatus } from "./common";

export interface ProjectTranslation {
  title: string | null;
  description: string | null;
  status: string | null;
  duration: string | null;
  location: string | null;
  date: string | null;
  client: string | null;
}

export interface Project {
  id: number;
  slug: string;
  image: string | null;
  gallery: string[] | null;
  value: string | null;
  translations: {
    ar: ProjectTranslation;
    en: ProjectTranslation;
  };
}

export interface ProjectState {
  data: Project[];
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyTranslation = (): ProjectTranslation => ({
  title: null, description: null, status: null,
  duration: null, location: null, date: null, client: null,
});

export function createProjectModel(raw: Partial<Project> = {}): Project {
  return {
    id: raw.id ?? 0,
    slug: raw.slug ?? "",
    image: raw.image ?? null,
    gallery: raw.gallery ?? null,
    value: raw.value ?? null,
    translations: {
      ar: { ...emptyTranslation(), ...raw.translations?.ar },
      en: { ...emptyTranslation(), ...raw.translations?.en },
    },
  };
}