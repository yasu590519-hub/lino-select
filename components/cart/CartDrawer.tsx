"use client";

import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cartItems,
    totalPrice,
    isCartOpen,
    closeCart,
  } = useCart();

  if (!isCartOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/30 z-50">
      <div className="fixed right-0 top-0 h-full w-[400px] bg-white shadow-2xl p-6 overflow-y-auto">

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-[#243556]">
            🛒 カート
          </h2>

          <button
            onClick={closeCart}
            className="text-2xl"
          >
            ×
          </button>
        </div>

        {cartItems.length === 0 ? (
          <p className="text-gray-500">商品がありません</p>
        ) : (
          <>
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="border-b border-[#e6e1d7] py-4"
              >
                <h3 className="font-bold text-[#243556]">
                  {item.name}
                </h3>

                <p className="text-[#243556]">
                  ¥{item.price.toLocaleString()}
                </p>
              </div>
            ))}

            <div className="mt-6 text-2xl font-bold text-[#243556]">
              合計 ¥{totalPrice.toLocaleString()}
            </div>

            <a
              href="/checkout"
              className="block text-center w-full mt-6 bg-[#243556] text-white py-4 rounded-full hover:bg-[#1b2944] transition"
            >
              購入手続きへ
            </a>
          </>
        )}

      </div>
    </div>
  );
}