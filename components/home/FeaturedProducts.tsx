import { Product } from "@/types/product";

type FeaturedProductsProps = {
  products: Product[];
  onProductClick: (product: Product) => void;
};

export default function FeaturedProducts({
  products,
  onProductClick,
}: FeaturedProductsProps) {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-14">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-3xl font-bold text-[#262236]">
          おすすめ商品
        </h2>

        <button className="font-bold text-[#3d4f7e] hover:underline">
          もっと見る →
        </button>

      </div>

      <div className="flex gap-6 overflow-x-auto pb-4">

        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => onProductClick(product)}
            className="min-w-[300px] bg-white rounded-3xl shadow overflow-hidden hover:scale-105 transition cursor-pointer"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full"
            />

            <div className="p-4">

              <h3 className="text-xl font-bold text-[#262236]">
                {product.name}
              </h3>

              <p className="text-gray-500 mt-2">
                {product.catch}
              </p>

              <p className="text-2xl font-bold mt-4 text-[#3d4f7e]">
                ¥{product.price.toLocaleString()}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}