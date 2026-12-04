import React from "react";

const faqs = [
  {
    question: "打麻將沒有籌碼怎麼辦？",
    answer:
      "可以用 Chip Tracker 當作麻將電子籌碼。設定玩家人數與起始籌碼後，用同一台手機記錄每位玩家的籌碼餘額，不需要準備實體籌碼。",
  },
  {
    question: "如何使用線上籌碼記錄麻將輸贏？",
    answer:
      "先選擇付出籌碼的目前玩家，再點選籌碼面額、指定接收玩家並確認轉移。每位玩家的最新餘額會立即更新，方便對照牌局中的輸贏變化。",
  },
  {
    question: "Chip Tracker 可以用來做麻將記帳嗎？",
    answer:
      "可以。它會在瀏覽器中保存玩家的虛擬籌碼餘額，適合在牌局進行時記錄籌碼轉移；它是以籌碼餘額協助記帳的工具，不是會自動判定台數或算分的麻將計分器。",
  },
  {
    question: "使用線上籌碼需要下載 App 嗎？",
    answer:
      "不需要。使用手機或電腦瀏覽器開啟網頁即可開始，設定與籌碼紀錄會保存在目前使用的瀏覽器中。",
  },
  {
    question: "線上籌碼工具需要付費嗎？",
    answer: "不需要。Chip Tracker 目前可免費使用，也不需要註冊帳號。",
  },
];

const SeoContent = () => (
  <div className="mt-10 space-y-6 border-t border-gray-200 pt-8 pb-10 text-gray-700">
    <section aria-labelledby="about-chip-tracker" className="rounded-lg bg-gray-50 p-5 sm:p-6">
      <h2 id="about-chip-tracker" className="text-xl font-bold text-gray-900 sm:text-2xl">
        免費麻將記帳，沒有實體籌碼也能玩
      </h2>
      <div className="mt-3 space-y-3 text-base leading-7">
        <p>
          Chip Tracker 是一款免費的線上籌碼與麻將記帳工具。打麻將沒有籌碼時，可以直接用手機記錄每位玩家的虛擬籌碼餘額與轉移，減少紙筆計算的麻煩。
        </p>
        <p>
          使用時先選擇付出籌碼的玩家，再選擇面額和接收玩家；確認後，雙方餘額會自動更新。除了麻將籌碼與輸贏記錄，也適合德州撲克、21 點和其他需要籌碼管理的桌遊。
        </p>
        <p>
          牌局結束時可以從餘額查看籌碼增減，作為麻將輸贏計算與結算參考。玩家人數、起始籌碼與常用面額都可以在設定頁調整；資料保存在目前的瀏覽器中，不用下載 App，也不需要註冊帳號。
        </p>
      </div>
    </section>

    <section aria-labelledby="chip-tracker-faq" className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
      <h2 id="chip-tracker-faq" className="text-xl font-bold text-gray-900 sm:text-2xl">
        線上籌碼常見問題
      </h2>
      <div className="mt-4 divide-y divide-gray-200">
        {faqs.map(({ question, answer }) => (
          <details key={question} className="group py-3">
            <summary className="cursor-pointer list-none font-semibold text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500">
              <span className="flex items-center justify-between gap-4">
                {question}
                <span aria-hidden="true" className="text-xl font-normal text-blue-600 group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-2 pr-8 leading-7">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  </div>
);

export default SeoContent;
