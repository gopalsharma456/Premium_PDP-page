import { useEffect, useMemo, useState } from "react";
import { useCart } from "../../context/CartContext";
import type { CartItem } from "../../types/cart";
import type { Product, SizeId } from "../../types/product";
import { formatCurrency } from "../../utils/currency";
import {
  clampQuantity,
  getMaxQuantity,
  getStockLabel,
  getVariant,
} from "../../utils/stock";
import { ColorSwatches } from "../gallery/ColorSwatches";
import { QuantityPicker } from "./QuantityPicker";
import { SizeSelector } from "./SizeSelector";
import styles from "./ProductInfo.module.scss";

interface ProductInfoProps {
  product: Product;
  colorId: string;
  sizeId: SizeId;
  onColorChange: (colorId: string) => void;
  onSizeChange: (sizeId: SizeId) => void;
}

export function ProductInfo({
  product,
  colorId,
  sizeId,
  onColorChange,
  onSizeChange,
}: ProductInfoProps) {
  const { addItem, items } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const selectedColor = useMemo(
    () =>
      product.colors.find((color) => color.id === colorId) ?? product.colors[0],
    [product, colorId],
  );

  const selectedVariant = useMemo(
    () => getVariant(product, colorId, sizeId),
    [product, colorId, sizeId],
  );

  const stock = selectedVariant?.stock ?? 0;
  const existingCartQuantity = useMemo(() => {
    if (!selectedVariant) return 0;

    return (
      items.find((item) => item.sku === selectedVariant.sku)?.quantity ?? 0
    );
  }, [items, selectedVariant]);

  const remainingStock = Math.max(0, stock - existingCartQuantity);
  const soldOut = remainingStock <= 0;
  const finalPrice = product.salePrice ?? product.price;

  useEffect(() => {
    setQuantity((current) => clampQuantity(current, remainingStock));
  }, [remainingStock]);

  async function handleAddToCart() {
    if (!selectedVariant || soldOut) return;

    try {
      setSubmitting(true);
      setSubmitError("");

      await new Promise((resolve, reject) =>
        setTimeout(() => {
          if (Math.random() < 0.2) {
            reject(new Error("Unable to add item right now."));
          } else {
            resolve(true);
          }
        }, 800),
      );

      const cartItem: CartItem = {
        sku: selectedVariant.sku,
        productId: product.id,
        name: product.name,
        color: selectedColor.label,
        colorId: selectedColor.id,
        size: sizeId.toUpperCase(),
        sizeId,
        quantity,
        unitPrice: finalPrice,
        image: selectedColor.gallery[0],
        maxStock: stock,
      };

      addItem(cartItem);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to add item.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className={styles.card}>
      <p className={styles.eyebrow}>{product.brand}</p>
      <h1 className={styles.title}>{product.name}</h1>
      <p className={styles.eyebrow}>{product.category}</p>

      <div className={styles.priceRow}>
        <span className={styles.salePrice}>{formatCurrency(finalPrice)}</span>
        {product.salePrice ? (
          <span className={styles.originalPrice}>
            {formatCurrency(product.price)}
          </span>
        ) : null}
      </div>

      <ColorSwatches
        colors={product.colors}
        selectedColorId={colorId}
        onSelect={onColorChange}
      />

      <SizeSelector
        product={product}
        colorId={colorId}
        selectedSizeId={sizeId}
        onChange={onSizeChange}
      />

      <div className={styles.metaRow}>
        <span className={`${styles.badge} ${soldOut ? styles.soldOut : ""}`}>
          {getStockLabel(remainingStock)}
        </span>
        <span className={styles.muted}>
          {existingCartQuantity > 0
            ? `${existingCartQuantity} already in cart · ${remainingStock} left`
            : `Max quantity: ${getMaxQuantity(remainingStock)}`}
        </span>
      </div>

      <QuantityPicker
        quantity={quantity}
        stock={remainingStock}
        onChange={setQuantity}
      />

      <button
        type="button"
        className={styles.cta}
        disabled={soldOut || submitting}
        onClick={handleAddToCart}
      >
        {submitting ? "Adding…" : "Add to Cart"}
      </button>

      {!soldOut ? (
        <p className={styles.muted}>Estimated delivery: 3–5 business days</p>
      ) : (
        <p className={styles.muted}>
          All available units are already in your cart.
        </p>
      )}

      {submitError ? <p className={styles.errorText}>{submitError}</p> : null}
    </section>
  );
}
