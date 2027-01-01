"use client"

import Image from "next/image"
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useState } from "react"

import { usePaletteOpen } from "@/components/palette-open"
import { CategoryStageCard } from "@/components/stage/category-stage-card"
import { CursorMark, SparkleMark } from "@/components/sticker-deco"
import { Button } from "@/components/ui/button"
import { useNavigate } from "@/hooks/use-navigate"
import { useStageNav, wrapOffset } from "@/hooks/use-stage-nav"
import { categories, linksByCategory } from "@/lib/data/library"
import type { LibraryLink } from "@/lib/data/types"
import { categoryPath } from "@/lib/paths"
import { cn } from "@/lib/utils"

function popularity(link: LibraryLink) {
  return (link.likeCount ?? 0) * 1000 + (link.uv ?? 0) * 10 + (link.pv ?? 0)
}

function popularLinks(links: LibraryLink[], limit: number) {
  return [...links]
    .sort((a, b) => popularity(b) - popularity(a))
    .slice(0, limit)
}

function LogoOrnaments() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
      <span
        className="logo-ornament absolute top-[6%] left-[4%] text-sticker-pink"
        style={{ animationDelay: "0s" }}
      >
        <SparkleMark className="size-3.5" />
      </span>
      <span
        className="logo-ornament absolute -top-1 right-[10%] text-sticker-cyan"
        style={{ animationDelay: "0.45s" }}
      >
        <SparkleMark className="size-4" />
      </span>
      <span
        className="logo-ornament absolute top-[38%] -left-1 size-2 rounded-full border-2 border-white bg-sticker-yellow shadow-[0_0_0_2px_var(--sticker-ink)]"
        style={{ animationDelay: "0.9s" }}
      />
      <span
        className="logo-ornament absolute top-[36%] -right-2 text-sticker-blue"
        style={{ animationDelay: "1.2s" }}
      >
        <SparkleMark className="size-3" />
      </span>
      <span
        className="logo-ornament absolute right-[18%] bottom-[16%]"
        style={{ animationDelay: "1.7s" }}
      >
        <CursorMark className="size-7 max-md:size-5" />
      </span>
      <span
        className="logo-ornament absolute bottom-[20%] left-[10%] text-sticker-cyan"
        style={{ animationDelay: "2.1s" }}
      >
        <SparkleMark className="size-2.5" />
      </span>
      <span
        className="logo-ornament absolute top-[14%] right-[28%] size-1.5 rounded-full border-2 border-white bg-sticker-pink"
        style={{ animationDelay: "0.25s" }}
      />
    </div>
  )
}

export function CategoryStage() {
  const paletteOpen = usePaletteOpen()
  const navigate = useNavigate()
  const [index, setIndex] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  const { stageRef, shiftRef, step } = useStageNav({
    count: categories.length,
    index,
    setIndex,
    enabled: !paletteOpen,
    onEnter: () => {
      const slug = categories[index]?.slug
      if (slug) {
        navigate(categoryPath(slug))
      }
    },
  })

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReducedMotion(mq.matches)
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])

  return (
    <section
      ref={stageRef}
      className="relative flex h-svh touch-none flex-col overflow-hidden overscroll-none [perspective:1800px]"
    >
      <div className="relative z-10 mx-auto w-full shrink-0 px-5 pt-14 pb-1 text-center sm:px-6 sm:pt-16 md:pt-20 md:pb-2">
        <div className="relative mx-auto w-[min(17.5rem,68vw)] sm:w-[min(28rem,78vw)] md:w-[min(32rem,68vw)]">
          <Image
            src="/iuestc-byte-lib.png"
            alt="iUESTC Byte Lib"
            width={1280}
            height={580}
            priority
            unoptimized
            className="relative h-auto w-full drop-shadow-[6px_8px_0_rgba(255,90,165,0.28)] select-none"
          />
          <LogoOrnaments />
        </div>
        <h1 className="mx-auto mt-2 font-heading text-sm font-semibold tracking-[0.14em] text-foreground uppercase sm:mt-3 sm:text-base">
          <span className="relative inline-block px-1">
            <span
              aria-hidden
              className="absolute inset-x-[-0.18em] top-[0.46em] h-[0.58em] -rotate-[1.4deg] rounded-[1px] bg-sticker-yellow"
            />
            <span className="relative">UESTC Byte Lib</span>
          </span>
          <span className="mt-1.5 block font-sans text-xs font-medium tracking-normal text-foreground/70 normal-case sm:mt-2 sm:text-sm">
            成电人的电子图书馆
          </span>
        </h1>
      </div>

      <div
        ref={shiftRef}
        className={cn(
          "relative min-h-0 flex-1 overflow-hidden [container-type:size] [transform-style:preserve-3d]",
          // Use cqh (not %) so height math stays consistent across layout properties.
          "[--card-w:min(380px,78vw)] [--card-top:0.75rem] [--card-bottom:4.75rem]",
          "[--card-h:min(420px,calc(100cqh-var(--card-top)-var(--card-bottom)))]",
          // Desktop keeps the original tall card; slight footer overlay matches prior art.
          "md:[--card-w:380px] md:[--card-top:3.25rem] md:[--card-bottom:2.5rem]",
          "max-[900px]:[--card-w:min(380px,78vw)]"
        )}
      >
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          {categories.map((category, i) => {
            const all = linksByCategory[category.slug] ?? []
            const preview = popularLinks(all, 4)
            const offset = wrapOffset(i, index, categories.length)
            return (
              <CategoryStageCard
                key={category.slug}
                category={category}
                offset={offset}
                active={offset === 0}
                onActivate={() => setIndex(i)}
                previewLinks={preview}
                totalCount={all.length}
                reducedMotion={reducedMotion}
              />
            )
          })}
        </div>

        <div
          data-stage-chrome=""
          className="pointer-events-none absolute inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-center gap-2 px-4 pb-11 md:hidden"
        >
          <Button
            type="button"
            variant="secondary"
            size="icon-lg"
            aria-label="上一个学院"
            className="pointer-events-auto size-11"
            onClick={() => step(-1)}
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2.2} />
          </Button>

          <div
            aria-live="polite"
            className="pointer-events-none flex min-h-11 min-w-[5.5rem] items-center justify-center rounded-full border-2 border-white bg-card/90 px-3 shadow-[0_0_0_2px_var(--sticker-ink)] backdrop-blur-sm"
          >
            <span className="font-heading text-sm font-semibold tabular-nums text-foreground">
              <span className="font-mono text-sticker-pink">{index + 1}</span>
              <span className="text-foreground/35"> / {categories.length}</span>
            </span>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="icon-lg"
            aria-label="下一个学院"
            className="pointer-events-auto size-11"
            onClick={() => step(1)}
          >
            <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2.2} />
          </Button>
        </div>
      </div>
    </section>
  )
}
