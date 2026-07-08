import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "特定商取引法に基づく表記 | Lino-select",
  description:
    "Lino-selectの特定商取引法に基づく表記、販売条件、返品・交換についてご案内します。",
};

export default function TokushohoPage() {
  return (
    <PageLayout>
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[32px] p-10 shadow-sm">
          <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
            LEGAL
          </p>

          <h1 className="text-4xl font-light text-[#243556] mt-4">
            特定商取引法に基づく表記
          </h1>

          <div className="mt-10 space-y-6 text-gray-600 leading-8">
            <div>
              <h2 className="font-semibold text-[#243556]">販売事業者</h2>
              <p>※公開前に記入</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">運営責任者</h2>
              <p>※公開前に記入</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">所在地</h2>
              <p>※公開前に記入</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">お問い合わせ</h2>
              <p>お問い合わせフォームよりご連絡ください。</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">販売価格</h2>
              <p>各商品ページに記載しています。</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">商品代金以外の必要料金</h2>
              <p>送料、振込手数料等が発生する場合があります。</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">お支払い方法</h2>
              <p>楽天決済を予定しています。</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">返品・交換</h2>
              <p>
                商品に欠陥がある場合を除き、お客様都合による返品・交換は原則としてお受けしておりません。
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}