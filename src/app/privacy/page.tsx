import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "プライバシーポリシー | 兆 Kizashi",
  description: "兆 Kizashiのプライバシーポリシーです。"
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="プライバシーポリシー"
      lead="兆 Kizashiにおける個人情報の取扱いについて、以下のとおり定めます。"
      sections={[
        {
          title: "取得する情報",
          body: [
            "正式提供時には、氏名、メールアドレス、通知条件、利用状況、問い合わせ内容等、サービス提供に必要な情報を取得する場合があります。",
            "現在は正式リリース準備中のため、事前登録受付開始時に取得項目を改めて明示します。"
          ]
        },
        {
          title: "利用目的",
          body: [
            "取得した情報は、サービス提供、本人確認、通知配信、問い合わせ対応、機能改善、重要なお知らせの送付のために利用します。",
            "取得した情報を、利用目的の範囲を超えて利用することはありません。"
          ]
        },
        {
          title: "第三者提供",
          body: [
            "法令に基づく場合を除き、本人の同意なく個人情報を第三者へ提供しません。",
            "業務委託先に取り扱いを委託する場合は、必要かつ適切な監督を行います。"
          ]
        },
        {
          title: "安全管理",
          body: [
            "個人情報の漏えい、滅失、改ざん、不正アクセス等を防止するため、合理的な安全管理措置を講じます。"
          ]
        }
      ]}
    />
  );
}
