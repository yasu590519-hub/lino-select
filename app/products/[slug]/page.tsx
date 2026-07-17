import PageLayout from "@/components/layout/PageLayout";
import AddToCartButton from "@/components/product/AddToCartButton";
import RelatedProducts from "@/components/product/RelatedProducts";
import {getProductBySlug,getProducts,} from "@/lib/products";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "商品が見つかりません | Lino-select",
    };
  }

  return {
    title: `${product.name} | Lino-select`,
    description: product.catch,
  };
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <PageLayout>
        <section className="bg-[#FBF9F5] px-6 py-20 md:px-8 md:py-24">
          <div className="mx-auto max-w-5xl font-medium text-[#243556]">
            商品が見つかりません。
          </div>
        </section>
      </PageLayout>
    );
  }

  const products = await getProducts();

  return (
    <PageLayout>
      <main className="bg-[#FBF9F5]">
        <section className="px-6 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
              {/* 商品画像 */}
              <div className="lg:sticky lg:top-8">
                <div className="overflow-hidden rounded-[36px] bg-white shadow-sm">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>

              {/* 商品情報 */}
              <div>
                <p
                  className="text-sm font-bold tracking-[0.3em]"
                  style={{
                    color: "#B58A3B",
                    opacity: 1,
                  }}
                >
                  {product.category}
                </p>

                <h1
                  className="mt-5 text-4xl font-medium leading-[1.2] tracking-[-0.03em] md:text-6xl"
                  style={{
                    color: "#243556",
                    opacity: 1,
                  }}
                >
                  {product.name}
                </h1>

                <p
                  className="mt-7 text-4xl font-medium tracking-[-0.02em] md:text-5xl"
                  style={{
                    color: "#243556",
                    opacity: 1,
                  }}
                >
                  ¥{product.price.toLocaleString()}
                </p>

                {product.catch && (
                  <p
                    className="mt-8 text-xl font-medium leading-9 md:text-2xl"
                    style={{
                      color: "#3F4654",
                      opacity: 1,
                    }}
                  >
                    {product.catch}
                  </p>
                )}

                {product.description && (
                  <p
                    className="mt-7 text-base font-medium leading-8 md:text-lg md:leading-9"
                    style={{
                      color: "#4B5563",
                      opacity: 1,
                    }}
                  >
                    {product.description}
                  </p>
                )}

                {/* タグ */}
                {product.tags.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-3">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#E5DED1] bg-[#F7F4EE] px-5 py-2 text-sm font-semibold transition hover:bg-[#243556] hover:text-white"
                        style={{
                          color: "#243556",
                        }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* カート導線 */}
                <div className="mt-10 border-t border-[#E5DED1] pt-10">
                  <AddToCartButton product={product} />
                </div>

                {/* Story */}
                {product.story && (
                  <section className="mt-16 border-t border-[#E5DED1] pt-12">
                    <p
                      className="text-sm font-bold tracking-[0.3em]"
                      style={{
                        color: "#B58A3B",
                        opacity: 1,
                      }}
                    >
                      STORY
                    </p>

                    <h2
                      className="mt-4 text-3xl font-semibold tracking-[-0.02em]"
                      style={{
                        color: "#243556",
                        opacity: 1,
                      }}
                    >
                      この商品を選んだ理由
                    </h2>

                    <p
                      className="mt-6 text-base font-medium leading-9 md:text-lg"
                      style={{
                        color: "#4B5563",
                        opacity: 1,
                      }}
                    >
                      {product.story}
                    </p>
                  </section>
                )}

                {/* LINO MESSAGE */}
                <section className="mt-12 rounded-[28px] border border-[#E8E2D8] bg-[#F7F4EE] p-7 md:p-9">
                  <p
                    className="text-sm font-bold tracking-[0.3em]"
                    style={{
                      color: "#B58A3B",
                      opacity: 1,
                    }}
                  >
                    LINO MESSAGE
                  </p>

                  <h2
                    className="mt-4 text-2xl font-semibold"
                    style={{
                      color: "#243556",
                      opacity: 1,
                    }}
                  >
                    毎日の習慣を、少し心地よく。
                  </h2>

                  <p
                    className="mt-5 font-medium leading-8"
                    style={{
                      color: "#4B5563",
                      opacity: 1,
                    }}
                  >
                    毎日使うものだからこそ、使い心地と品質を大切に。
                    自分をいたわる時間にも、大切な人への贈り物にも選びたくなる、
                    そんな一品をLino-selectの視点でセレクトしました。
                  </p>
                </section>
              </div>
            </div>

            <RelatedProducts
              products={products}
              currentId={product.id}
            />
          </div>
        </section>
      </main>
    </PageLayout>
  );
}