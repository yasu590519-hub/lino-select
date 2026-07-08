"use client";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { cartItems, openCart } = useCart();

  return (
    <header className="sticky top-0 z-50 bg-[#F8F6F2]/90 backdrop-blur-md border-b border-[#ece8df]">
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row md:items-center gap-5 md:gap-8">

        <div className="w-full md:min-w-[280px] md:w-auto">
          <h1 className="text-4xl font-light tracking-wide text-[#243556]">
            Lino-select
          </h1>

          <p className="text-sm mt-1 text-[#7c7c7c]">
            毎日に、少しだけ特別な美容時間を。
          </p>
        </div>

        <div className="flex-1">
          <input
            type="text"
            placeholder="気になる商品を探す"
            className="
              w-full
              rounded-full
              border
              border-[#ddd]
              bg-white
              px-6
              py-3
              outline-none
              text-[#243556]
              placeholder:text-[#8a8a8a]
              focus:border-[#243556]
              transition
            "
          />
        </div>

        <nav className="w-full md:w-auto flex items-center justify-between md:justify-start md:gap-8 text-[#243556] font-medium">
          <a href="/" className="hover:text-[#B89B5E] transition">
            Beauty
          </a>

          <a href="/topics" className="hover:text-[#B89B5E] transition">
            Topics
          </a>

          <a href="/about" className="hover:text-[#B89B5E] transition">
            About
          </a>

          <a href="/contact" className="hover:text-[#B89B5E] transition">
            Contact
          </a>

          <button
            onClick={openCart}
            className="relative text-2xl hover:scale-110 transition"
          >
            🛒

            {cartItems.length > 0 && (
              <span
                className="
                  absolute
                  -top-2
                  -right-3
                  bg-[#243556]
                  text-white
                  rounded-full
                  w-6
                  h-6
                  text-xs
                  flex
                  items-center
                  justify-center
                "
              >
                {cartItems.length}
              </span>
            )}
          </button>
        </nav>

      </div>
    </header>
  );
}