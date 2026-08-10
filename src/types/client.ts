import { AsyncStatus } from "./common";

export interface ClientTranslation {
  name: string | null;
}

export interface Client {
  id: number;
  sort_order: number;
  image: string | null;
  translations: {
    ar: ClientTranslation;
    en: ClientTranslation;
  };
}

export interface ClientState {
  data: Client[];
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyTranslation = (): ClientTranslation => ({
  name: null,
});

export function createClientModel(raw: Partial<Client> = {}): Client {
  return {
    id: raw.id ?? 0,
    sort_order: raw.sort_order ?? 0,
    image: raw.image ?? null,
    translations: {
      ar: { ...emptyTranslation(), ...raw.translations?.ar },
      en: { ...emptyTranslation(), ...raw.translations?.en },
    },
  };
}