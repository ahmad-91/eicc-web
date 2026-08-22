import type { IconType } from "react-icons";
import {
  BsArrowUpSquareFill,
  BsBrightnessHighFill,
  BsBuildingFill,
  BsCpuFill,
  BsDoorClosedFill,
  BsDropletFill,
  BsFuelPumpFill,
  BsGearFill,
  BsGridFill,
  BsHouseDoorFill,
  BsHouseGearFill,
  BsLightningChargeFill,
  BsLightningFill,
  BsShieldFill,
  BsSnow2,
  BsSunFill,
  BsThermometerSun,
  BsTreeFill,
  BsWind,
} from "react-icons/bs";

export type ServiceItem = {
  key: string;
  Icon: IconType;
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
  { key: "civil", Icon: BsBuildingFill },
  { key: "industrial", Icon: BsHouseGearFill },
  { key: "fuel", Icon: BsFuelPumpFill },
  { key: "mep", Icon: BsGearFill },
  { key: "fitout", Icon: BsHouseDoorFill },
  { key: "carpentry", Icon: BsDoorClosedFill },
  { key: "cleanrooms", Icon: BsShieldFill },
  { key: "ductwork", Icon: BsWind },
  { key: "metalwork", Icon: BsGridFill },
  { key: "shading", Icon: BsSunFill },
  { key: "water", Icon: BsDropletFill },
  { key: "cooling", Icon: BsSnow2 },
  { key: "bms", Icon: BsCpuFill },
  { key: "lowvoltage", Icon: BsLightningChargeFill },
  { key: "emergency", Icon: BsLightningFill },
  { key: "hvac", Icon: BsThermometerSun },
  { key: "elevators", Icon: BsArrowUpSquareFill },
  { key: "solar", Icon: BsBrightnessHighFill },
  { key: "landscape", Icon: BsTreeFill },
];

export function serviceAnchorId(key: string) {
  return `service-${key}`;
}
