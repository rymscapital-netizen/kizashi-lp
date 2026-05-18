import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://souou-estate.com/kizashi/"),
  title: "兆 Kizashi | 不動産投資家向けAI通知・自動化サービス",
  description:
    "AIが膨大な物件情報を24時間監視し、条件に合う出物の兆しを誰よりも早く届ける不動産投資家向けAI通知・自動化サービス。",
  openGraph: {
    title: "兆 Kizashi",
    description:
      "誰よりも先に、兆しを掴む。不動産投資家向けAI通知・自動化サービス。",
    type: "website",
    images: ["/images/kizashi-hero-bg.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
