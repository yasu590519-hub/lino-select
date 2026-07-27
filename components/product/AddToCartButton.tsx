"use client";

import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";

type Props = {
  product: Product;
};

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();

  return (
    <button
  type="button"
  onClick={() => addToCart(product)}
  className="w-full rounded-full bg-[#243556] px-8 py-5 text-base font-semibold tracking-wide text-white transition hover:bg-[#1B2944] md:w-auto md:min-w-[280px]"
>
  カートに追加
</button>
  );
}