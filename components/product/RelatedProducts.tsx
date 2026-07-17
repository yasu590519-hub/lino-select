import Link from "next/link";
import { Product } from "@/types/product";

type Props = {
  products: Product[];
  currentId: number;
};

export default function RelatedProducts({ products, currentId }: Props) {
  const relatedProducts = products
    .filter((product) => product.id !== currentId)
    .slice(0, 3);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="mt-24">
      <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
        RECOMMEND
      </p>

      <h2 className="text-4xl font-light text-[#243556] mt-4">
        あなたへのおすすめ
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-10">
        {relatedProducts.map((product) => (
          <Link href={`/products/${product.slug}`} key={product.id}>
            <div className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/5] w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm text-[#B89B5E] font-semibold">
                  {product.category}
                </p>

                <h3 className="text-2xl text-[#243556] mt-2">
                  {product.name}
                </h3>

                <p className="text-[#243556] font-semibold mt-4">
                  ¥{product.price.toLocaleString()}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}