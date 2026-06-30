import { ArrowRight, Hash } from "lucide-react"
import { championshipLeader } from "@/lib/f1-data"

export function Hero() {
  return (
    <header className="relative overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-f1.png"
          alt="Cinematic red and black formula race car on a night circuit"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-6">
        {/* Nav */}
        <nav className="flex items-center justify-between gap-4 border-b border-border/60 pb-5">
          <div className="flex items-center gap-2">
            <span className="inline-block h-4 w-7 -skew-x-12 bg-primary" />
            <span className="text-sm font-bold tracking-[0.2em]">GRIDPULSE F1</span>
          </div>
          <div className="flex items-center gap-6 text-xs font-semibold tracking-widest text-muted-foreground">
            <a href="#podium" className="transition-colors hover:text-foreground">
              PODIUM
            </a>
            <a href="#drivers" className="transition-colors hover:text-foreground">
              DRIVERS
            </a>
            <a href="#teams" className="transition-colors hover:text-foreground">
              TEAMS
            </a>
          </div>
        </nav>

        <div className="grid gap-10 pt-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="text-[0.7rem] font-semibold tracking-[0.25em] text-primary">
              JOLPICA ERGAST-COMPATIBLE CURRENT 2026 STANDINGS / NOT LIVE TIMING
            </p>
            <h1 className="mt-5 text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Formula 1 driver standings in{" "}
              <span className="text-primary">racing red.</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              Current standings are fetched from a public Ergast-compatible API when
              available. Career fastest-lap notes and greatest achievements remain
              curated enrichments where public standings data does not include them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#drivers"
                className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-xs font-bold tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
              >
                VIEW DRIVER CARDS
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#podium"
                className="inline-flex items-center gap-2 border border-border bg-card/60 px-5 py-3 text-xs font-bold tracking-widest text-foreground backdrop-blur transition-colors hover:bg-card"
              >
                CURRENT PODIUM
              </a>
            </div>
          </div>

          {/* Leader panel */}
          <div className="grid grid-cols-2 gap-px overflow-hidden border border-border bg-border">
            <div className="col-span-2 flex items-center gap-2 bg-card px-4 py-3">
              <span className="inline-block h-3 w-3 bg-primary" />
              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground">
                CHAMPIONSHIP LEADER
              </p>
            </div>
            <div className="col-span-2 bg-card px-4 pb-4">
              <p className="text-2xl font-bold tracking-tight">{championshipLeader.name}</p>
            </div>
            <div className="bg-card px-4 py-3">
              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground">
                POINTS
              </p>
              <p className="mt-1 flex items-baseline gap-1 text-3xl font-bold">
                <Hash className="h-4 w-4 text-primary" />
                {championshipLeader.points}
              </p>
            </div>
            <div className="bg-card px-4 py-3">
              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-muted-foreground">
                UPDATED
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {championshipLeader.updated}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
