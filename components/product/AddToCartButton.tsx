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
      onClick={() => addToCart(product)}
      className="bg-[#243556] text-white px-12 py-5 rounded-full hover:bg-[#1b2944] transition"
    >
      カートに追加
    </button>
  );
}