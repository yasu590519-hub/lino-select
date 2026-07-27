"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CheckoutButton() {
  const { cartItems } = useCart();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCheckout = async () => {
    if (cartItems.length === 0 || isLoading) {
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: cartItems.map((item) => ({
            slug: item.slug,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(
          data.error ?? "購入手続きを開始できませんでした。"
        );
      }

      window.location.href = data.url;
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "エラーが発生しました。"
      );

      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={cartItems.length === 0 || isLoading}
        className="flex w-full items-center justify-center rounded-full bg-[#243556] px-6 py-5 font-semibold text-white transition hover:bg-[#1B2944] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading
          ? "決済ページを準備しています..."
          : "注文へ進む"}
      </button>

      {errorMessage && (
        <p
          role="alert"
          className="mt-4 text-sm font-medium leading-6 text-red-700"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}