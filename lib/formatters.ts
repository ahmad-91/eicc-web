export function slugify(input: string | null | undefined): string {
  const base = (input || "")
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^\w\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return base || `item-${Date.now()}`;
}

export function asObject(value: unknown): Record<string, any> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, any>;
  }
  return {};
}

export function asArray(value: unknown): any[] {
  return Array.isArray(value) ? value : [];
}

export function digitsOnly(value: string | null | undefined): string {
  return String(value || "").replace(/\D/g, "");
}

export function whatsappUrl(value: string | null | undefined): string | null {
  const digits = digitsOnly(value);
  return digits ? `https://wa.me/${digits}` : null;
}
