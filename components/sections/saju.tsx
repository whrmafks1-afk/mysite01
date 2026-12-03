import { ArrowUpRight } from "lucide-react";

import { SAJU_PATH, siteConfig } from "@/site.config";
import { Container } from "@/components/layout/container";

/** 무료 사주 운세 안내. 버튼을 누르면 /saju (public/saju/index.html) 페이지가 열립니다. */
export function Saju() {
  const { saju } = siteConfig;

  return (
    <section id="saju" className="scroll-mt-20 py-24 sm:py-32">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-accent via-secondary to-background">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                {saju.eyebrow}
              </p>
              <h2 className="mt-4 whitespace-pre-line text-3xl font-bold leading-tight tracking-tighter sm:text-5xl">
                {saju.title}
              </h2>
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                {saju.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={SAJU_PATH}
                  className="inline-flex h-16 items-center gap-2 rounded-xl bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90"
                >
                  {saju.ctaLabel}
                  <ArrowUpRight className="size-5" />
                </a>
                <span className="inline-flex h-11 items-center rounded-full border border-primary/20 bg-background/70 px-5 text-sm font-semibold text-primary">
                  {saju.badge}
                </span>
              </div>
            </div>

            <ul className="space-y-3">
              {saju.points.map((point, i) => (
                <li
                  key={point.title}
                  className="flex items-start gap-4 rounded-2xl border bg-card p-5 sm:p-6"
                >
                  <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent text-sm font-bold text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-base font-bold tracking-tight">{point.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {point.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="border-t border-primary/10 bg-background/60 px-8 py-4 text-xs leading-relaxed text-muted-foreground sm:px-12">
            {saju.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
