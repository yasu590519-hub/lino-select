import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "Lino-selectについて | Lino-select",
  description:
    "Lino-selectは、毎日のセルフケアを少し特別にする美容セレクトブランドです。",
};

export default function AboutPage() {
  return (
  <PageLayout>
    <section className="px-8 py-24">
      <div className="max-w-5xl mx-auto">

        <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
          ABOUT
        </p>

        <h1 className="text-5xl font-light leading-tight text-[#243556] mt-5">
          毎日に、<br />
          少しだけ特別な美容時間を。
        </h1>

        <div className="mt-12 bg-white rounded-[40px] p-10 shadow-sm space-y-8 text-gray-600 leading-9">

          <p>
            美容は、誰かのためだけではなく、
            自分自身を大切にするための時間でもあります。
            </p>

          <p>
            Lino-selectは、毎日のセルフケアが少し楽しみになるような美容アイテムを届けるセレクトショップです。
          </p>

           <p>
            流行だけを追いかけるのではなく、
            「使ってよかった」と思えるものを丁寧に選び、
            毎日の暮らしに寄り添う商品をお届けします。
            </p> 

          <p>
            大切な人への贈り物にも、
            忙しい毎日の中で自分をいたわる時間にも。
            </p>
          <p>
            美容を通して、
            ほんの少し心が満たされる時間を届けたい。
            </p>
              
          <p>
            それが、Lino-selectの想いです。
            </p>

        </div>

      </div>
    </section>
  </PageLayout>
);
}