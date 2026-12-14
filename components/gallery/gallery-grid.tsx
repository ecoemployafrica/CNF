"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery, type GalleryCategory } from "@/lib/site";

const filters: ("All" | GalleryCategory)[] = ["All", "Cleanups", "Recycling", "Education", "Tree Planting", "Events"];

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const items = filter === "All" ? gallery : gallery.filter((g) => g.category === filter);

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, step]);

  const active = index !== null ? items[index] : null;

  return (
    <div className="flex flex-col gap-8">
      <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
              filter === f ? "bg-ink text-ink-foreground" : "bg-muted text-foreground hover:bg-border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <li key={item.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => open(i)}
              className="group relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={1200}
                height={i % 3 === 1 ? 1500 : 900}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/3]"
                }`}
              />
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-12 text-ink-foreground">
                <span className="text-xs font-semibold uppercase tracking-widest text-ink-foreground/70">
                  {item.category}
                </span>
                <span className="text-sm font-medium leading-snug">{item.caption}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label={active?.caption ?? "Photo viewer"}
        className="m-auto max-h-none w-full max-w-5xl bg-transparent p-4 backdrop:bg-ink/90"
      >
        {active ? (
          <figure className="flex flex-col gap-4">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-ink">
              <Image src={active.src} alt={active.alt} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 text-ink-foreground">
              <span className="text-sm leading-relaxed">{active.caption}</span>
              <span className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-ink-foreground/20"
                >
                  <ChevronLeft className="size-5" />
                  <span className="sr-only">Previous photo</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-ink-foreground/10 hover:bg-ink-foreground/20"
                >
                  <ChevronRight className="size-5" />
                  <span className="sr-only">Next photo</span>
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex size-11 items-center justify-center rounded-full bg-primary hover:bg-primary/90"
                >
                  <X className="size-5" />
                  <span className="sr-only">Close</span>
                </button>
              </span>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </div>
  );
}
