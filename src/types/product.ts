export type SizeId = "s" | "m" | "l" | "xl";

export type ProductTabId = "description" | "specs" | "reviews";

export const sizes: SizeId[] = ['s', 'm', 'l', 'xl'];

export interface ApiProductRating {
  rate: number;
  count: number;
}

export interface ApiProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: ApiProductRating;
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
  gallery: string[];
}

export interface ProductVariant {
  sku: string;
  colorId: string;
  sizeId: SizeId;
  stock: number;
}

export interface ProductSpec {
  key: string;
  value: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface Product {
  id: number;
  brand: string;
  name: string;
  category: string;
  price: number;
  salePrice?: number;
  description: string;
  colors: ProductColor[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  reviews: ProductReview[];
  defaultColorId: string;
  defaultSizeId: SizeId;
}
