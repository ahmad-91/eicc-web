import React from "react";
import {
  Building2, Factory, Fuel, Cog, Settings, LayoutPanelLeft, DoorOpen, Pipette,
  Wind, Boxes, Umbrella, Droplets, Snowflake, MonitorSpeaker, Monitor, Radio, Zap,
  ThermometerSun, ArrowUpSquare, Sun, TreePine, Target, Handshake, Lightbulb,
  ShieldCheck, Leaf, Phone, Mail, Globe, MapPin, Users, CheckCircle2, Award,
  FileSignature, ArrowLeft, Send, Ruler, Menu, X, MessageSquare, Briefcase,
  Diamond, ClipboardList, Contact, CalendarDays, Hash, Building,
  BookOpen, Building2 as HospitalIcon, Store, Home, Landmark, BedDouble, Plane,
  GraduationCap, Trophy, Warehouse, Shield, Banknote, Package,
  Eye, Crosshair,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  building: Building2, factory: Settings, fuel: Fuel, cog: Cog,
  fitout: LayoutPanelLeft, door: DoorOpen, clean: Pipette, wind: Wind,
  metal: Boxes, shade: Umbrella, water: Droplets, snow: Snowflake,
  bms: Monitor, radio: Radio, zap: Zap, hvac: ThermometerSun,
  elevator: ArrowUpSquare, sun: Sun, landscape: TreePine,
  target: Crosshair, handshake: Handshake, bulb: Lightbulb, shield: ShieldCheck,
  leaf: Leaf, phone: Phone, mail: Mail, globe: Globe, pin: MapPin,
  users: Users, check: CheckCircle2, award: Award, sign: FileSignature,
  arrow: ArrowLeft, send: Send, ruler: Ruler, menu: Menu, close: X,
  chat: MessageSquare, briefcase: Briefcase, diamond: Diamond,
  clipboard: ClipboardList, id: Contact, calendar: CalendarDays, hash: Hash,
  work: Building, eye: Eye,
  book: BookOpen, hospital: HospitalIcon, shop: Store, home: Home,
  landmark: Landmark, hotel: BedDouble, plane: Plane, grad: GraduationCap,
  trophy: Trophy, mosque: Landmark, warehouse: Package, guard: Shield,
  bank: Banknote, industrial: Warehouse, ductwork: MonitorSpeaker,
};


export type IconName = keyof typeof map;

export function Icon({ name, className, size = 20, strokeWidth = 2 }: {
  name: string; className?: string; size?: number; strokeWidth?: number;
}) {
  const C = map[name] ?? Diamond;
  return <C className={className} size={size} strokeWidth={strokeWidth} aria-hidden />;
}

/* ─── Tone palette: colored icon tiles ─── */
/* Each tone -> { a: light gradient start, b: gradient end, c: icon/foreground } */
const BRAND_TONE = { a: "#eef1fb", b: "#e0e7ff", c: "#2b2585" };

export const tones: Record<string, { a: string; b: string; c: string }> = {
  indigo: BRAND_TONE,
  blue: BRAND_TONE,
  sky: BRAND_TONE,
  cyan: BRAND_TONE,
  teal: BRAND_TONE,
  emerald: BRAND_TONE,
  green: BRAND_TONE,
  lime: BRAND_TONE,
  amber: BRAND_TONE,
  orange: BRAND_TONE,
  red: BRAND_TONE,
  rose: BRAND_TONE,
  pink: BRAND_TONE,
  fuchsia: BRAND_TONE,
  purple: BRAND_TONE,
  violet: BRAND_TONE,
  slate: BRAND_TONE,
  zinc: BRAND_TONE,
  yellow: BRAND_TONE,
};

export function toneVars(tone: string): React.CSSProperties {
  const t = tones[tone] ?? tones.indigo;
  return {
    ["--tile-a" as string]: t.a,
    ["--tile-b" as string]: t.b,
    ["--tile-c" as string]: t.c,
  };
}
