import Link from "next/link";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  onAddToCart?: () => void;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="block h-full">
      <article className="h-full bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-[#eee8dc]">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[4/5] w-full object-cover"
        />

        <div className="p-6 md:p-7 flex flex-col min-h-[280px] md:min-h-[320px]">
          <p className="text-sm text-[#e18546] font-semibold">
            {product.category}
          </p>

          <h3 className="mt-4 text-xl md:text-2xl font-bold leading-snug text-[#243556]">
            {product.name}
          </h3>

          <p className="mt-4 text-[#6b7280] leading-7">
            {product.catch}
          </p>

          <div className="mt-auto pt-8 flex items-center justify-between">
            <span className="text-2xl md:text-3xl font-bold text-[#243556]">
              ¥{product.price.toLocaleString()}
            </span>

            <span className="text-[#B89B5E] font-semibold">
              詳しく見る →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}