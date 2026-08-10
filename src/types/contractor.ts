import { AsyncStatus } from "./common";

export interface ContractorTranslation {
  name: string | null;
}

export interface Contractor {
  id: number;
  
  sort_order: number;
    image: string | null;

  translations: {
    ar: ContractorTranslation;
    en: ContractorTranslation;
  };
}

export interface ContractorState {
  data: Contractor[];
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyTranslation = (): ContractorTranslation => ({
  name: null,
});

export function createContractorModel(raw: Partial<Contractor> = {}): Contractor {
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
