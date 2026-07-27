"use client";

import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cartItems, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity ?? 1),
    0
  );

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E5DED1] bg-[#FBF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:h-[82px] md:px-8">
          <Link
            href="/"
            onClick={closeMenu}
            className="group min-w-0"
            aria-label="Lino-select トップページへ戻る"
          >
            <span className="block text-[22px] font-medium tracking-[0.035em] text-[#243556] transition-opacity group-hover:opacity-70 md:text-[28px]">
              Lino-select
            </span>

            <span className="mt-0.5 hidden text-[11px] tracking-[0.07em] text-[#4B5563] sm:block">
              毎日に、少しだけ特別な美容時間を。
            </span>
          </Link>

          <div className="flex items-center gap-5">
            <nav
              className="hidden items-center gap-8 lg:flex"
              aria-label="メインナビゲーション"
            >
              <Link
                href="/products"
                className="text-sm font-medium tracking-[0.06em] text-[#243556] transition-colors hover:text-[#B58A3B]"
              >
                商品一覧
              </Link>

              <Link
                href="/topics"
                className="text-sm font-medium tracking-[0.06em] text-[#243556] transition-colors hover:text-[#B58A3B]"
              >
                トピックス
              </Link>

              <Link
                href="/about"
                className="text-sm font-medium tracking-[0.06em] text-[#243556] transition-colors hover:text-[#B58A3B]"
              >
                ブランドについて
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DED7CB] bg-white text-[#243556] transition hover:border-[#CFC5B5] hover:bg-[#F3EFE8]"
              aria-label="メニューを開く"
              aria-expanded={isMenuOpen}
            >
              <Menu size={20} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* メニュー背景 */}
      <div
        className={`fixed inset-0 z-[70] bg-[#172238]/35 backdrop-blur-[2px] transition-opacity duration-300 ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* スライドメニュー */}
      <aside
        className={`fixed right-0 top-0 z-[80] flex h-dvh w-[88%] max-w-[390px] flex-col bg-[#FBF9F5] shadow-2xl transition-transform duration-300 ease-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isMenuOpen}
        aria-label="ナビゲーションメニュー"
      >
        <div className="flex h-[72px] items-center justify-between border-b border-[#E5DED1] px-6">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#B58A3B]">
            MENU
          </p>

          <button
            type="button"
            onClick={closeMenu}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DED7CB] bg-white text-[#243556] transition hover:bg-[#F3EFE8]"
            aria-label="メニューを閉じる"
          >
            <X size={20} strokeWidth={1.6} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-5">
          <Link
            href="/products"
            onClick={closeMenu}
            className="flex min-h-16 items-center border-b border-[#E5DED1] text-base font-medium text-[#243556] transition-colors hover:text-[#B58A3B]"
          >
            商品一覧
          </Link>

          <Link
            href="/topics"
            onClick={closeMenu}
            className="flex min-h-16 items-center border-b border-[#E5DED1] text-base font-medium text-[#243556] transition-colors hover:text-[#B58A3B]"
          >
            トピックス
          </Link>

          <Link
            href="/about"
            onClick={closeMenu}
            className="flex min-h-16 items-center border-b border-[#E5DED1] text-base font-medium text-[#243556] transition-colors hover:text-[#B58A3B]"
          >
            ブランドについて
          </Link>

          <Link
            href="/contact"
            onClick={closeMenu}
            className="flex min-h-16 items-center border-b border-[#E5DED1] text-base font-medium text-[#243556] transition-colors hover:text-[#B58A3B]"
          >
            お問い合わせ
          </Link>
        </nav>

        <div className="border-t border-[#E5DED1] px-6 py-6">
          <p className="text-xs leading-6 text-[#4B5563]">
            毎日に、
            <br />
            少しだけ特別な美容時間を。
          </p>
        </div>
      </aside>

      {/* 追従カート */}
      <button
        type="button"
        onClick={openCart}
        className="
          fixed bottom-[88px] right-4 z-[60]
          flex h-14 w-14 items-center justify-center
          rounded-full
          bg-[#243556]
          text-white
          shadow-[0_12px_30px_rgba(36,53,86,0.24)]
          transition duration-300
          hover:-translate-y-1 hover:bg-[#1B2944]
          md:bottom-[104px] md:right-7 md:h-16 md:w-16
        "
        aria-label={`カートを開く。現在${cartCount}点の商品があります`}
      >
        <ShoppingBag size={21} strokeWidth={1.6} aria-hidden="true" />

        {cartCount > 0 && (
          <span
            className="
              absolute -right-1 -top-1
              flex h-6 min-w-6 items-center justify-center
              rounded-full
              border-2 border-[#FBF9F5]
              bg-[#B58A3B]
              px-1
              text-[10px] font-bold text-white
            "
          >
            {cartCount > 99 ? "99+" : cartCount}
          </span>
        )}
      </button>
    </>
  );
}