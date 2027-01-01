"use client"

import { useAboutDialog } from "@/components/about-dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type SiteFooterProps = {
  overlay?: boolean
}

export function SiteFooter({ overlay = false }: SiteFooterProps) {
  const { setOpen } = useAboutDialog()

  return (
    <footer
      className={cn(
        "px-6 py-3 text-center font-heading text-xs font-semibold tracking-[0.04em] text-foreground/70 sm:py-4",
        overlay
          ? "pointer-events-none fixed inset-x-0 bottom-0 z-40 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
          : "mt-auto"
      )}
    >
      <div className="pointer-events-auto inline-flex items-center gap-3 max-sm:min-h-11">
        <Tooltip>
          <TooltipTrigger
            delay={200}
            render={
              <button
                type="button"
                className="inline-flex items-center tracking-[0.04em] text-foreground/55 transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring max-sm:min-h-11"
                onClick={() => setOpen(true)}
              />
            }
          >
            © 2023 UESTC Byte Lib.
          </TooltipTrigger>
          <TooltipContent side="top" className="max-sm:hidden">
            关于我们
          </TooltipContent>
        </Tooltip>
      </div>
    </footer>
  )
}
