import { Check } from "lucide-react"
import type { Driver } from "@/lib/f1-data"

export function DriverCard({ driver }: { driver: Driver }) {
  return (
    <article className="flex flex-col border border-border bg-card">
      {/* Header */}
      <div className="flex items-start justify-between gap-2 border-b border-border px-4 pb-3 pt-4">
        <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground">
          {driver.team.toUpperCase()}
        </p>
        <span className="text-2xl font-bold leading-none text-primary">
          {driver.rank}
        </span>
      </div>

      {/* Name */}
      <div className="px-4 pt-3">
        <h3 className="text-balance text-lg font-bold leading-tight">
          {driver.name}
        </h3>
      </div>

      {/* Car number + speed shape */}
      <div className="relative flex items-center justify-between overflow-hidden px-4 py-4">
        <span className="text-5xl font-bold tracking-tight">{driver.carNo}</span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-7 w-9 -skew-x-[20deg] bg-primary" />
          <span className="h-7 w-4 -skew-x-[20deg] bg-primary/50" />
          <span className="h-7 w-1.5 -skew-x-[20deg] bg-primary/30" />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-px border-y border-border bg-border text-xs">
        <Stat label="POINTS" value={String(driver.points)} accent />
        <Stat label="POSITION" value={driver.position} />
        <Stat label="NATION" value={driver.nation} />
        <Stat label="TEAM" value={driver.team} />
      </div>

      {/* Tags */}
      <div className="flex flex-1 flex-col gap-2 px-4 py-4">
        <Tag label={driver.tag1} />
        <Tag label={driver.tag2} />
      </div>

      {/* Signal footer */}
      <div className="border-t border-border bg-secondary px-4 py-2.5">
        <p className="text-[0.6rem] font-semibold tracking-[0.15em] text-muted-foreground">
          SIGNAL / <span className="text-primary">{driver.signal}</span>
        </p>
      </div>
    </article>
  )
}

function Stat({
  label,
  value,
  accent,
}: {
  label: string
  value: string
  accent?: boolean
}) {
  return (
    <div className="bg-card px-4 py-2.5">
      <p className="text-[0.55rem] font-semibold tracking-[0.15em] text-muted-foreground">
        {label}
      </p>
      <p className={`mt-0.5 font-bold ${accent ? "text-primary" : ""}`}>{value}</p>
    </div>
  )
}

function Tag({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-2 text-xs text-muted-foreground">
      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
      <span className="leading-snug">{label}</span>
    </div>
  )
}
