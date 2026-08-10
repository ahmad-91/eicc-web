import { createAboutModel } from "./about";
import { createContactModel } from "./contact";
import { createHeroModel } from "./hero";
import { createProjectModel } from "./project";
 
export type EntityType =
  | "service"
  | "project"
  | "hero"
  | "about"
  | "contact"
  | "why";

/** كل الـ attributes لكل نوع — مأخوذة من create*Model */
export const TYPE_ATTRIBUTES: Record<EntityType, string[]> = {
  project: Object.keys(createProjectModel()),
  hero: Object.keys(createHeroModel()),
  about: Object.keys(createAboutModel()),
  contact: Object.keys(createContactModel()),
  service: [],
  why: []
};

/** قوالب فارغة لكل نوع */
export const EMPTY_MODELS = {
   project: createProjectModel(),
  hero: createHeroModel(),
  about: createAboutModel(),
  contact: createContactModel(),
 } as const;

/** يطبع attributes العنصر في الـ console */
export function printEntityAttributes(
  type: EntityType,
  data: Record<string, unknown> | null | undefined
): void {
  const keys = TYPE_ATTRIBUTES[type] ?? Object.keys(data ?? {});
  const label = type.toUpperCase();

  console.group(`📋 ${label} attributes`);
  keys.forEach((key) => {
    const value = data?.[key];
    if (Array.isArray(value)) {
      console.log(`  ${key}:`, `[${value.length} items]`, value);
    } else if (value && typeof value === "object") {
      console.log(`  ${key}:`, value);
    } else {
      console.log(`  ${key}:`, value ?? "—");
    }
  });
  console.groupEnd();
}

 