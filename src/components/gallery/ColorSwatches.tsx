import styles from "../product/ProductInfo.module.scss";
import type { ColorOption } from "../../types/product";

type Props = {
  colors: ColorOption[];
  selectedColorId: string;
  onSelect: (colorId: string) => void;
};

export function ColorSwatches({ colors, selectedColorId, onSelect }: Props) {
  return (
    <div className={styles.wrapper}>
      <p className={styles.label}>Color</p>
      <div className={styles.list}>
        {colors.map((color) => {
          const active = color.id === selectedColorId;

          return (
            <button
              key={color.id}
              type="button"
              className={`${styles.swatch} ${
                color.id === selectedColorId ? styles.swatchActive : ""
              }`}
              style={{ backgroundColor: color.hex }}
              onClick={() => onSelect(color.id)}
              aria-label={`Select ${color.label}`}
              aria-pressed={color.id === selectedColorId}
            />
          );
        })}
      </div>
    </div>
  );
}
