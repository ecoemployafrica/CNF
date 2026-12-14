import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { donateUrl, impact } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <Image
        src="/images/hero-cleanup.png"
        alt="CorpNation Foundation volunteers collecting plastic on a Ghanaian beach"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" aria-hidden="true" />

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-16 pt-24 md:pb-24 md:pt-36">
        <div className="rise">
          <Eyebrow light>Caring for Society</Eyebrow>
        </div>
        <h1 className="rise max-w-3xl font-heading text-4xl font-extrabold leading-[1.05] text-balance [animation-delay:80ms] sm:text-6xl lg:text-7xl">
          Turning Ghana&apos;s plastic into a cleaner, fairer future.
        </h1>
        <p className="rise max-w-xl text-lg leading-relaxed text-ink-foreground/80 text-pretty [animation-delay:160ms]">
          Through the 4R+ Climate Project we reduce, reuse, recycle and recover plastic waste with communities, schools
          and businesses, and put income back into the hands of the people doing the work.
        </p>
        <div className="rise flex flex-wrap gap-3 [animation-delay:240ms]">
          <ButtonLink href={donateUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 text-base">
            Donate Now
          </ButtonLink>
          <ButtonLink href="/get-involved#volunteer" variant="ghost-light" className="px-8 py-4 text-base">
            Join Our Cause <ArrowRight className="size-4" />
          </ButtonLink>
        </div>

        <dl className="rise mt-10 grid gap-px overflow-hidden rounded-xl bg-ink-foreground/15 [animation-delay:320ms] sm:grid-cols-3">
          {impact.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 bg-ink/80 p-6 backdrop-blur">
              <dt className="order-2 text-sm leading-relaxed text-ink-foreground/70">{s.label}</dt>
              <dd className="order-1 font-heading text-3xl font-extrabold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
