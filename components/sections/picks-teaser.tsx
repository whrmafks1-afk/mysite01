import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PICKS_PATH, siteConfig } from "@/site.config";
import { Container } from "@/components/layout/container";

/** 메인 페이지의 '추천템 모음' 안내 카드. 누르면 /picks 페이지로 이동합니다. */
export function PicksTeaser() {
  const { picksTeaser, picks } = siteConfig;

  return (
    <section id="picks" className="scroll-mt-20 py-16 sm:py-20">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-accent via-secondary to-background">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                {picksTeaser.eyebrow}
              </p>
              <h2 className="mt-4 whitespace-pre-line text-3xl font-bold leading-tight tracking-tighter sm:text-4xl">
                {picksTeaser.title}
              </h2>
              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                {picksTeaser.description}
              </p>

              <a
                href={PICKS_PATH}
                className="mt-8 inline-flex h-14 items-center gap-2 rounded-xl bg-primary px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90"
              >
                {picksTeaser.ctaLabel}
                <ArrowRight className="size-5" />
              </a>
            </div>

            <div className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {picksTeaser.previewLabel}
              </p>

              <ul className="mt-4 divide-y divide-border">
                {[...picks.items]
                  .sort((a, b) => a.number - b.number)
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item.number} className="flex items-start gap-3 py-3.5">
                      <span className="inline-flex h-8 min-w-9 shrink-0 items-center justify-center rounded-lg bg-accent px-1.5 text-xs font-bold text-primary">
                        {String(item.number).padStart(2, "0")}번
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold leading-snug tracking-tight">
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{item.tag}</span>
                      </span>
                    </li>
                  ))}
              </ul>

              <p className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary">
                {picksTeaser.countLabel} {picks.items.length}개 · 새 추천템 계속 추가
                <ArrowUpRight className="size-3.5" />
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
