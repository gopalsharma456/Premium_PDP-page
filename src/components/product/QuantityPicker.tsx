import { clampQuantity } from '../../utils/stock';
import styles from './ProductInfo.module.scss';

interface QuantityPickerProps {
    quantity: number;
    stock: number;
    onChange: (nextQuantity: number) => void;
}

export function QuantityPicker({
    quantity,
    stock,
    onChange
}: QuantityPickerProps) {
    return (
        <div className={styles.qtyRow}>
            <div className={styles.qtyPicker}>
                <button
                    type="button"
                    onClick={() => onChange(clampQuantity(quantity - 1, stock))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                >
                    -
                </button>

                <span>{quantity}</span>

                <button
                    type="button"
                    onClick={() => onChange(clampQuantity(quantity + 1, stock))}
                    disabled={quantity >= Math.max(1, stock)}
                    aria-label="Increase quantity"
                >
                    +
                </button>
            </div>
        </div>
    );
}