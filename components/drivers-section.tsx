import { Gauge } from "lucide-react"
import { drivers } from "@/lib/f1-data"
import { DriverCard } from "@/components/driver-card"

export function DriversSection() {
  return (
    <section id="drivers" className="mx-auto max-w-6xl px-5 pb-16">
      <div className="flex items-center gap-2">
        <span className="inline-block h-3 w-3 bg-primary" />
        <p className="text-[0.7rem] font-semibold tracking-[0.25em] text-muted-foreground">
          ALL 20 DRIVERS
        </p>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          World championship cards
        </h2>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          Positions and points come from the public current standings feed when
          available. Fastest lap entries use curated career/season-style notes where
          the standings API does not provide exact current-race data.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {drivers.map((driver) => (
          <DriverCard key={driver.rank} driver={driver} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-primary px-6 py-3 text-xs font-bold tracking-widest text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Gauge className="h-4 w-4" />
          KNOW MORE ABT F1
        </button>
      </div>
    </section>
  )
}
