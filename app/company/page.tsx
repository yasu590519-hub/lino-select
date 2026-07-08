import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "運営者情報 | Lino-select",
  description:
    "Lino-selectの運営者情報、事業内容、お問い合わせについてご案内します。",
};

export default function CompanyPage() {
  return (
    <PageLayout>
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[32px] p-10 shadow-sm">
          <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
            COMPANY
          </p>

          <h1 className="text-4xl font-light text-[#243556] mt-4">
            運営者情報
          </h1>

          <div className="mt-10 space-y-6 text-gray-600 leading-8">
            <div>
              <h2 className="font-semibold text-[#243556]">ショップ名</h2>
              <p>Lino-select</p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">事業内容</h2>
              <p>
                美容・セルフケア商品のセレクト販売、
                美容に関する情報発信
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">運営者</h2>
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
          </div>
        </div>
      </section>
    </PageLayout>
  );
}