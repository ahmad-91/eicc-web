import React from "react";
import {
  Building2, Factory, Fuel, Cog, Settings, LayoutPanelLeft, DoorOpen, Pipette,
  Wind, Boxes, Umbrella, Droplets, Snowflake, MonitorSpeaker, Monitor, Radio, Zap,
  ThermometerSun, ArrowUpSquare, Sun, TreePine, Target, Handshake, Lightbulb,
  ShieldCheck, Leaf, Phone, Mail, Globe, MapPin, Users, CheckCircle2, Award,
  FileSignature, ArrowLeft, Send, Ruler, Menu, X, MessageSquare, Briefcase,
  Diamond, ClipboardList, Contact, CalendarDays, Hash, Building,
  BookOpen, Building2 as HospitalIcon, Store, Home, Landmark, BedDouble, Plane,
  GraduationCap, Trophy, MoonStar, Warehouse, Shield, Banknote, Package,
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
  trophy: Trophy, mosque: MoonStar, warehouse: Package, guard: Shield,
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
export const tones: Record<string, { a: string; b: string; c: string }> = {
  indigo: { a: "#e0e7ff", b: "#eef2ff", c: "#4f46e5" },
  blue:   { a: "#dbeafe", b: "#eff6ff", c: "#2563eb" },
  sky:    { a: "#e0f2fe", b: "#f0f9ff", c: "#0284c7" },
  cyan:   { a: "#cffafe", b: "#ecfeff", c: "#0891b2" },
  teal:   { a: "#ccfbf1", b: "#f0fdfa", c: "#0d9488" },
  emerald:{ a: "#d1fae5", b: "#ecfdf5", c: "#059669" },
  green:  { a: "#dcfce7", b: "#f0fdf4", c: "#16a34a" },
  lime:   { a: "#ecfccb", b: "#f7fee7", c: "#65a30d" },
  amber:  { a: "#fef3c7", b: "#fffbeb", c: "#d97706" },
  orange: { a: "#ffedd5", b: "#fff7ed", c: "#ea580c" },
  red:    { a: "#fee2e2", b: "#fef2f2", c: "#dc2626" },
  rose:   { a: "#ffe4e6", b: "#fff1f2", c: "#e11d48" },
  pink:   { a: "#fce7f3", b: "#fdf2f8", c: "#db2777" },
  fuchsia:{ a: "#fae8ff", b: "#fdf4ff", c: "#c026d3" },
  purple: { a: "#f3e8ff", b: "#faf5ff", c: "#9333ea" },
  violet: { a: "#ede9fe", b: "#f5f3ff", c: "#7c3aed" },
  slate:  { a: "#e2e8f0", b: "#f1f5f9", c: "#475569" },
  zinc:   { a: "#e4e4e7", b: "#f4f4f5", c: "#52525b" },
  yellow: { a: "#fef9c3", b: "#fefce8", c: "#ca8a04" },
};

export function toneVars(tone: string): React.CSSProperties {
  const t = tones[tone] ?? tones.indigo;
  return {
    ["--tile-a" as string]: t.a,
    ["--tile-b" as string]: t.b,
    ["--tile-c" as string]: t.c,
  };
}
