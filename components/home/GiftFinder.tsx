export default function GiftFinder() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-28">

      <div className="text-center">

        <p className="text-[#e18546] tracking-[0.35em] font-semibold">
          GIFT FINDER
        </p>

        <h2 className="text-5xl font-bold text-[#262236] mt-6">
          想いから、
          ギフトを探す。
        </h2>

        <p className="mt-6 text-gray-600 text-lg">
          あなたの「届けたい気持ち」に合わせて、
          おすすめのギフトをご提案します。
        </p>

      </div>

      <div className="grid md:grid-cols-4 gap-8 mt-20">

        {[
          {
            emoji: "❤️",
            title: "恋人へ",
            text: "特別な日に。"
          },
          {
            emoji: "👨‍👩‍👧",
            title: "家族へ",
            text: "感謝を伝える。"
          },
          {
            emoji: "🎁",
            title: "友人へ",
            text: "笑顔を届ける。"
          },
          {
            emoji: "🌿",
            title: "自分へ",
            text: "今日もお疲れさま。"
          },
        ].map((item) => (

          <div
            key={item.title}
            className="
            bg-white
            rounded-[32px]
            p-10
            shadow-md
            hover:shadow-2xl
            hover:-translate-y-2
            transition
            cursor-pointer
            "
          >

            <div className="text-6xl">
              {item.emoji}
            </div>

            <h3 className="mt-8 text-2xl font-bold text-[#262236]">
              {item.title}
            </h3>

            <p className="mt-4 text-gray-500">
              {item.text}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}