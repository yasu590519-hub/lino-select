export default function Hero() {
  return (
    <section className="bg-[#F8F6F2]">
      <div className="max-w-7xl mx-auto px-6 py-16 md:px-8 md:py-24 grid md:grid-cols-2 gap-12 md:gap-16 items-center">

        <div>
          <p className="text-[#B89B5E] tracking-[0.35em] font-semibold mb-6">
            BEAUTY SELECT STORE
          </p>

          <h1 className="text-4xl md:text-6xl font-light leading-tight text-[#243556]">
            美しさは、
            <br />
            自分を大切にすることから。
          </h1>

          <div className="mt-10 text-2xl leading-loose text-[#2A2A2A]">
            <p>大切な人へ。</p>
            <p>大切な自分へ。</p>
          </div>

          <p className="mt-8 text-lg leading-8 text-gray-600">
            韓国で愛される美容アイテムを中心に、
            毎日のセルフケアを少し特別にする商品をセレクトしています。
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-5">
            <button className="bg-[#243556] text-white px-10 py-4 rounded-full hover:bg-[#1b2944] transition">
              Collectionを見る
            </button>

            <button className="border border-[#243556] text-[#243556] px-10 py-4 rounded-full hover:bg-[#243556] hover:text-white transition">
              Beauty Journal
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200"
            alt="Beauty care"
            className="rounded-[48px] shadow-2xl aspect-[4/5] w-full object-cover"
          />
        </div>

      </div>
    </section>
  );
}