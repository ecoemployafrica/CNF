import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Eyebrow } from "@/components/ui";
import { CtaBand } from "@/components/home/sections";
import { CoverageMap } from "@/components/home/coverage-map";
import { initiatives } from "@/lib/initiatives";

export const metadata: Metadata = {
  title: "Initiatives",
  description: "Plastic recovery, cleanups, school environmental clubs and tree growing: the programmes of the 4R+ Climate Project.",
};

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        eyebrow="Initiatives"
        title="The programmes behind the 4R+ Climate Project"
        description="Each initiative tackles plastic and climate change from a different angle, and they work best together."
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-5 py-20 md:gap-28 md:py-28">
        {initiatives.map((item, i) => (
          <section
            key={item.slug}
            id={item.slug}
            className="grid scroll-mt-28 gap-10 lg:grid-cols-2 lg:items-center"
          >
            <Image
              src={item.image}
              alt={item.alt}
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`aspect-[4/3] w-full rounded-xl object-cover ${i % 2 ? "lg:order-2" : ""}`}
            />
            <div className="flex flex-col gap-5">
              <Eyebrow>4R+ Climate Project</Eyebrow>
              <h2 className="font-heading text-3xl font-bold text-balance md:text-4xl">{item.title}</h2>
              <p className="text-lg leading-relaxed">{item.summary}</p>
              <p className="leading-relaxed text-muted-foreground">{item.detail}</p>
            </div>
          </section>
        ))}
      </div>
      <CoverageMap />
      <CtaBand />
    </>
  );
}
