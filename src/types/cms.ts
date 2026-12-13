export type SectionKey = "hero" | "about" | "services" | "portfolio" | "contact";

export type DiagramType =
  | "canopy"
  | "railing"
  | "gate"
  | "stair"
  | "facade"
  | "furniture";

export type PortfolioCategory =
  | "Struktural & Kanopi"
  | "Interior & Railing"
  | "Custom Metal";

export interface SiteBackground {
  id: string;
  section_key: SectionKey;
  image_url: string;
  overlay_opacity: number;
  updated_at?: string;
}

export interface PortfolioItem {
  id: string;
  code: string;
  category: PortfolioCategory;
  title: string;
  location: string;
  material_spec: string;
  finish_spec: string;
  outcome: string;
  image_url: string | null;
  diagram_type: DiagramType;
  sort_order: number;
  created_at?: string;
}

export interface ProductSample {
  id: string;
  code: string;
  name: string;
  category: string;
  material_spec: string;
  finish_spec: string;
  description: string;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
  created_at?: string;
}

export const PORTFOLIO_CATEGORY_OPTIONS: PortfolioCategory[] = [
  "Struktural & Kanopi",
  "Interior & Railing",
  "Custom Metal",
];

export const DIAGRAM_TYPE_OPTIONS: { value: DiagramType; label: string }[] = [
  { value: "canopy", label: "Kanopi Bentang" },
  { value: "railing", label: "Railing Tangga / Void" },
  { value: "gate", label: "Pagar Geser / Lipat" },
  { value: "stair", label: "Mezzanine & Tangga" },
  { value: "facade", label: "Fasad Kisi Baja" },
  { value: "furniture", label: "Meja / Rak Custom" },
];

export const SECTION_BACKGROUND_META: Record<
  SectionKey,
  { label: string; defaultImage: string; defaultOpacity: number }
> = {
  hero: {
    label: "Hero / Beranda",
    defaultImage: "/images/workshop/workshop-1.jpg",
    defaultOpacity: 0.45,
  },
  about: {
    label: "Tentang Kami",
    defaultImage: "/images/workshop/workshop-2.jpg",
    defaultOpacity: 0.45,
  },
  services: {
    label: "Layanan",
    defaultImage: "/images/workshop/workshop-4.jpg",
    defaultOpacity: 0.4,
  },
  portfolio: {
    label: "Portofolio",
    defaultImage: "/images/workshop/workshop-3.jpg",
    defaultOpacity: 0.45,
  },
  contact: {
    label: "Kontak & Lokasi",
    defaultImage: "/images/workshop/workshop-1.jpg",
    defaultOpacity: 0.45,
  },
};
