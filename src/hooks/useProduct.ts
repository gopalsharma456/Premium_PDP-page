import { useEffect, useState } from 'react';
import { getProduct } from '../api/productApi';
import type { Product } from '../types/product';

interface UseProductResult {
  product: Product | null;
  loading: boolean;
  error: string;
}

export function useProduct(productId: number): UseProductResult {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      try {
        setLoading(true);
        setError('');

        const nextProduct = await getProduct(productId);

        if (!cancelled) {
          setProduct(nextProduct);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load product.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  return { product, loading, error };
}