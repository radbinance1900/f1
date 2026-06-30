import { Flag, Timer } from "lucide-react"
import { podium } from "@/lib/f1-data"

export function PodiumSection() {
  return (
    <section id="podium" className="mx-auto max-w-6xl px-5 py-16">
      <div className="flex items-center gap-2">
        <span className="inline-block h-3 w-3 bg-primary" />
        <p className="text-[0.7rem] font-semibold tracking-[0.25em] text-muted-foreground">
          RACE CONTROL BOARD
        </p>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Austrian Grand Prix podium
        </h2>
        <div>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
            Driver, constructor, and recent race podium data is requested from
            Jolpica&apos;s Ergast-compatible public API. This is a current standings
            snapshot, not a live FIA timing feed.
          </p>
          <p className="mt-3 text-[0.7rem] font-semibold tracking-[0.15em] text-primary">
            Source: Jolpica Ergast-compatible current 2026 standings
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
        {podium.map((p) => (
          <article key={p.pos} className="bg-card p-6">
            <p className="text-3xl font-bold text-primary">{p.pos}</p>
            <h3 className="mt-4 text-xl font-bold tracking-tight">{p.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.team}</p>
            <div className="mt-5 inline-flex items-center gap-2 border border-border bg-secondary px-3 py-1.5 text-[0.7rem] font-bold tracking-widest">
              {p.gap === "WINNER" ? (
                <Flag className="h-3.5 w-3.5 text-primary" />
              ) : (
                <Timer className="h-3.5 w-3.5 text-primary" />
              )}
              {p.gap}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
