import type { Product, SizeId } from '../../types/product';
import { getStockLabel, getVariant, SIZE_OPTIONS } from '../../utils/stock';
import styles from './ProductInfo.module.scss';

interface SizeSelectorProps {
    product: Product;
    colorId: string;
    selectedSizeId: SizeId;
    onChange: (sizeId: SizeId) => void;
}

export function SizeSelector({
    product,
    colorId,
    selectedSizeId,
    onChange
}: SizeSelectorProps) {
    return (
        <div>
            <p className={styles.label}>Size</p>

            <div className={styles.sizeGrid}>
                {SIZE_OPTIONS.map((sizeId) => {
                    const variant = getVariant(product, colorId, sizeId);
                    const stock = variant?.stock ?? 0;
                    const isDisabled = stock <= 0;
                    const isActive = sizeId === selectedSizeId;

                    return (
                        <button
                            key={sizeId}
                            type="button"
                            disabled={isDisabled}
                            className={[
                                styles.sizeButton,
                                isActive ? styles.activeSize : '',
                                isDisabled ? styles.disabledSize : ''
                            ].join(' ')}
                            onClick={() => onChange(sizeId)}
                        >
                            <span>{sizeId.toUpperCase()}</span>
                            <small>{getStockLabel(stock)}</small>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}