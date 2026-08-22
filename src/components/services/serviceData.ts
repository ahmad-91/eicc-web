export type ServiceItem = {
  key: string;
  icon: string;
};

/** Core services shown on the homepage (8 cards = balanced 3-col grid). */
export const HOME_SERVICE_KEYS = [
  "civil",
  "mep",
  "fitout",
  "industrial",
  "cleanrooms",
  "solar",
  "bms",
  "water",
] as const;

export const serviceKeys: ServiceItem[] = [
  { key: "civil", icon: "building" },
  { key: "industrial", icon: "factory" },
  { key: "fuel", icon: "fuel" },
  { key: "mep", icon: "cog" },
  { key: "fitout", icon: "fitout" },
  { key: "carpentry", icon: "door" },
  { key: "cleanrooms", icon: "clean" },
  { key: "ductwork", icon: "wind" },
  { key: "metalwork", icon: "metal" },
  { key: "shading", icon: "shade" },
  { key: "water", icon: "water" },
  { key: "cooling", icon: "snow" },
  { key: "bms", icon: "bms" },
  { key: "lowvoltage", icon: "zap" },
  { key: "emergency", icon: "zap" },
  { key: "hvac", icon: "hvac" },
  { key: "elevators", icon: "elevator" },
  { key: "solar", icon: "sun" },
  { key: "landscape", icon: "landscape" },
];

export function serviceAnchorId(key: string) {
  return `service-${key}`;
}
