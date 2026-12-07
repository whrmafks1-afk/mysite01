"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { siteConfig } from "@/site.config";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

/** 주소가 http(s)로 시작하면 바깥 사이트 링크로 봅니다. (새 탭에서 열기) */
const isExternal = (href: string) => /^https?:\/\//.test(href);

/** 상단 메뉴. 메뉴 항목은 site.config.ts 의 nav 에서 바꿉니다. 모바일에서는 햄버거 버튼으로 열림. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonExternal = isExternal(siteConfig.navButton.href);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" aria-label={siteConfig.name}>
          <Logo />
        </Link>

        {/* 데스크톱 메뉴 */}
        <nav className="hidden items-center gap-7 lg:flex lg:gap-9">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={isExternal(item.href) ? "_blank" : undefined}
              rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
              className="text-base font-semibold text-foreground transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.navButton.href}
            target={buttonExternal ? "_blank" : undefined}
            rel={buttonExternal ? "noopener noreferrer" : undefined}
            className="inline-flex h-12 items-center gap-1.5 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {siteConfig.navButton.label}
            <ArrowUpRight className="size-4" />
          </a>
        </nav>

        {/* 모바일 메뉴 버튼 */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full lg:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* 모바일 메뉴 펼침 */}
      <nav className={cn("border-t border-border/60 lg:hidden", open ? "block" : "hidden")}>
        <Container className="flex flex-col py-2">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={isExternal(item.href) ? "_blank" : undefined}
              rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between py-3 text-base font-medium text-foreground hover:text-primary"
            >
              {item.label}
              {isExternal(item.href) && <ArrowUpRight className="size-4 text-muted-foreground" />}
            </a>
          ))}
          <a
            href={siteConfig.navButton.href}
            target={buttonExternal ? "_blank" : undefined}
            rel={buttonExternal ? "noopener noreferrer" : undefined}
            onClick={() => setOpen(false)}
            className="mt-1 mb-2 inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground"
          >
            {siteConfig.navButton.label}
            <ArrowUpRight className="size-4" />
          </a>
        </Container>
      </nav>
    </header>
  );
}
