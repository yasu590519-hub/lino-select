import PageLayout from "@/components/layout/PageLayout";

export const metadata = {
  title: "プライバシーポリシー | Lino-select",
  description:
    "Lino-selectにおける個人情報の取り扱いについてご案内します。",
};

export default function PrivacyPage() {
  return (
    <PageLayout>
      <section className="px-8 py-24">
        <div className="max-w-4xl mx-auto bg-white rounded-[32px] p-10 shadow-sm">
          <p className="text-[#B89B5E] tracking-[0.25em] font-semibold">
            PRIVACY POLICY
          </p>

          <h1 className="text-4xl font-light text-[#243556] mt-4">
            プライバシーポリシー
          </h1>

          <div className="mt-10 space-y-6 text-gray-600 leading-8">
            <p>
              Lino-selectは、お客様の個人情報を適切に管理し、以下の目的の範囲内で利用いたします。
            </p>

            <div>
              <h2 className="font-semibold text-[#243556]">個人情報の利用目的</h2>
              <p>
                お問い合わせへの対応、商品のご案内、注文・配送に関する連絡のために利用します。
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">個人情報の第三者提供</h2>
              <p>
                法令に基づく場合を除き、お客様の同意なく第三者へ提供することはありません。
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">決済情報について</h2>
              <p>
                決済情報はStripe等の決済サービスを通じて適切に処理され、当サイトではカード情報を保持しません。
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-[#243556]">お問い合わせ</h2>
              <p>
                個人情報に関するお問い合わせは、お問い合わせフォームよりご連絡ください。
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}