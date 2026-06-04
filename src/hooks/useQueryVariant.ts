import { useEffect, useMemo, useState } from "react";
import type { Product, SizeId } from "../types/product";
import { SIZE_OPTIONS } from "../utils/stock";

interface UseQueryVariantResult {
  colorId: string;
  sizeId: SizeId;
  setColorId: (colorId: string) => void;
  setSizeId: (sizeId: SizeId) => void;
}

function isValidSize(value: string | null): value is SizeId {
  return value !== null && SIZE_OPTIONS.includes(value as SizeId);
}

export function useQueryVariant(
  product: Product | null,
): UseQueryVariantResult {
  const [colorId, setColorId] = useState<string>("");
  const [sizeId, setSizeId] = useState<SizeId>("m");

  const validColorIds = useMemo(
    () => product?.colors.map((color) => color.id) ?? [],
    [product],
  );

  useEffect(() => {
    if (!product) return;

    const params = new URLSearchParams(window.location.search);
    const queryColor = params.get("color");
    const querySize = params.get("size");

    const nextColor =
      queryColor && validColorIds.includes(queryColor)
        ? queryColor
        : product.defaultColorId;

    const nextSize =
      isValidSize(querySize) &&
      product.variants.some(
        (variant) =>
          variant.colorId === nextColor && variant.sizeId === querySize,
      )
        ? querySize
        : product.defaultSizeId;

    setColorId(nextColor);
    setSizeId(nextSize);
  }, [product, validColorIds]);

  useEffect(() => {
    if (!product || !colorId || !sizeId) return;

    const params = new URLSearchParams(window.location.search);
    params.set("color", colorId);
    params.set("size", sizeId);

    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, "", nextUrl);
  }, [product, colorId, sizeId]);

  useEffect(() => {
    if (!product || !colorId) return;

    const isCurrentSizeAvailableForColor = product.variants.some(
      (variant) => variant.colorId === colorId && variant.sizeId === sizeId,
    );

    if (!isCurrentSizeAvailableForColor) {
      setSizeId(product.defaultSizeId);
    }
  }, [product, colorId, sizeId]);

  return {
    colorId: colorId || product?.defaultColorId || "",
    sizeId,
    setColorId,
    setSizeId,
  };
}
