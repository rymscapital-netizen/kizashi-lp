import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "特定商取引法に基づく表記 | 兆 Kizashi",
  description: "兆 Kizashiの特定商取引法に基づく表記です。"
};

export default function TokushohoPage() {
  return (
    <LegalPage
      title="特定商取引法に基づく表記"
      lead="本ページは、不動産投資家向けAI通知・自動化サービス「兆 Kizashi」の提供に関する表示です。正式リリース前のため、一部項目は準備中です。"
      sections={[
        {
          title: "販売事業者",
          body: ["運営会社情報は正式リリース時に掲載予定です。"]
        },
        {
          title: "サービス名",
          body: ["兆 Kizashi"]
        },
        {
          title: "販売価格",
          body: [
            "Free Plan: ¥0 / 月、Full Plan: ¥6,980 / 月、Advance Plan: ¥19,800 / 月を予定しています。",
            "大家会参加メンバー特典として、対象プランの5,000円OFFを予定しています。正式提供時の価格は変更される場合があります。"
          ]
        },
        {
          title: "商品代金以外の必要料金",
          body: ["インターネット接続料金、通信料金、振込手数料等は利用者の負担となります。"]
        },
        {
          title: "提供時期",
          body: ["現在、正式リリース準備中です。β版準備後、順次公開予定です。"]
        },
        {
          title: "キャンセル・解約",
          body: ["正式提供開始時に、申込方法、解約方法、返金条件等を明示します。"]
        }
      ]}
    />
  );
}
