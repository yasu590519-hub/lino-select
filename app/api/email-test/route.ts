import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "RESEND_API_KEYが設定されていません。" },
      { status: 500 }
    );
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Lino-select <onboarding@resend.dev>",
      to: ["yasu59.0519@gmail.com"],
      subject: "Lino-select メール送信テスト",
      html: `
        <div style="background:#FBF9F5;padding:40px;font-family:Arial,sans-serif;color:#243556;">
          <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #E1D9CC;border-radius:20px;padding:40px;">
            <p style="margin:0;color:#B58A3B;font-size:13px;font-weight:bold;letter-spacing:4px;">
              LINO-SELECT
            </p>

            <h1 style="margin:20px 0 0;font-size:28px;">
              メール送信テスト
            </h1>

            <p style="margin:24px 0 0;line-height:1.8;color:#5B6472;">
              Resendから正常にメールが送信されました。
            </p>

            <p style="margin:24px 0 0;line-height:1.8;color:#5B6472;">
              毎日に、少しだけ特別な美容時間を。
            </p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend送信エラー:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      emailId: data?.id,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "メール送信に失敗しました。";

    console.error("メール送信エラー:", message);

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}