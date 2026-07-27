"use client";

import { X } from "lucide-react";
import { useState } from "react";

export default function LinoAssistant() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Linoボタン */}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="
          fixed bottom-5 right-4 z-[60]
          flex h-14 w-14 items-center justify-center
          rounded-full
          bg-[#243556]
          text-2xl text-white
          shadow-[0_12px_30px_rgba(36,53,86,0.24)]
          transition duration-300
          hover:-translate-y-1 hover:bg-[#1B2944]
          md:bottom-7 md:right-7 md:h-16 md:w-16
        "
        aria-label={open ? "Linoを閉じる" : "Linoを開く"}
        aria-expanded={open}
      >
        🐶
      </button>

      {/* 案内パネル */}
      {open && (
        <>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[55] bg-[#172238]/20 md:hidden"
            aria-label="Linoを閉じる"
          />

          <div
            className="
              fixed bottom-[92px] left-4 right-4 z-[70]
              rounded-[24px]
              border border-[#E5DED1]
              bg-[#FBF9F5]
              p-6
              shadow-[0_20px_60px_rgba(36,53,86,0.18)]
              md:bottom-[108px] md:left-auto md:right-7 md:w-[340px]
            "
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#B58A3B]">
                  LINO ASSISTANT
                </p>

                <h2 className="mt-2 text-xl font-medium text-[#243556]">
                  こんにちは
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="
                  flex h-10 w-10 shrink-0 items-center justify-center
                  rounded-full border border-[#E5DED1]
                  bg-white text-[#243556]
                  transition hover:bg-[#F3EFE8]
                "
                aria-label="Linoを閉じる"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#3F4654]">
              ギフト選びをお手伝いする機能を準備しています。
            </p>

            <div className="mt-5 rounded-2xl border border-[#E5DED1] bg-white px-4 py-3 text-center">
              <span className="text-xs font-medium tracking-[0.16em] text-[#243556]">
                COMING SOON
              </span>
            </div>
          </div>
        </>
      )}
    </>
  );
}