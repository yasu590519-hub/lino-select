"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import BrandStory from "@/components/home/BrandStory";
import GiftFinder from "@/components/home/GiftFinder";
import Topics from "@/components/home/Topics";
import ProductCard from "@/components/product/ProductCard";
import Footer from "@/components/layout/Footer";
import LinoAssistant from "@/components/ai/LinoAssistant";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import CartDrawer from "@/components/cart/CartDrawer";
import { Product } from "@/types/product";
import { useCart } from "@/context/CartContext";
import { Topic } from "@/types/topic";

type Props = {
  products: Product[];
  topics: Topic[];
};

export default function HomeClient({
  products,
  topics,
}: Props) {
  const { addToCart } = useCart();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("すべて");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = products.filter((product) => {
  const matchSearch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchCategory =
    selectedCategory === "すべて" ||
    product.category === selectedCategory;

  return matchSearch && matchCategory;
});

const featuredProducts = products.filter(
  (product) => product.isFeatured
);

  const categories = [
    "すべて",
    "Oral Care",
    "Hair Care",
    "Eye Care",
    "Relax",
  ];

  return (
    <main className="min-h-screen bg-[#fefef3]">
      <Header />

 <Hero />

<BrandStory />

<GiftFinder />

<Topics topics={topics} />

      {/* カテゴリ */}
<section className="max-w-7xl mx-auto px-6 mt-10">

  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">

   {categories.map((category) => (
  <button
    key={category}
    onClick={() => setSelectedCategory(category)}
    className={`
  px-6 py-3 rounded-full shadow transition font-bold
  ${
    selectedCategory === category
      ? "bg-[#e18546] text-white"
      : "bg-[#F8F6F2] text-[#243556] border border-[#e6e1d7] hover:bg-white hover:border-[#B89B5E]"
  }
`}
  >
    {category}
  </button>
))}

  </div>

</section>

<FeaturedProducts
  products={featuredProducts}
  onProductClick={(product) => setSelectedProduct(product)}
/>

      {/* 商品一覧 */}
      <section className="max-w-7xl mx-auto px-6 mt-12">

        <h2 className="text-3xl font-light text-[#243556]">
            すべての商品
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

          {filteredProducts.map((product) => (
  <ProductCard
  key={product.id}
  product={product}
  onAddToCart={() => addToCart(product)}
/>
))}


        </div>

      </section>

{selectedProduct && (

  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

    <div className="bg-white rounded-3xl p-8 max-w-2xl w-full relative">

      <button
        onClick={() => setSelectedProduct(null)}
        className="absolute top-4 right-4 text-2xl"
      >
        ×
      </button>

      <img
        src={selectedProduct.image}
        alt={selectedProduct.name}
        className="rounded-2xl mb-6 w-full"
      />

      <h2 className="text-4xl font-bold mb-4">
        {selectedProduct.name}
      </h2>

      <p className="text-gray-500">
        {selectedProduct.description}
      </p>

      <p className="text-3xl font-bold mt-6">
        ¥{selectedProduct.price.toLocaleString()}
      </p>

      <button
  onClick={() => {
    addToCart(selectedProduct);
    setSelectedProduct(null);
  }}
  className="w-full bg-[#243556] text-white py-4 rounded-2xl mt-6 hover:bg-[#1b2944] transition"
>
  カートに追加
</button>

    </div>

  </div>

)}


<Footer />

<CartDrawer />

<LinoAssistant />

    </main>
  );
}

