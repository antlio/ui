import { Metadata } from "next"
import {
  BrainCircuitIcon,
  CirclePlusIcon,
  PanelLeftIcon,
  RefreshCcwIcon,
  ShapesIcon,
  SlidersVerticalIcon,
  UploadIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"

const title = "Bud Figma"
const description = "A Figma-matched Bud canvas layout."

const sidebarItems = [
  { label: "Overview", icon: PanelLeftIcon },
  { label: "New", icon: CirclePlusIcon },
  { label: "Upload", icon: UploadIcon },
  { label: "Shapes", icon: ShapesIcon },
  { label: "Refresh", icon: RefreshCcwIcon },
  { label: "Agent", icon: BrainCircuitIcon },
]

export const dynamic = "force-static"
export const revalidate = false

export const metadata: Metadata = {
  title,
  description,
}

export default function BudFigmaPage() {
  return (
    <main className="min-h-svh bg-white p-2 text-slate-500">
      <section
        aria-label="Bud Figma canvas"
        className="relative min-h-[calc(100svh-1rem)] overflow-hidden bg-white"
      >
        <aside
          aria-label="Bud toolbar"
          className="absolute inset-y-0 left-0 flex w-12 rounded-[24px] border-2 border-[#f7f7f7] p-1"
        >
          <div className="flex min-h-full w-full flex-col overflow-hidden rounded-[21px] bg-[#fcfcfc]">
            <nav
              aria-label="Primary tools"
              className="flex flex-1 flex-col items-center gap-4 rounded-b-[24px] bg-[#f7f7f7] pt-3"
            >
              {sidebarItems.map((item, index) => (
                <ToolbarButton
                  key={item.label}
                  label={item.label}
                  className={cn(index === 0 && "mb-9")}
                >
                  <item.icon aria-hidden className="size-4" strokeWidth={2} />
                </ToolbarButton>
              ))}
            </nav>
            <div className="flex h-10 items-center justify-center bg-[#fcfcfc]">
              <ToolbarButton label="Settings">
                <SlidersVerticalIcon
                  aria-hidden
                  className="size-3.5"
                  strokeWidth={2}
                />
              </ToolbarButton>
            </div>
          </div>
        </aside>

        <div className="flex min-h-[calc(100svh-1rem)] items-end justify-center px-16 pb-2">
          <p className="text-center text-xs leading-[1.2] font-medium text-[#6f7788]">
            <span className="text-[#9aa1ae]">Text </span>949 404 9133
          </p>
        </div>
      </section>
    </main>
  )
}

function ToolbarButton({
  label,
  className,
  children,
}: {
  label: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <button
      aria-label={label}
      className={cn(
        "flex size-6 items-center justify-center rounded-full text-[#5f6368] transition-colors hover:bg-white hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:outline-none",
        className
      )}
      type="button"
    >
      {children}
    </button>
  )
}
