import { AsyncStatus } from "./common";

export interface HeroTranslation {
  title: string | null;
  description: string | null;
}

export interface Hero {
  image: string | null;
  video: string | null;
  videoAutoplay: boolean;
   translations: {
    ar: HeroTranslation;
    en: HeroTranslation;
  };
}

export interface HeroState {
  data: Hero | null;
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

export function createHeroModel(raw: Partial<Hero> = {}): Hero {
  return {
    image: raw.image ?? null,
    video: raw.video ?? null,
    videoAutoplay: raw.videoAutoplay ?? false,
     translations: {
      ar: {
        title: raw.translations?.ar?.title ?? null,
        description: raw.translations?.ar?.description ?? null,
      },
      en: {
        title: raw.translations?.en?.title ?? null,
        description: raw.translations?.en?.description ?? null,
      },
    },
  };
}