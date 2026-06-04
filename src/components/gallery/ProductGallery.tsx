import { useEffect, useMemo, useState } from 'react';
import type { Product } from '../../types/product';
import styles from './ProductGallery.module.scss';

interface ProductGalleryProps {
    product: Product;
    colorId: string;
}

export function ProductGallery({ product, colorId }: ProductGalleryProps) {
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    const selectedColor = useMemo(
        () => product.colors.find((color) => color.id === colorId) ?? product.colors[0],
        [product, colorId]
    );

    useEffect(() => {
        setActiveImageIndex(0);
    }, [colorId]);

    return (
        <section className={styles.card}>
            <div className={styles.mainWrap}>
                <img
                    className={styles.mainImage}
                    src={selectedColor.gallery[activeImageIndex]}
                    alt={product.name}
                />
            </div>

            <div className={styles.thumbs}>
                {selectedColor.gallery.map((image, index) => (
                    <button
                        key={image}
                        type="button"
                        className={`${styles.thumb} ${index === activeImageIndex ? styles.activeThumb : ''
                            }`}
                        onClick={() => setActiveImageIndex(index)}
                        aria-label={`View image ${index + 1}`}
                    >
                        <img src={image} alt={`${product.name} view ${index + 1}`} />
                    </button>
                ))}
            </div>

            <div className={styles.dots} aria-hidden="true">
                {selectedColor.gallery.map((_, index) => (
                    <span
                        key={index}
                        className={`${styles.dot} ${index === activeImageIndex ? styles.dotActive : ''
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}