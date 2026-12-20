import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Droplets,
  Flame,
  Hand,
  Info,
  Laptop,
  ShoppingBag,
} from "lucide-react";

import { siteConfig, type PickItem } from "@/site.config";
import { Container } from "@/components/layout/container";

/* 상품 종류에 따라 오른쪽 박스 위쪽에 놓는 아이콘 */
const pickIcons = { laptop: Laptop, droplets: Droplets, flame: Flame, hand: Hand };

/* 고정 상품 번호를 두 자리로 — 1 → "01" */
const pickNo = (number: number) => String(number).padStart(2, "0");

/* 추천템 카드. 왼쪽에는 설명, 오른쪽에는 상품 사진과 최저가 링크 버튼을 둡니다.
   사진(image)이 없는 상품은 사진 칸 없이 예전과 같은 모양으로 나옵니다. */
function PickCard({ item }: { item: PickItem }) {
  const Icon = pickIcons[item.icon ?? "laptop"];

  return (
    <article
      id={`pick-${pickNo(item.number)}`}
      className="scroll-mt-28 overflow-hidden rounded-[2rem] border bg-card"
    >
      <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full bg-primary px-4 py-1.5 text-lg font-extrabold leading-none tracking-tight text-primary-foreground">
              {pickNo(item.number)}번
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              {item.tag}
            </span>
          </div>

          <h2 className="mt-5 text-balance text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            {item.title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">{item.summary}</p>

          <ul className="mt-6 space-y-2.5">
            {item.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.5} />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          {item.image ? (
            <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={900}
                height={900}
                sizes="(max-width: 1024px) 90vw, 380px"
                className="h-auto w-full object-contain"
              />
            </div>
          ) : null}

          <div className="flex flex-col justify-center gap-4 rounded-3xl bg-secondary p-6 sm:p-8">
            <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
              <Icon className="size-6" strokeWidth={1.75} />
            </span>
            <p className="text-sm font-semibold text-foreground">
              {item.storeLabel ?? "네이버 쇼핑 최저가 링크"}
            </p>

            {item.price ? (
              <div>
                <p className="text-3xl font-bold tracking-tight text-foreground">{item.price}</p>
                {item.priceNote ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.priceNote}</p>
                ) : null}
              </div>
            ) : null}

            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90 sm:text-base"
            >
              <ShoppingBag className="size-4 shrink-0" strokeWidth={2} />
              {item.ctaLabel}
              <ArrowUpRight className="size-4" />
            </a>

            {item.blogHref ? (
              <a
                href={item.blogHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                {item.blogLabel ?? "사용기 글 보기"}
                <ArrowUpRight className="size-4" />
              </a>
            ) : null}

            <p className="text-xs leading-relaxed text-muted-foreground">
              누르면 새 탭에서 판매처가 열립니다.
            </p>
          </div>
        </div>
      </div>

      {/* 제휴 프로그램별 대가성 문구 — 카드마다 한 번 더 분명하게 적습니다. */}
      {item.disclosure ? (
        <p className="border-t border-border bg-secondary/40 px-7 py-4 text-xs leading-relaxed text-muted-foreground sm:px-10">
          {item.disclosure}
        </p>
      ) : null}
    </article>
  );
}

/** 추천템 모음 페이지. 인스타·유튜브·틱톡 프로필 링크 하나로 모든 추천 상품에 닿게 하는 페이지입니다. */
export function PicksPage() {
  const { picks } = siteConfig;
  /* 고정 번호 순서로 보여 줍니다 — 새 상품을 추가해도 기존 번호는 그대로입니다. */
  const items = [...picks.items].sort((a, b) => a.number - b.number);

  return (
    <>
      {/* 맨 위: 페이지 제목과 공정위·제휴 프로그램 대가성 문구 */}
      <section className="border-b border-border bg-gradient-to-b from-secondary to-background pt-16 pb-12 sm:pt-24 sm:pb-16">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                {picks.eyebrow}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tighter sm:text-6xl">
                {picks.title}
              </h1>
              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                {picks.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {picks.badges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex h-10 items-center rounded-full border border-primary/20 bg-background/70 px-4 text-sm font-semibold text-primary"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div
            role="note"
            className="mt-10 flex items-start gap-3 rounded-2xl border border-primary/25 bg-card px-5 py-4 sm:px-6"
          >
            <Info className="mt-0.5 size-5 shrink-0 text-primary" strokeWidth={2} />
            <ul className="space-y-2 text-sm font-medium leading-relaxed text-foreground">
              {picks.disclosures.map((item) => (
                <li key={item.label}>
                  <span className="mr-2 inline-flex items-center rounded-md bg-accent px-2 py-0.5 text-[11px] font-bold text-primary">
                    {item.label}
                  </span>
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 추천템 카드 + 함께 보기 */}
      <section className="py-16 sm:py-20">
        <Container>
          {/* 빠른 번호 목록 — 영상에서 소개한 번호를 누르면 해당 상품으로 바로 이동합니다. */}
          <nav
            aria-label="추천템 번호 빠른 찾기"
            className="mb-8 rounded-[1.75rem] border border-primary/15 bg-card p-6 sm:p-7"
          >
            <p className="text-base font-bold tracking-tight text-foreground">추천템 번호 빠른 찾기</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{picks.numberGuide}</p>
            <ul className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 sm:grid-cols-4">
              {items.map((item) => (
                <li key={item.number}>
                  <a
                    href={`#pick-${pickNo(item.number)}`}
                    className="flex h-full items-center gap-2.5 rounded-xl border border-border bg-secondary/60 px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <span className="inline-flex shrink-0 items-center justify-center rounded-lg bg-primary px-2.5 py-1.5 text-sm font-extrabold leading-none text-primary-foreground">
                      {pickNo(item.number)}번
                    </span>
                    <span className="min-w-0 leading-snug">{item.shortTitle ?? item.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-8">
            <div className="flex flex-col gap-6">
              {items.map((item) => (
                <PickCard key={item.number} item={item} />
              ))}

              <p className="rounded-2xl border border-border bg-secondary/60 px-6 py-5 text-sm leading-relaxed text-muted-foreground">
                {picks.itemsNote}
              </p>
            </div>

            <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
              <div className="rounded-[1.75rem] bg-foreground p-7 text-background sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-highlight">
                  {picks.together.title}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-background/70">
                  {picks.together.description}
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  {picks.together.links.map((link, i) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={
                        i === 0
                          ? "inline-flex h-14 items-center justify-between gap-2 rounded-xl bg-background px-5 text-sm font-bold text-foreground transition-opacity hover:opacity-90"
                          : "inline-flex h-14 items-center justify-between gap-2 rounded-xl border border-background/25 px-5 text-sm font-semibold text-background transition-colors hover:border-background/50"
                      }
                    >
                      {link.label}
                      <ArrowUpRight className="size-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-dashed border-primary/25 bg-accent/40 p-7 sm:p-8">
                <p className="text-base font-bold tracking-tight">{picks.more.title}</p>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  {picks.more.description}
                </p>
                <a
                  href={picks.more.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {picks.more.ctaLabel}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-10">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary"
            >
              금란지교 홈으로
              <ArrowLeft className="size-4" />
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
