"use client";

import {
  ArrowRight,
  Bell,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  FileCheck2,
  LineChart,
  LockKeyhole,
  MessageSquareText,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  UsersRound,
  X
} from "lucide-react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const concerns = [
  ["良い物件はすぐ埋まる", "条件に合う出物ほど、表に出た瞬間から競争が始まります。"],
  ["毎日サイト巡回が大変", "複数媒体を見続ける時間が、投資判断の集中力を奪います。"],
  ["本当に良い物件を見逃す", "価格、利回り、エリア、再掲載の変化を人力で追うには限界があります。"],
  ["情報が多すぎる", "不要な物件情報に埋もれ、検討すべき候補の優先順位が曖昧になります。"],
  ["値下げに気付けない", "価格改定は購入機会になり得ますが、通知されないまま流れがちです。"],
  ["融資情報が閉鎖的", "金融機関の実績や温度感は、投資家同士の生きた情報が鍵になります。"]
];

const features = [
  {
    icon: Clock3,
    title: "業界最速レベルの検知スピード",
    body: "新着・価格改定・再掲載の兆候を監視し、初動判断までの遅れを減らします。"
  },
  {
    icon: Bot,
    title: "AIスコアリング",
    body: "利回り、価格、築年数、エリア傾向を横断し、候補物件の優先度を可視化します。"
  },
  {
    icon: Target,
    title: "条件完全カスタマイズ",
    body: "エリア、価格帯、構造、利回りなど、投資方針に合わせた通知条件を保存できます。"
  },
  {
    icon: TrendingDown,
    title: "値下げ・再掲載検知",
    body: "見落とされやすい変化を通知し、交渉余地や再検討のタイミングを逃しません。"
  },
  {
    icon: FileCheck2,
    title: "資料請求自動化（アドバンス）",
    body: "条件に合う候補に対して、検討の入口となる資料請求を自動化する予定です。"
  },
  {
    icon: UsersRound,
    title: "融資・購入報告 相互掲示板",
    body: "投資家同士で融資実績、購入報告、金融機関情報を共有できる場を準備中です。"
  }
];

const plans = [
  {
    name: "Free Plan",
    price: "¥0",
    note: "まずは兆Kizashiを体験",
    items: ["新着通知", "値下げ通知", "再掲載通知", "AIスコア（閲覧のみ）", "お気に入り"],
    featured: false
  },
  {
    name: "Full Plan",
    price: "¥6,980",
    note: "投資判断を加速する基本機能",
    items: ["通知無制限", "AIスコア詳細", "条件保存", "高度検索", "掲示板閲覧"],
    featured: false
  },
  {
    name: "Advance Plan",
    price: "¥19,800",
    note: "自動化で投資機会を最大化",
    items: ["Full機能すべて", "資料請求自動化", "AI優先順位", "自動除外設定", "掲示板投稿", "高度フィルタ"],
    featured: true
  }
];

const forumPosts = [
  {
    tag: "融資実績",
    title: "横浜市 RC造 一棟マンション",
    body: "地銀A / 期間28年 / 金利1.75% / 評価良好。築年数より稼働率を重視。",
    meta: "2026/05/12  いいね 24  コメント 5"
  },
  {
    tag: "購入報告",
    title: "川崎市 一棟アパート",
    body: "利回り9.2%。価格改定通知から面談、買付まで48時間で進行。",
    meta: "2026/05/10  いいね 31  コメント 8"
  },
  {
    tag: "金融機関",
    title: "千葉県 一棟マンション",
    body: "信金Bでフルローン近くまで相談可。管理状態の説明資料が有効でした。",
    meta: "2026/05/08  いいね 18  コメント 3"
  }
];

const faqs = [
  ["いつリリース予定？", "現在、β版の準備中です。公開時期は順次お知らせする予定です。"],
  ["LINE通知対応？", "対応予定です。メール通知とあわせて、投資家が即時確認しやすい通知導線を準備しています。"],
  ["自動資料請求とは？", "保存条件やAI優先順位に基づき、候補物件への資料請求を補助・自動化するアドバンス向け機能です。"],
  ["大家会とは？", "不動産投資家の学習会・交流会を想定した枠組みです。参加メンバー向け特典を準備中です。"],
  ["無料プランはある？", "Free Planを提供予定です。正式リリースまではComing Soonとしてご案内します。"],
  ["解約はいつでも可能？", "正式提供時は、月単位で柔軟に見直せる設計を予定しています。"]
];

function SectionHeading({ eyebrow, title, body }: { eyebrow?: string; title: string; body?: string }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-90px" }}
      variants={fadeUp}
      transition={{ duration: 0.7 }}
    >
      {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p> : null}
      <div className="mx-auto mb-5 h-px w-44 bg-gold-line" />
      <h2 className="text-3xl font-semibold leading-tight text-ivory md:text-5xl">{title}</h2>
      {body ? <p className="mt-5 text-sm leading-8 text-ivory/68 md:text-base">{body}</p> : null}
    </motion.div>
  );
}

function ComingSoonButton({ onClick, variant = "gold" }: { onClick: () => void; variant?: "gold" | "dark" }) {
  const isGold = variant === "gold";

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "group inline-flex min-h-12 items-center justify-center gap-3 rounded-sm px-6 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-gold/70 focus:ring-offset-2 focus:ring-offset-ink",
        isGold
          ? "bg-gradient-to-r from-[#f1d985] via-gold to-[#ad8129] text-black shadow-gold hover:-translate-y-0.5"
          : "border border-gold/45 bg-black/30 text-gold hover:-translate-y-0.5 hover:bg-gold/10"
      ].join(" ")}
      aria-label="Coming Soonの案内を表示"
    >
      Coming Soon
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </button>
  );
}

function DeviceMockup() {
  const alerts = [
    ["新着", "世田谷区 RC一棟", "11.8%", "AI 92", "images/property-rc.png"],
    ["値下げ", "横浜市 一棟MS", "9.6%", "AI 88", "images/property-midrise.png"],
    ["再掲載", "川崎市 AP", "10.4%", "AI 84", "images/property-lowrise.png"],
    ["自動化", "資料請求候補", "優先度A", "3件", "images/property-rc.png"]
  ];

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[620px]"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2 }}
    >
      <div className="absolute -right-8 top-10 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative rounded-[18px] border border-zinc-700 bg-[#050608] p-3 shadow-device">
        <div className="rounded-[10px] border border-gold/20 bg-[#0a0c10] p-4">
          <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-3">
            <div className="flex items-center gap-2">
              <span className="font-brush text-xl gold-text">兆</span>
              <span className="font-luxury text-lg text-gold-soft">Kizashi</span>
            </div>
            <div className="flex gap-2 text-[10px] text-ivory/45">
              <span>AI SCORE</span>
              <span>ALERT</span>
              <span>AUTO</span>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-[0.72fr_1.28fr]">
            <aside className="hidden rounded-md border border-white/8 bg-black/30 p-3 text-xs text-ivory/55 md:block">
              {["アラート", "条件保存", "値下げ検知", "掲示板", "自動化"].map((item) => (
                <div key={item} className="mb-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {item}
                </div>
              ))}
            </aside>
            <div>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ivory">新着アラート</h3>
                <span className="rounded-full border border-gold/35 px-2 py-1 text-[10px] text-gold">LIVE</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {alerts.map(([tag, title, yieldRate, score, image]) => (
                  <div key={title} className="rounded-md border border-white/10 bg-white/[0.045] p-3">
                    <div
                      className="mb-3 aspect-[4/3] rounded bg-cover bg-center shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]"
                      style={{ backgroundImage: `linear-gradient(180deg, rgba(5,5,5,.04), rgba(5,5,5,.22)), url('${image}')` }}
                      aria-hidden="true"
                    >
                      <div className="h-full rounded bg-[linear-gradient(135deg,rgba(212,175,55,.1),transparent_45%)]" />
                    </div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-semibold text-black">{tag}</span>
                      <span className="text-[10px] text-ivory/45">{score}</span>
                    </div>
                    <p className="truncate text-xs text-ivory">{title}</p>
                    <p className="mt-1 text-lg font-semibold text-gold-soft">{yieldRate}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <motion.div
        className="absolute -bottom-10 right-0 w-[190px] rounded-[24px] border border-zinc-700 bg-[#07080b] p-2 shadow-device sm:right-8"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="rounded-[18px] border border-gold/25 bg-[#0b0d12] p-3">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-brush text-lg gold-text">兆</span>
            <Bell className="h-4 w-4 text-gold" />
          </div>
          <p className="text-xs font-semibold text-ivory">値下げ通知</p>
          <div
            className="my-3 aspect-[4/3] rounded bg-cover bg-center shadow-[inset_0_0_0_1px_rgba(255,255,255,.08)]"
            style={{ backgroundImage: "linear-gradient(180deg, rgba(5,5,5,.02), rgba(5,5,5,.2)), url('images/property-midrise.png')" }}
            aria-hidden="true"
          />
          <p className="text-[11px] text-ivory/55">利回り 10.2% / AIスコア 91</p>
          <button className="mt-3 w-full rounded-sm bg-gold py-2 text-[11px] font-semibold text-black">詳細確認</button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function LandingPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroShift = useTransform(scrollYProgress, [0, 0.32], [0, 70]);

  return (
    <main className="overflow-hidden bg-ink text-ivory">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-white/8 bg-black/55 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="兆 Kizashi トップへ">
            <span className="font-brush text-3xl gold-text">兆</span>
            <span className="font-luxury text-2xl text-gold-soft">Kizashi</span>
          </a>
          <div className="hidden items-center gap-8 text-xs font-semibold text-ivory/78 md:flex">
            <a href="#about" className="hover:text-gold">兆Kizashiとは</a>
            <a href="#features" className="hover:text-gold">機能</a>
            <a href="#plans" className="hover:text-gold">プラン</a>
            <a href="#forum" className="hover:text-gold">掲示板</a>
            <a href="#faq" className="hover:text-gold">よくある質問</a>
          </div>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="rounded-sm border border-gold/50 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black"
          >
            事前登録予定
          </button>
        </div>
      </nav>

      <section id="top" className="relative min-h-screen pt-16">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-58"
          style={{ backgroundImage: "url('images/kizashi-hero-bg.png')" }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,.9)_28%,rgba(5,5,5,.55)_58%,rgba(5,5,5,.35)_100%)]" />
        <motion.div style={{ y: heroShift }} className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(212,175,55,.18),transparent_22rem)]" />
        <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }} className="max-w-2xl">
            <div className="mb-8 flex items-end gap-4">
              <span className="font-brush text-7xl leading-none gold-text md:text-8xl">兆</span>
              <div>
                <p className="font-luxury text-4xl leading-none text-gold-soft md:text-5xl">Kizashi</p>
                <p className="mt-2 text-sm tracking-[0.22em] text-ivory/70">誰よりも先に、兆しを掴む</p>
              </div>
            </div>
            <h1 className="text-4xl font-semibold leading-[1.45] tracking-normal text-ivory md:text-6xl">
              投資の勝敗は、<br />
              <span className="gold-text">情報の速度</span>で決まる。
            </h1>
            <p className="mt-7 max-w-xl text-base leading-9 text-ivory/78 md:text-lg">
              AIが膨大な物件情報を24時間監視し、あなたの条件に合う「出物の兆し」を誰よりも早くお届けします。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ComingSoonButton onClick={() => setModalOpen(true)} />
              <a
                href="#coming-soon"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-white/18 bg-white/5 px-6 text-sm font-semibold text-ivory transition hover:-translate-y-0.5 hover:border-gold/45 hover:text-gold"
              >
                事前登録受付予定
                <ChevronDown className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 border-t border-gold/25 pt-6">
              {[
                [Sparkles, "検知スピード"],
                [LineChart, "AIスコア"],
                [FileCheck2, "資料請求自動化"]
              ].map(([Icon, text]) => (
                <div key={String(text)} className="text-center">
                  <Icon className="mx-auto mb-2 h-6 w-6 text-gold" />
                  <p className="text-xs leading-5 text-ivory/70">{String(text)}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <DeviceMockup />
        </div>
      </section>

      <section id="about" className="washi-surface px-5 py-20 md:px-8">
        <SectionHeading title="こんなお悩み、ありませんか？" eyebrow="Investor Pain Points" />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {concerns.map(([title, body], index) => (
            <motion.article
              key={title}
              className="glass-panel rounded-md p-6 transition duration-300 hover:-translate-y-1 hover:border-gold/45"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.05 }}
            >
              <Search className="mb-5 h-7 w-7 text-gold" />
              <h3 className="text-lg font-semibold text-ivory">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/62">{body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="features" className="bg-[#070707] px-5 py-20 md:px-8">
        <SectionHeading
          title="兆 Kizashi が解決します"
          eyebrow="AI Notification & Automation"
          body="情報の収集、変化検知、優先順位づけ、投資家同士の共有まで。人力巡回に依存しない判断基盤を準備しています。"
        />
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="group glass-panel rounded-md p-6 transition duration-300 hover:-translate-y-1 hover:shadow-gold"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ duration: 0.6, delay: index * 0.04 }}
            >
              <feature.icon className="mb-5 h-9 w-9 text-gold transition group-hover:scale-105" />
              <h3 className="text-lg font-semibold leading-8 text-ivory">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-ivory/62">{feature.body}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="plans" className="washi-surface px-5 py-20 md:px-8">
        <SectionHeading title="選べる3つのプラン" eyebrow="Plans" body="正式リリース準備中のため、各プランはComing Soonとしてご案内しています。" />
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <motion.article
              key={plan.name}
              className={[
                "relative rounded-md p-7 transition duration-300 hover:-translate-y-1",
                plan.featured
                  ? "border border-gold bg-black shadow-gold"
                  : "border border-gold/18 bg-gradient-to-br from-ivory to-[#d9d1c1] text-black"
              ].join(" ")}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeUp}
              transition={{ duration: 0.65 }}
            >
              {plan.featured ? (
                <span className="absolute right-0 top-0 bg-gold px-5 py-2 text-xs font-bold text-black">おすすめ</span>
              ) : null}
              <h3 className={plan.featured ? "text-xl font-semibold text-gold" : "text-xl font-semibold text-black"}>{plan.name}</h3>
              <div className="mt-5 flex items-end gap-2">
                <span className={plan.featured ? "text-5xl font-semibold text-ivory" : "text-5xl font-semibold text-black"}>{plan.price}</span>
                <span className={plan.featured ? "mb-2 text-sm text-ivory/58" : "mb-2 text-sm text-black/55"}>/ 月</span>
              </div>
              <p className={plan.featured ? "mt-4 text-sm text-ivory/68" : "mt-4 text-sm text-black/58"}>{plan.note}</p>
              <ul className="mt-7 space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className={plan.featured ? "flex gap-3 text-sm text-ivory/82" : "flex gap-3 text-sm text-black/72"}>
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <ComingSoonButton onClick={() => setModalOpen(true)} variant={plan.featured ? "gold" : "dark"} />
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-[#c3962f] via-[#f2d47e] to-[#a5721f] px-5 py-14 text-black md:px-8">
        <motion.div
          className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-[0.9fr_1.1fr]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.65 }}
        >
          <div>
            <p className="text-sm font-bold tracking-[0.18em]">大家会参加メンバー特典</p>
            <h2 className="mt-3 text-4xl font-semibold md:text-5xl">各プラン 5,000円 OFF</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-md border border-black/20 bg-black/12 p-5">
              <p className="text-sm font-semibold">Full Plan</p>
              <p className="mt-2 text-2xl font-semibold"><span className="line-through opacity-55">6,980円</span> → 1,980円</p>
            </div>
            <div className="rounded-md border border-black/20 bg-black/12 p-5">
              <p className="text-sm font-semibold">Advance Plan</p>
              <p className="mt-2 text-2xl font-semibold"><span className="line-through opacity-55">19,800円</span> → 14,800円</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="forum" className="bg-[#ece5d8] px-5 py-20 text-black md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={fadeUp} transition={{ duration: 0.65 }}>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#8a641e]">Investor Board</p>
            <h2 className="text-3xl font-semibold leading-tight md:text-5xl">融資・購入報告 相互掲示板</h2>
            <p className="mt-5 text-sm leading-8 text-black/62">
              実際の融資実績、購入報告、生きた金融機関情報を投資家同士で共有。閉じた情報を、判断に使える知見へ変えていきます。
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
              {["融資実績の共有", "購入報告", "金融機関情報", "投資家同士の共有"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#8a641e]" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-3">
            {forumPosts.map((post, index) => (
              <motion.article
                key={post.title}
                className="rounded-md border border-black/10 bg-white/72 p-5 shadow-[0_18px_45px_rgba(0,0,0,.12)]"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <span className="rounded-sm bg-[#15334a] px-2 py-1 text-xs font-bold text-white">{post.tag}</span>
                <h3 className="mt-4 text-lg font-semibold leading-7">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-black/62">{post.body}</p>
                <p className="mt-5 border-t border-black/10 pt-3 text-xs text-black/45">{post.meta}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="coming-soon" className="relative bg-black px-5 py-24 md:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,175,55,.2),transparent_30rem)]" />
        <motion.div
          className="relative mx-auto max-w-4xl text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">Coming Soon</p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">現在、正式リリース準備中です</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-9 text-ivory/70">
            事前登録受付予定。現在開発中で、β版準備中です。一部機能は開発中のため、順次公開予定としてご案内します。
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-ivory/72">
            {["開発中", "β版準備中", "一部機能は開発中", "順次公開予定"].map((item) => (
              <span key={item} className="rounded-full border border-gold/28 px-4 py-2">{item}</span>
            ))}
          </div>
          <div className="mx-auto mt-10 h-px w-64 bg-gold-line animate-glow-line" />
        </motion.div>
      </section>

      <section id="faq" className="washi-surface px-5 py-20 md:px-8">
        <SectionHeading title="よくある質問" eyebrow="FAQ" />
        <div className="mx-auto max-w-4xl space-y-3">
          {faqs.map(([question, answer]) => (
            <details key={question} className="group rounded-md border border-white/10 bg-white/[0.04] p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ivory">
                {question}
                <ChevronDown className="h-5 w-5 shrink-0 text-gold transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-8 text-ivory/65">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/8 bg-black px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-brush text-3xl gold-text">兆</span>
              <span className="font-luxury text-2xl text-gold-soft">Kizashi</span>
            </div>
            <p className="mt-2 text-xs text-ivory/45">不動産投資家向けAI通知・自動化サービス / Coming Soon</p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-ivory/55">
            <a href="terms.html" className="hover:text-gold">利用規約</a>
            <a href="privacy.html" className="hover:text-gold">プライバシーポリシー</a>
            <a href="tokushoho.html" className="hover:text-gold">特定商取引法表記</a>
            <a href="#" className="hover:text-gold">運営会社</a>
            <span className="text-gold">Coming Soon</span>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {modalOpen ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 px-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coming-soon-title"
          >
            <motion.div
              className="glass-panel relative w-full max-w-lg rounded-md p-8 text-center"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute right-4 top-4 rounded-full border border-white/10 p-2 text-ivory/65 transition hover:border-gold hover:text-gold"
                aria-label="モーダルを閉じる"
              >
                <X className="h-4 w-4" />
              </button>
              <LockKeyhole className="mx-auto mb-5 h-10 w-10 text-gold" />
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Coming Soon</p>
              <h2 id="coming-soon-title" className="mt-4 text-3xl font-semibold text-ivory">事前登録受付予定</h2>
              <p className="mt-5 text-sm leading-8 text-ivory/68">
                兆 Kizashiは現在、正式リリース準備中です。β版の準備が整い次第、順次ご案内予定です。
              </p>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  document.getElementById("coming-soon")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-gold px-6 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Coming Soon セクションへ
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
