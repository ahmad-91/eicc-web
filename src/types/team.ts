import { AsyncStatus } from "./common";

export type TeamMemberType = "staff" | "partner";

export interface TeamGroupItemTranslation {
  title: string | null;
}

export interface TeamGroupItem {
  id: number;
  count: number;

  color: string;
  icon: string;
  translations: {
    ar: TeamGroupItemTranslation;
    en: TeamGroupItemTranslation;
  };
}

export interface TeamGroupTranslation {
  title: string | null;
}

export interface TeamGroup {
  id: number;
  key: string;
  translations: {
    ar: TeamGroupTranslation;
    en: TeamGroupTranslation;
  };
  items: TeamGroupItem[];
}

export interface TeamMemberTranslation {
  name: string | null;
  country: string | null;
  role: string | null;
}

export interface TeamMember {
  id: number;
  photo: string | null;
  type: TeamMemberType;
  translations: {
    ar: TeamMemberTranslation;
    en: TeamMemberTranslation;
  };
}

export interface Team {
  groups: TeamGroup[];
  members: TeamMember[];
}

export interface TeamState {
  data: Team | null;
  loading: boolean;
  error: string | null;
  status: AsyncStatus;
}

const emptyGroupItemTranslation = (): TeamGroupItemTranslation => ({
  title: null,
});

const emptyGroupTranslation = (): TeamGroupTranslation => ({
  title: null,
});

const emptyMemberTranslation = (): TeamMemberTranslation => ({
  name: null,
  country: null,
  role: null,
});

export function createTeamGroupItemModel(
  raw: Partial<TeamGroupItem> = {},
): TeamGroupItem {
  return {
    id: raw.id ?? 0,
    count: raw.count ?? 0,
    color: raw.color ?? "",
    icon: raw.icon ?? "",

    translations: {
      ar: { ...emptyGroupItemTranslation(), ...raw.translations?.ar },
      en: { ...emptyGroupItemTranslation(), ...raw.translations?.en },
    },
  };
}

export function createTeamGroupModel(raw: Partial<TeamGroup> = {}): TeamGroup {
  return {
    id: raw.id ?? 0,
    key: raw.key ?? "",
    translations: {
      ar: { ...emptyGroupTranslation(), ...raw.translations?.ar },
      en: { ...emptyGroupTranslation(), ...raw.translations?.en },
    },
    items: (raw.items ?? []).map((item) => createTeamGroupItemModel(item)),
  };
}

export function createTeamMemberModel(
  raw: Partial<TeamMember> = {},
): TeamMember {
  return {
    id: raw.id ?? 0,
    photo: raw.photo ?? null,
    type: raw.type ?? "staff",
    translations: {
      ar: { ...emptyMemberTranslation(), ...raw.translations?.ar },
      en: { ...emptyMemberTranslation(), ...raw.translations?.en },
    },
  };
}

export function createTeamModel(raw: Partial<Team> = {}): Team {
  return {
    groups: (raw.groups ?? []).map((g) => createTeamGroupModel(g)),
    members: (raw.members ?? []).map((m) => createTeamMemberModel(m)),
  };
}
