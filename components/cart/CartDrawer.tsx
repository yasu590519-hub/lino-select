"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    cartItems,
    totalPrice,
    isCartOpen,
    closeCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-[#172238]/40 backdrop-blur-[2px]"
      onClick={closeCart}
      role="presentation"
    >
      <aside
        className="ml-auto flex h-full w-full max-w-[440px] flex-col bg-[#FBF9F5] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="ショッピングカート"
      >
        <header className="flex items-center justify-between border-b border-[#E5DED1] px-6 py-6 md:px-8">
          <div>
            <p className="text-xs font-bold tracking-[0.28em] text-[#B58A3B]">
              SHOPPING CART
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-[#243556]">
              カート
            </h2>
          </div>

          <button
            type="button"
            onClick={closeCart}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DED7CB] text-2xl text-[#243556] transition hover:bg-white"
            aria-label="カートを閉じる"
          >
            ×
          </button>
        </header>

        {cartItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F0EBE2] text-2xl">
              🛒
            </div>

            <h3 className="mt-6 text-xl font-semibold text-[#243556]">
              カートは空です
            </h3>

            <p className="mt-3 leading-7 text-[#3F4654]">
              暮らしを心地よくするアイテムを
              <br />
              ゆっくりお選びください。
            </p>

            <button
              type="button"
              onClick={closeCart}
              className="mt-8 rounded-full bg-[#243556] px-8 py-4 font-semibold text-white transition hover:bg-[#1B2944]"
            >
              商品を見る
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 md:px-8">
              <div className="divide-y divide-[#E5DED1]">
                {cartItems.map((item) => (
                  <article
                   key={item.id}
                    className="flex gap-4 py-6"
                  >
                  
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="block h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-24 object-cover"
                      />
                    </Link>
                    
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-bold tracking-[0.18em] text-[#B58A3B]">
                            {item.category}
                          </p>

                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeCart}
                            className="mt-1 block font-semibold leading-6 text-[#243556] transition hover:opacity-70"
                          >
                            {item.name}
                          </Link>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="shrink-0 text-sm text-[#3F4654] underline-offset-4 transition hover:text-[#243556] hover:underline"
                        >
                          削除
                        </button>
                      </div>

                      <p className="mt-3 font-semibold text-[#243556]">
                        ¥{item.price.toLocaleString()}
                      </p>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center overflow-hidden rounded-full border border-[#DCD4C7] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                            className="flex h-9 w-10 items-center justify-center text-lg text-[#243556] transition hover:bg-[#F3EFE8]"
                            aria-label={`${item.name}の数量を減らす`}
                          >
                            −
                          </button>

                          <span className="flex h-9 min-w-10 items-center justify-center border-x border-[#E5DED1] px-2 text-sm font-semibold text-[#243556]">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(item.id)
                            }
                            className="flex h-9 w-10 items-center justify-center text-lg text-[#243556] transition hover:bg-[#F3EFE8]"
                            aria-label={`${item.name}の数量を増やす`}
                          >
                            ＋
                          </button>
                        </div>

                        <p className="font-semibold text-[#243556]">
                          ¥
                          {(
                            item.price * item.quantity
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <button
                type="button"
                onClick={clearCart}
                className="mb-6 text-sm text-[#3F4654] underline-offset-4 transition hover:text-[#243556] hover:underline"
              >
                カートを空にする
              </button>
            </div>

            <footer className="border-t border-[#E5DED1] bg-white px-6 py-6 md:px-8">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-medium text-[#3F4654]">
                    合計
                  </p>

                  <p className="mt-1 text-xs text-[#3F4654]">
                    税込・送料は購入画面で計算
                  </p>
                </div>

                <p className="text-3xl font-semibold tracking-[-0.02em] text-[#243556]">
                  ¥{totalPrice.toLocaleString()}
                </p>
              </div>

              <Link
                href="/cart"
                onClick={closeCart}
                className="mt-6 flex w-full items-center justify-center rounded-full bg-[#243556] px-6 py-4 font-semibold text-white transition hover:bg-[#1B2944]"
              >
                ショッピングバッグを見る
              </Link>
              

              <button
                type="button"
                onClick={closeCart}
                className="mt-3 w-full py-2 text-sm font-medium text-[#3F4654] transition hover:text-[#243556]"
              >
                買い物を続ける
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}