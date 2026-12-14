"use client";

import dynamic from "next/dynamic";
import { SectionHeading } from "@/components/ui";
import { regions } from "@/components/home/regions";

const LeafletMap = dynamic(() => import("@/components/home/leaflet-map"), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-muted" />,
});

export function CoverageMap() {
  return (
    <section className="bg-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-5 lg:items-start">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <SectionHeading
            eyebrow="Where we work"
            title="Our coverage across Ghana"
            description="From coastal fishing towns to inland schools, the 4R+ Climate Project is growing region by region. Tap a pin to see what's happening there."
          />
          <div className="flex flex-wrap gap-5 text-sm">
            <span className="flex items-center gap-2">
              <span className="size-3.5 rounded-full bg-primary" aria-hidden="true" /> Active zone
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-ink/40" aria-hidden="true" /> Expanding
            </span>
          </div>
          <ul className="flex flex-col divide-y divide-border rounded-xl bg-background">
            {regions.map((r) => (
              <li key={r.city} className="flex flex-col gap-1 px-5 py-3">
                <p className="flex items-center justify-between gap-3 text-sm font-semibold">
                  {r.city}
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      r.status === "active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {r.status === "active" ? "Active" : "Expanding"}
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">{r.impact}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative z-0 h-[480px] overflow-hidden rounded-xl border border-border lg:col-span-3 lg:h-[680px]">
          <LeafletMap />
        </div>
      </div>
    </section>
  );
}
