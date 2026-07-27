"use client";

import Link from "next/link";
import PageLayout from "@/components/layout/PageLayout";
import { useCart } from "@/context/CartContext";
import CheckoutButton from "@/components/checkout/CheckoutButton";

const FREE_SHIPPING_THRESHOLD = 11000;

export default function CartPage() {
  const {
    cartItems,
    totalPrice,
    cartCount,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const remainingForFreeShipping = Math.max(
    FREE_SHIPPING_THRESHOLD - totalPrice,
    0
  );

  return (
    <PageLayout>
      <main className="bg-[#FBF9F5] px-6 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-6xl">
          <nav className="text-sm font-medium text-[#3F4654]">
            <Link href="/" className="transition hover:text-[#243556]">
              TOP
            </Link>

            <span className="mx-3">/</span>

            <span className="text-[#243556]">ショッピングバッグ</span>
          </nav>

          <header className="mt-12 border-b border-[#DDD6CA] pb-10">
            <p className="text-sm font-bold tracking-[0.28em] text-[#B58A3B]">
              SHOPPING BAG
            </p>

            <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#243556] md:text-5xl">
                ショッピングバッグ
              </h1>

              <p className="font-medium text-[#3F4654]">
                {cartCount}点の商品
              </p>
            </div>
          </header>

          {cartItems.length === 0 ? (
            <section className="py-24 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F0EBE2] text-3xl">
                🛒
              </div>

              <h2 className="mt-7 text-2xl font-semibold text-[#243556]">
                ショッピングバッグは空です
              </h2>

              <p className="mt-4 leading-8 text-[#3F4654]">
                毎日の暮らしを少し心地よくするアイテムを
                <br />
                ゆっくりお選びください。
              </p>

              <Link
                href="/products"
                className="mt-8 inline-flex rounded-full bg-[#243556] px-10 py-4 font-semibold text-white transition hover:bg-[#1B2944]"
              >
                商品を見る
              </Link>
            </section>
          ) : (
            <>
              <section className="mt-10">
                <p className="mb-8 leading-8 text-[#3F4654]">
                  現時点では商品は確保されていません。
                  ご注文完了までお手続きを進めてください。
                </p>

                <div className="divide-y divide-[#DDD6CA] border-y border-[#DDD6CA]">
                  {cartItems.map((item) => (
                    <article
                      key={item.id}
                      className="grid gap-6 py-8 md:grid-cols-[140px_1fr_auto]"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        className="overflow-hidden rounded-[24px] bg-white"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="aspect-square h-full w-full object-cover"
                        />
                      </Link>

                      <div>
                        <p className="text-xs font-bold tracking-[0.2em] text-[#B58A3B]">
                          {item.category}
                        </p>

                        <Link
                          href={`/products/${item.slug}`}
                          className="mt-2 block text-xl font-semibold text-[#243556] transition hover:opacity-70"
                        >
                          {item.name}
                        </Link>

                        <p className="mt-4 text-sm font-medium text-[#3F4654]">
                          単価（税込）
                        </p>

                        <p className="mt-1 font-semibold text-[#243556]">
                          ¥{item.price.toLocaleString()}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="mt-5 text-sm font-medium text-[#3F4654] underline-offset-4 transition hover:text-[#243556] hover:underline"
                        >
                          削除
                        </button>
                      </div>

                      <div className="flex flex-row items-end justify-between gap-8 md:flex-col md:items-end">
                        <div>
                          <p className="mb-2 text-sm font-medium text-text-[#3F4654]">
                            数量
                          </p>

                          <div className="flex overflow-hidden rounded-full border border-[#D8D0C3] bg-white">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(item.id)}
                              className="flex h-11 w-12 items-center justify-center text-lg text-[#243556] transition hover:bg-[#F3EFE8]"
                              aria-label={`${item.name}の数量を減らす`}
                            >
                              −
                            </button>

                            <span className="flex h-11 min-w-12 items-center justify-center border-x border-[#E5DED1] px-3 font-semibold text-[#243556]">
                              {item.quantity}
                            </span>

                            <button
                              type="button"
                              onClick={() => increaseQuantity(item.id)}
                              className="flex h-11 w-12 items-center justify-center text-lg text-[#243556] transition hover:bg-[#F3EFE8]"
                              aria-label={`${item.name}の数量を増やす`}
                            >
                              ＋
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-medium text-[#3F4654]">
                            小計（税込）
                          </p>

                          <p className="mt-2 text-xl font-semibold text-[#243556]">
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
              </section>

              <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_420px]">
                <section>
                  <div className="border-b border-[#DDD6CA] pb-8">
                    <div className="flex items-center justify-between">
                      <h2 className="text-xl font-semibold text-[#243556]">
                        送料
                      </h2>

                      <p className="font-medium text-[#3F4654]">
                        購入画面で確定
                      </p>
                    </div>

                    {remainingForFreeShipping > 0 ? (
                      <div className="mt-8 rounded-[24px] border border-[#E1D9CC] bg-white p-6">
                        <p className="text-center font-semibold text-[#243556]">
                          あと
                          <span className="mx-1 text-xl">
                            ¥{remainingForFreeShipping.toLocaleString()}
                          </span>
                          で送料無料
                        </p>

                        <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#EEE8DE]">
                          <div
                            className="h-full rounded-full bg-[#B58A3B]"
                            style={{
                              width: `${Math.min(
                                (totalPrice / FREE_SHIPPING_THRESHOLD) * 100,
                                100
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="mt-8 rounded-[24px] border border-[#E1D9CC] bg-white p-6 text-center">
                        <p className="font-semibold text-[#243556]">
                          送料無料の対象です
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="py-9">
                    <p className="text-sm font-bold tracking-[0.26em] text-[#B58A3B]">
                      LINO PROMISE
                    </p>

                    <h2 className="mt-4 text-2xl font-semibold text-[#243556]">
                      安心してお買い物いただくために
                    </h2>

                    <div className="mt-7 grid gap-4 sm:grid-cols-3">
                      {[
                        {
                          title: "安全な決済",
                          text: "決済情報は安全に処理されます。",
                        },
                        {
                          title: "丁寧な梱包",
                          text: "大切な商品を丁寧にお届けします。",
                        },
                        {
                          title: "配送について",
                          text: "通常2〜4営業日で発送予定です。",
                        },
                      ].map((item) => (
                        <div
                          key={item.title}
                          className="rounded-[22px] border border-[#E1D9CC] bg-white p-5"
                        >
                          <h3 className="font-semibold text-[#243556]">
                            {item.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-[#3F4654]">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <aside className="h-fit rounded-[28px] border border-[#DDD6CA] bg-white p-7 lg:sticky lg:top-8">
                  <h2 className="text-xl font-semibold text-[#243556]">
                    ご注文内容
                  </h2>

                  <dl className="mt-7 space-y-5">
                    <div className="flex justify-between">
                      <dt className="text-[#3F4654]">
                        商品点数
                      </dt>

                      <dd className="font-semibold text-[#243556]">
                        {cartCount}点
                      </dd>
                    </div>

                    <div className="flex justify-between">
                      <dt className="text-[#3F4654]">
                        小計（税込）
                      </dt>

                      <dd className="font-semibold text-[#243556]">
                        ¥{totalPrice.toLocaleString()}
                      </dd>
                    </div>

                    <div className="flex justify-between">
                      <dt className="text-[#3F4654]">
                        送料
                      </dt>

                      <dd className="font-semibold text-[#243556]">
                        購入画面で計算
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 border-t border-[#DDD6CA] pt-7">
                    <div className="flex items-end justify-between">
                      <p className="font-semibold text-[#243556]">
                        合計（税込）
                      </p>

                      <p className="text-3xl font-semibold tracking-[-0.03em] text-[#243556]">
                        ¥{totalPrice.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                        <CheckoutButton />
                        </div>

                  <Link
                    href="/products"
                    className="mt-4 flex w-full items-center justify-center py-3 text-sm font-medium text-[#3F4654] underline-offset-4 transition hover:text-[#243556] hover:underline"
                  >
                    お買い物を続ける
                  </Link>
                </aside>
              </div>
            </>
          )}
        </div>
      </main>
    </PageLayout>
  );
}