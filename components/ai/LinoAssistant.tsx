"use client";

import { useState } from "react";

export default function LinoAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ボタン */}
      <button
        onClick={() => setOpen(!open)}
        className="
        fixed
        bottom-8
        right-8
        w-20
        h-20
        rounded-full
        bg-[#3d4f7e]
        text-white
        shadow-2xl
        text-4xl
        hover:scale-110
        transition
        z-50
        "
      >
        🐶
      </button>

      {/* チャット */}
      {open && (
        <div
          className="
          fixed
          bottom-32
          right-8
          w-[360px]
          bg-white
          rounded-[32px]
          shadow-2xl
          p-6
          z-50
          "
        >
          <h2 className="text-2xl font-bold text-[#3d4f7e]">
            Lino
          </h2>

          <p className="mt-4 text-gray-600 leading-8">
            こんにちは😊
            <br />
            ギフト探しを
            お手伝いします。
          </p>

          <div className="mt-8 space-y-3">

            <button className="w-full border rounded-2xl py-3 hover:bg-[#fefef3]">
              恋人へ贈る
            </button>

            <button className="w-full border rounded-2xl py-3 hover:bg-[#fefef3]">
              家族へ贈る
            </button>

            <button className="w-full border rounded-2xl py-3 hover:bg-[#fefef3]">
              友人へ贈る
            </button>

            <button className="w-full border rounded-2xl py-3 hover:bg-[#fefef3]">
              自分へのご褒美
            </button>

          </div>
        </div>
      )}
    </>
  );
}