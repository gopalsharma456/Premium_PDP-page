import type { Product, ProductVariant, SizeId } from '../types/product';

export const SIZE_OPTIONS: SizeId[] = ['s', 'm', 'l', 'xl'];

export function getVariant(
  product: Product,
  colorId: string,
  sizeId: SizeId
): ProductVariant | undefined {
  return product.variants.find(
    (variant) => variant.colorId === colorId && variant.sizeId === sizeId
  );
}

export function getStockLabel(stock: number): string {
  if (stock <= 0) return 'Sold out';
  if (stock <= 2) return `Only ${stock} left`;
  return 'In stock';
}

export function isSoldOut(stock: number): boolean {
  return stock <= 0;
}

export function isLowStock(stock: number): boolean {
  return stock > 0 && stock <= 2;
}

export function getMaxQuantity(stock: number): number {
  return Math.max(1, stock);
}

export function clampQuantity(nextQuantity: number, stock: number): number {
  return Math.min(Math.max(1, nextQuantity), getMaxQuantity(stock));
}