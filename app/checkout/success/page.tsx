"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

type CheckoutSession = {
  id: string;
  status: string | null;
  paymentStatus: string | null;
  customerEmail: string | null;
  customerName: string | null;
  amountTotal: number | null;
  currency: string | null;
};

function SuccessPageContent() {
  const searchParams = useSearchParams();
  const { clearCart } = useCart();

  const [session, setSession] = useState<CheckoutSession | null>(null);
  const [pageStatus, setPageStatus] = useState<
    "loading" | "success" | "error"
  >("loading");

  useEffect(() => {
    const sessionId = searchParams.get("session_id");

    if (!sessionId) {
      setPageStatus("error");
      return;
    }

    const verifySession = async () => {
      try {
        const response = await fetch(
          `/api/checkout/session?session_id=${encodeURIComponent(sessionId)}`
        );

        if (!response.ok) {
          throw new Error("決済情報を確認できませんでした。");
        }

        const data: CheckoutSession = await response.json();

        if (
          data.status !== "complete" ||
          data.paymentStatus !== "paid"
        ) {
          throw new Error("お支払いが完了していません。");
        }

        setSession(data);
        setPageStatus("success");

        try {
          clearCart();
        } catch (cartError) {
          console.error("カート初期化エラー:", cartError);
        }
      } catch (error) {
        console.error("決済確認エラー:", error);
        setPageStatus("error");
      }
    };

    verifySession();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  if (pageStatus === "loading") {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <p>お支払い情報を確認しています...</p>
      </main>
    );
  }

  if (pageStatus === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-2xl font-semibold">
            お支払い情報を確認できませんでした
          </h1>

          <p className="mt-4 text-gray-600">
            ご注文状況については、確認メールまたはお問い合わせ窓口をご確認ください。
          </p>

          <Link
            href="/"
            className="inline-block mt-8 underline"
          >
            トップページへ戻る
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-2xl text-center">
        <p className="text-sm tracking-[0.3em] text-[#B58A3B]">
          THANK YOU
        </p>

        <h1 className="mt-5 text-3xl md:text-5xl font-semibold text-[#243556]">
          ご注文ありがとうございます
        </h1>

        <p className="mt-6 leading-8 text-gray-600">
          お支払いが正常に完了しました。
          <br />
          ご注文内容を記載したメールをお送りしています。
        </p>

        {session?.customerEmail && (
          <div className="mt-8 rounded-2xl bg-[#FBF9F5] p-6">
            <p className="text-sm text-gray-500">
              注文確認メール送信先
            </p>

            <p className="mt-2 break-all font-medium text-[#243556]">
              {session.customerEmail}
            </p>
          </div>
        )}

        <Link
          href="/"
          className="inline-flex mt-10 items-center justify-center rounded-full bg-[#243556] px-8 py-4 text-white"
        >
          トップページへ戻る
        </Link>
      </div>
    </main>
  );
}

function SuccessPageFallback() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <p>お支払い情報を確認しています...</p>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<SuccessPageFallback />}>
      <SuccessPageContent />
    </Suspense>
  );
}