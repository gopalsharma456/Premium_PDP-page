// src/App.tsx

import { useMemo } from 'react';
import { ProductDetails } from './components/details/ProductDetails';
import { ProductGallery } from './components/gallery/ProductGallery';
import { ProductInfo } from './components/product/ProductInfo';
import { useProduct } from './hooks/useProduct';
import { useQueryVariant } from './hooks/useQueryVariant';
import styles from './App.module.scss';

export default function App() {
  const { product, loading, error } = useProduct(1);
  const { colorId, sizeId, setColorId, setSizeId } = useQueryVariant(product);

  const content = useMemo(() => {
    if (loading) {
      return <div className={styles.card}>Loading product…</div>;
    }

    if (error || !product) {
      return <div className={`${styles.card} ${styles.error}`}>{error || 'Product not found.'}</div>;
    }

    return (
      <>
        <section className={styles.grid}>
          <ProductGallery product={product} colorId={colorId} />

          <ProductInfo
            product={product}
            colorId={colorId}
            sizeId={sizeId}
            onColorChange={setColorId}
            onSizeChange={setSizeId}
          />
        </section>

        <ProductDetails
          description={product.description}
          specs={product.specs}
          reviews={product.reviews}
        />
      </>
    );
  }, [loading, error, product, colorId, sizeId, setColorId, setSizeId]);

  return <main className={styles.page}>{content}</main>;
}