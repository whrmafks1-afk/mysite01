import {
  ArrowUpRight,
  Coffee,
  Droplets,
  Flower2,
  Moon,
  Sprout,
  TreeDeciduous,
  Waves,
  Wind,
} from "lucide-react";

import { HEALING_VILLAGE_URL, siteConfig } from "@/site.config";
import { Container } from "@/components/layout/container";

/** 마을 장소별 아이콘 (site.config.ts 의 healing.spots key 와 이름이 같아야 합니다) */
const SPOT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  flower: Flower2,
  pond: Waves,
  bridge: Moon,
  tea: Coffee,
  pavilion: Wind,
  garden: Sprout,
  wish: TreeDeciduous,
  waterfall: Droplets,
};

/** 🌸 금란지교 힐링마을 안내. 버튼을 누르면 3D 힐링 메타버스가 새 탭에서 열립니다. */
export function Healing() {
  const { healing } = siteConfig;

  return (
    <section id="healing" className="scroll-mt-20 py-6 sm:py-10">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-primary/15 bg-gradient-to-br from-accent via-secondary to-background">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
                {healing.eyebrow}
              </p>
              <h2 className="mt-4 whitespace-pre-line text-3xl font-bold leading-tight tracking-tighter sm:text-5xl">
                {healing.title}
              </h2>
              <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground sm:text-lg">
                {healing.description}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={HEALING_VILLAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-16 items-center gap-2 rounded-xl bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-opacity hover:opacity-90"
                >
                  {healing.ctaLabel}
                  <ArrowUpRight className="size-5" />
                </a>
                <span className="inline-flex h-11 items-center rounded-full border border-primary/20 bg-background/70 px-5 text-sm font-semibold text-primary">
                  {healing.badge}
                </span>
              </div>
            </div>

            <div className="rounded-3xl border bg-card p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {healing.spotsLabel}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
                {healing.spots.map((spot) => {
                  const Icon = SPOT_ICONS[spot.key] ?? Flower2;
                  return (
                    <li key={spot.name} className="flex min-w-0 items-center gap-2.5">
                      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                        <Icon className="size-4" />
                      </span>
                      <span className="truncate text-sm font-bold tracking-tight">{spot.name}</span>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
                {healing.howto}
              </p>
            </div>
          </div>

          <p className="border-t border-primary/10 bg-background/60 px-8 py-4 text-xs leading-relaxed text-muted-foreground sm:px-12">
            {healing.note}
          </p>
        </div>
      </Container>
    </section>
  );
}
