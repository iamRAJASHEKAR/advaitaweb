import type { AssetName } from "../assets/assets";

export type ProductCategory = {
  id: string;
  name: string;
  tagline: string;
  items: string[];
  lead: string;
  availability: string;
  /** Search result title; falls back to "name | legal name". */
  seoTitle?: string;
  /** Meta description (≤160 chars); falls back to tagline + lead. */
  seoDescription?: string;
  keywords?: string;
};

export type Product = {
  id: string;
  name: string;
  categoryId: string;
  price?: number;
  approximatePrice?: boolean;
  /** Overrides default "/ piece" (e.g. "/ SFT"). */
  priceUnit?: string;
  images: string[];
  capacity: string;
  sizes?: string[];
  material: string;
  color: string;
  structure: string;
  usage: string;
  size: string;
  grade?: string;
  finish?: string;
  description: string;
  features: string[];
  minimumOrder?: number;
  imagename?: AssetName;
  /** Optional compact image for category left-menu list. */
  thumbname?: AssetName;
  thumb?: string;
};

export type TrustMetric = {
  value: string;
  label: string;
};

export type Differentiator = {
  title: string;
  description: string;
  icon: string;
};

export type Industry = {
  name: string;
  icon: string;
};

export type ProcessStep = {
  step: number;
  title: string;
  description: string;
};

export type HeroSlide = {
  id: string;
  image: string;
  title: string;
  subtitle: string;
};
