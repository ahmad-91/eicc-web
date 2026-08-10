export type AsyncStatus = "idle" | "loading" | "succeeded" | "failed";

export interface Section {
  image: string | null;
  title: string | null;
  description: string | null;
}

export interface ValueItem {
  icon: string | null;
  title: string | null;
  description: string | null;
}

export function createSection(raw?: Partial<Section> | null): Section | null {
  if (!raw) return null;
  return {
    image:       raw.image       ?? null,
    title:       raw.title       ?? null,
    description: raw.description ?? null,
  };
}

export function createValueItem(raw?: Partial<ValueItem>): ValueItem {
  return {
    icon:        raw?.icon        ?? null,
    title:       raw?.title       ?? null,
    description: raw?.description ?? null,
  };
}
