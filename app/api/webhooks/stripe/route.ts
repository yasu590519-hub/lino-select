import Stripe from "stripe";
import { NextResponse } from "next/server";
import { Resend } from "resend";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const resend = new Resend(process.env.RESEND_API_KEY);

function formatPrice(amount: number | null) {
  if (amount === null) {
    return "金額不明";
  }

  return new Intl.NumberFormat("ja-JP", {
    style: "currency",
    currency: "JPY",
    maximumFractionDigits: 0,
  }).format(amount);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");

  if (!webhookSecret) {
    return NextResponse.json(
      { error: "STRIPE_WEBHOOK_SECRETが設定されていません。" },
      { status: 500 }
    );
  }

  if (!signature) {
    return NextResponse.json(
      { error: "Stripe署名がありません。" },
      { status: 400 }
    );
  }

  const body = await request.text();

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      webhookSecret
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Webhook署名確認エラー";

    console.error("Webhook署名の確認に失敗しました:", message);

    return NextResponse.json(
      { error: message },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    const webhookSession =
      event.data.object as Stripe.Checkout.Session;

    try {
      const session = await stripe.checkout.sessions.retrieve(
        webhookSession.id
      );

      if (session.payment_status !== "paid") {
        console.log("未決済のためメール送信を行いません。");
        return NextResponse.json({ received: true });
      }

      const lineItems =
        await stripe.checkout.sessions.listLineItems(session.id, {
          limit: 100,
        });

      const customerEmail =
        session.customer_details?.email ?? null;

      const customerName =
        session.customer_details?.name?.trim() || "お客様";

      if (!customerEmail) {
        console.error("購入者メールアドレスがありません。");
        return NextResponse.json({ received: true });
      }

      const itemRows = lineItems.data
        .map((item) => {
          const name = escapeHtml(item.description ?? "商品");
          const quantity = item.quantity ?? 1;
          const amount = formatPrice(item.amount_total);

          return `
            <tr>
              <td style="padding:16px 0;border-bottom:1px solid #E8E1D6;">
                <div style="font-size:16px;font-weight:600;color:#243556;">
                  ${name}
                </div>
                <div style="margin-top:6px;font-size:14px;color:#6B7280;">
                  数量：${quantity}
                </div>
              </td>

              <td style="padding:16px 0;border-bottom:1px solid #E8E1D6;text-align:right;font-size:16px;font-weight:600;color:#243556;">
                ${amount}
              </td>
            </tr>
          `;
        })
        .join("");

      const orderNumber = session.id;
      const total = formatPrice(session.amount_total);
      const safeCustomerName = escapeHtml(customerName);

      const customerEmailResult = await resend.emails.send({
        from: "Lino-select <onboarding@resend.dev>",
        to: [customerEmail],
        subject: "【Lino-select】ご注文ありがとうございます",
        html: `
          <div style="margin:0;background:#FBF9F5;padding:40px 16px;font-family:Arial,'Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif;color:#243556;">
            <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E1D9CC;border-radius:24px;overflow:hidden;">
              <div style="padding:36px 40px;border-bottom:1px solid #E8E1D6;">
                <p style="margin:0;color:#B58A3B;font-size:13px;font-weight:bold;letter-spacing:4px;">
                  LINO-SELECT
                </p>

                <h1 style="margin:18px 0 0;font-size:28px;line-height:1.5;color:#243556;">
                  ご注文ありがとうございます
                </h1>
              </div>

              <div style="padding:36px 40px;">
                <p style="margin:0;line-height:1.9;color:#4B5563;">
                  ${safeCustomerName} 様
                </p>

                <p style="margin:20px 0 0;line-height:1.9;color:#4B5563;">
                  このたびはLino-selectをご利用いただき、誠にありがとうございます。<br>
                  ご注文とお支払いを正常に受け付けました。
                </p>

                <div style="margin-top:32px;padding:20px;background:#FBF9F5;border-radius:16px;">
                  <p style="margin:0;font-size:13px;color:#6B7280;">
                    ご注文番号
                  </p>
                  <p style="margin:8px 0 0;font-size:14px;word-break:break-all;color:#243556;">
                    ${orderNumber}
                  </p>
                </div>

                <h2 style="margin:36px 0 0;font-size:20px;color:#243556;">
                  ご注文内容
                </h2>

                <table style="width:100%;margin-top:12px;border-collapse:collapse;">
                  ${itemRows}

                  <tr>
                    <td style="padding:22px 0 0;font-size:18px;font-weight:bold;color:#243556;">
                      合計
                    </td>

                    <td style="padding:22px 0 0;text-align:right;font-size:22px;font-weight:bold;color:#243556;">
                      ${total}
                    </td>
                  </tr>
                </table>

                <p style="margin:36px 0 0;line-height:1.9;color:#4B5563;">
                  商品の発送準備が整い次第、順次お届けいたします。
                </p>

                <p style="margin:28px 0 0;line-height:1.9;color:#6B7280;">
                  毎日に、少しだけ特別な美容時間を。
                </p>
              </div>
            </div>
          </div>
        `,
      });

      if (customerEmailResult.error) {
        throw new Error(customerEmailResult.error.message);
      }

      const adminEmail = process.env.ADMIN_EMAIL;

      if (adminEmail) {
        const adminEmailResult = await resend.emails.send({
          from: "Lino-select <onboarding@resend.dev>",
          to: [adminEmail],
          subject: `【新規注文】${total}／${customerName}様`,
          html: `
            <h2>新しい注文が入りました</h2>
            <p><strong>注文番号：</strong>${orderNumber}</p>
            <p><strong>購入者：</strong>${safeCustomerName} 様</p>
            <p><strong>メール：</strong>${escapeHtml(customerEmail)}</p>
            <p><strong>合計：</strong>${total}</p>

            <h3>注文商品</h3>
            <table style="width:100%;border-collapse:collapse;">
              ${itemRows}
            </table>
          `,
        });

        if (adminEmailResult.error) {
          console.error(
            "管理者通知メール送信エラー:",
            adminEmailResult.error
          );
        }
      }

      console.log("注文確認メールを送信しました。");
      console.log("Checkout Session ID:", session.id);
      console.log("購入者メール:", customerEmail);
      console.log("合計金額:", session.amount_total);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "注文メールの送信に失敗しました。";

      console.error("注文処理エラー:", message);

      /*
       * メール送信に失敗してもStripeへ200を返します。
       * 決済そのものを失敗扱いにしないためです。
       */
    }
  }

  return NextResponse.json({ received: true });
}