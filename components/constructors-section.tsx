import { BarChart3, Database } from "lucide-react"
import { constructors } from "@/lib/f1-data"

export function ConstructorsSection() {
  return (
    <section id="teams" className="mx-auto max-w-6xl px-5 pb-16">
      <div className="grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-[1.4fr_1fr]">
        {/* Standings list */}
        <div className="bg-card p-6">
          <div className="flex items-center gap-2 border-b border-border pb-4">
            <BarChart3 className="h-4 w-4 text-primary" />
            <p className="text-[0.7rem] font-semibold tracking-[0.25em] text-muted-foreground">
              CONSTRUCTOR STANDINGS
            </p>
          </div>
          <ul className="mt-2 divide-y divide-border">
            {constructors.map((c, i) => (
              <li key={c.team} className="flex items-center gap-4 py-3">
                <span className="w-6 text-sm font-bold text-primary">
                  {i + 1}
                </span>
                <span className="flex-1 font-semibold">{c.team}</span>
                <span className="text-sm">
                  <span className="font-bold">{c.points}</span>
                  <span className="text-muted-foreground"> pts</span>
                </span>
                <span className="w-16 text-right text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">{c.wins}</span> wins
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* More data panel */}
        <div className="flex flex-col justify-between bg-primary p-6 text-primary-foreground">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <p className="text-[0.7rem] font-semibold tracking-[0.25em]">MORE DATA</p>
          </div>
          <p className="mt-8 text-balance text-2xl font-bold leading-snug">
            Live-requested standings plus curated racing context: telemetry tags,
            fastest-lap notes, and achievements complete the driver cards.
          </p>
        </div>
      </div>
    </section>
  )
}
