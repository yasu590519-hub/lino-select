import PageLayout from "@/components/layout/PageLayout";
import AddToCartButton from "@/components/product/AddToCartButton";
import RelatedProducts from "@/components/product/RelatedProducts";
import { getProductById, getProducts } from "@/lib/products";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(Number(id));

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
  const { id } = await params;
  const product = await getProductById(Number(id));

  if (!product) {
    return (
      <PageLayout>
        <section className="px-8 py-20">
          <div className="max-w-5xl mx-auto text-[#243556]">
            商品が見つかりません。
          </div>
        </section>
      </PageLayout>
    );
  }

  const products = await getProducts();

  return (
    <PageLayout>
      <section className="px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <img
              src={product.image}
              alt={product.name}
              className="rounded-[48px] shadow-2xl aspect-[4/5] w-full object-cover"
            />

            <div>
              <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
                {product.category}
              </p>

              <h1 className="text-6xl font-light leading-tight mt-5 text-[#243556]">
                {product.name}
              </h1>

              <p className="mt-8 text-2xl text-[#2A2A2A] leading-relaxed">
                {product.catch}
              </p>

              <p className="mt-8 text-lg text-gray-600 leading-9">
                {product.description}
              </p>

              <div className="mt-10 rounded-[32px] bg-white p-8 shadow-sm">
                <h2 className="text-2xl font-semibold text-[#243556]">
                  Story
                </h2>

                <p className="mt-5 leading-9 text-gray-600">
                  {product.story}
                </p>
              </div>

              <div className="mt-8 rounded-[32px] bg-[#fffaf0] p-8 border border-[#eadfca]">
                <h2 className="text-xl font-semibold text-[#243556]">
                  🐶 Pinoより
                </h2>

                <p className="mt-4 leading-8 text-gray-600">
                  毎日使うものだからこそ、少しだけ良いものを。
                  自分を大切にする時間にも、大切な人への贈り物にもおすすめです。
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-5 py-2 text-sm text-[#243556] border border-[#e5dfd3]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-[#ddd6c8] pt-10">
                <p className="text-5xl font-light text-[#243556]">
                  ¥{product.price.toLocaleString()}
                </p>

                <AddToCartButton product={product} />
              </div>
            </div>
          </div>

          <RelatedProducts
            products={products}
            currentId={product.id}
          />
        </div>
      </section>
    </PageLayout>
  );
}