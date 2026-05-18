import Link from "next/link";

type LegalSection = {
  title: string;
  body: string[];
};

type LegalPageProps = {
  title: string;
  lead: string;
  sections: LegalSection[];
};

export function LegalPage({ title, lead, sections }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-ink text-ivory">
      <header className="border-b border-white/10 bg-black/75">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="index.html" className="flex items-center gap-3" aria-label="兆 Kizashi トップへ">
            <span className="font-brush text-4xl gold-text">兆</span>
            <span className="font-luxury text-2xl text-gold-soft">Kizashi</span>
          </Link>
          <Link
            href="index.html"
            className="rounded-sm border border-gold/40 px-4 py-2 text-xs font-semibold text-gold transition hover:bg-gold hover:text-black"
          >
            トップへ戻る
          </Link>
        </div>
      </header>
      <section className="washi-surface px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-gold">Legal</p>
          <h1 className="text-3xl font-semibold leading-tight md:text-5xl">{title}</h1>
          <p className="mt-6 max-w-3xl text-sm leading-8 text-ivory/68">{lead}</p>
        </div>
      </section>
      <section className="px-5 py-14">
        <div className="mx-auto max-w-5xl space-y-8">
          {sections.map((section) => (
            <article key={section.title} className="glass-panel rounded-md p-6">
              <h2 className="text-xl font-semibold text-gold-soft">{section.title}</h2>
              <div className="mt-4 space-y-3 text-sm leading-8 text-ivory/70">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/8 bg-black px-5 py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-ivory/50">
          <p>兆 Kizashi / Coming Soon</p>
          <div className="flex gap-5">
            <Link href="terms.html" className="hover:text-gold">利用規約</Link>
            <Link href="privacy.html" className="hover:text-gold">プライバシーポリシー</Link>
            <Link href="tokushoho.html" className="hover:text-gold">特定商取引法表記</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
