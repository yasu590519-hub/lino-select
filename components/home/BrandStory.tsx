export default function BrandStory() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-28">

      <div className="text-center">

        <p className="text-[#e18546] tracking-[0.35em] font-semibold">
          BRAND STORY
        </p>

        <h2 className="text-5xl font-bold text-[#262236] mt-6 leading-tight">
          「ありがとう」が、
          <br />
          誰かの笑顔につながる。
        </h2>

      </div>

      <div className="mt-16 grid md:grid-cols-2 gap-16 items-center">

        {/* 左側 */}

        <img
          src="https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=900"
          alt="Gift"
          className="rounded-[40px] shadow-xl"
        />

        {/* 右側 */}

        <div className="space-y-8 text-lg leading-9 text-gray-600">

          <p>
            プレゼントは、
            ただ「物」を贈るものではありません。
          </p>

          <p>
            「ありがとう」
            「お疲れさま」
            「おめでとう」
            「いつも応援しているよ」
          </p>

          <p>
            言葉にするのは少し照れくさい。
            だからこそ、
            想いをカタチにして届ける。
          </p>

          <p>
            Lino-selectは、
            大切な人にも、
            大切な自分にも、
            心が少し温かくなる
            そんな出会いを届けたいと考えています。
          </p>

        </div>

      </div>

    </section>
  );
}