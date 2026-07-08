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
          美しさは、<br />
          自分を大切にすることから。
        </h1>

        <div className="mt-12 bg-white rounded-[40px] p-10 shadow-sm space-y-8 text-gray-600 leading-9">
          <p>
            Lino-selectは、毎日のセルフケアを少し特別にするための美容セレクトブランドです。
          </p>

          <p>
            オーラルケア、ヘアケア、アイケア、リラックスアイテムなど、
            自分自身をいたわる時間に寄り添う商品を厳選しています。
          </p>

          <p>
            大切な人へ。大切な自分へ。
            その想いを、美容というかたちで届けていきます。
          </p>
        </div>

      </div>
    </section>
  </PageLayout>
);
}