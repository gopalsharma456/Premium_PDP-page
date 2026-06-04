import { enhancer as productEnhancer } from '../data/productEnhancers';
import type { ApiProduct, Product } from '../types/product';

export async function getProduct(productId: number): Promise<Product> {
  const response = await fetch(`https://fakestoreapi.com/products/${productId}`);

  if (!response.ok) {
    throw new Error('Failed to load product.');
  }

  const apiProduct: ApiProduct = await response.json();

  return {
    id: apiProduct.id,
    brand: productEnhancer.brand,
    name: productEnhancer.name,
    category: apiProduct.category,
    price: apiProduct.price,
    salePrice: productEnhancer.salePrice,
    description: apiProduct.description,
    colors: productEnhancer.colors,
    variants: productEnhancer.variants,
    specs: productEnhancer.specs,
    reviews: productEnhancer.reviews,
    defaultColorId: productEnhancer.defaultColorId,
    defaultSizeId: productEnhancer.defaultSizeId
  };
}

function mapApiProductToProduct(apiProduct: ApiProduct): Product {
  return {
    id: apiProduct.id,
    brand: productEnhancer.brand,
    name: productEnhancer.name,
    category: apiProduct.category,
    price: apiProduct.price,
    salePrice: productEnhancer.salePrice,
    description: apiProduct.description,
    colors: productEnhancer.colors,
    variants: productEnhancer.variants,
    specs: productEnhancer.specs,
    reviews: productEnhancer.reviews,
    defaultColorId: productEnhancer.defaultColorId,
    defaultSizeId: productEnhancer.defaultSizeId
  };
}