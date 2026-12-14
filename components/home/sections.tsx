import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { VideoEmbed } from "@/components/video-embed";
import { initiatives } from "@/lib/initiatives";
import { documentary, donateUrl, gallery } from "@/lib/site";

export function AboutSnippet() {
  return (
    <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
      <div className="relative">
        <Image
          src="/images/volunteers.png"
          alt="CorpNation Foundation volunteers holding bags of collected plastic"
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
        <div className="absolute -bottom-6 right-6 max-w-56 rounded-xl bg-primary p-5 text-primary-foreground shadow-xl">
          <p className="font-heading text-sm font-bold leading-snug">Reduce. Reuse. Recycle. Recover.</p>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="Who we are"
          title="An environmental NGO built around communities"
          description="CorpNation Foundation is the social impact arm of CorpNation Holdings. We work with residents, schools and businesses to tackle plastic pollution and climate change in Ghana, while creating income for the people at the heart of the work."
        />
        <ButtonLink href="/about" variant="outline" className="self-start">
          Read Our Story <ArrowRight className="size-4" />
        </ButtonLink>
      </div>
    </section>
  );
}

export function InitiativesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Our initiatives"
          title="The 4R+ Climate Project in action"
          description="Four programmes, one goal: keep plastic out of our environment and build a culture of climate action."
        />
        <ButtonLink href="/initiatives" variant="outline" className="self-start md:self-auto">
          All Initiatives
        </ButtonLink>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2">
        {initiatives.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/initiatives#${item.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-heading text-xl font-bold">{item.title}</h3>
                <p className="flex-1 leading-relaxed text-muted-foreground">{item.summary}</p>
                <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function VideoSection() {
  return (
    <section id="video" className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:py-28 lg:grid-cols-5 lg:items-center">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <SectionHeading
            light
            eyebrow="Watch the documentary"
            title="Inside the 4R+ Climate Project"
            description="See how host communities segregate plastic, how our partners collect and recycle it, and how schools are building a culture of sustainability."
          />
          <a
            href={documentary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 self-start text-sm font-semibold text-ink-foreground/80 underline-offset-4 hover:text-ink-foreground hover:underline"
          >
            Watch on YouTube <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="lg:col-span-3">
          <VideoEmbed id={documentary.id} start={documentary.start} title={documentary.title} />
        </div>
      </div>
    </section>
  );
}

export function GalleryPreview() {
  const picks = gallery.slice(1, 6);
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading eyebrow="Gallery" title="Moments from the field" />
        <ButtonLink href="/gallery" variant="outline" className="self-start md:self-auto">
          View Full Gallery
        </ButtonLink>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2">
        {picks.map((p, i) => (
          <Link
            key={p.src}
            href="/gallery"
            className={`group relative overflow-hidden rounded-xl ${
              i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
            }`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}

export function YagaHighlight() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
      <div className="grid overflow-hidden rounded-xl bg-ink text-ink-foreground lg:grid-cols-2">
        <div className="relative min-h-72">
          <Image
            src="/images/yaga-rave.png"
            alt="Crowd at a Yaga Rave night event"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-5 p-8 md:p-12">
          <Eyebrow light>Event arm</Eyebrow>
          <h2 className="font-heading text-3xl font-bold text-balance md:text-4xl">Yaga Rave</h2>
          <p className="leading-relaxed text-ink-foreground/75">
            Yaga Rave is our events brand. It brings young people together through music and culture, and every event
            raises awareness and funds for the foundation&apos;s environmental work.
          </p>
          <ButtonLink href="/yaga-rave" variant="light" className="self-start">
            Explore Yaga Rave <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

const partners = ["Trash World Consult", "Eco Employ Africa", "CorpNation Holdings", "Partner Schools", "Host Communities"];

export function Partners() {
  return (
    <section aria-labelledby="partners-heading" className="border-y border-border py-12">
      <h2 id="partners-heading" className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        Working with our partners
      </h2>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <ul className="marquee flex w-max gap-16">
          {[...partners, ...partners].map((p, i) => (
            <li
              key={`${p}-${i}`}
              aria-hidden={i >= partners.length}
              className="whitespace-nowrap font-heading text-xl font-bold text-foreground/40"
            >
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const endorsements = [
  {
    quote:
      "Since the environmental club started, our students lead the cleanups themselves. The change in attitude toward waste is visible across the school.",
    who: "Headteacher",
    org: "Partner school, Greater Accra",
  },
  {
    quote:
      "Segregating our plastic used to feel like extra work. Now it brings money into the household and our gutters are no longer choked.",
    who: "Community member",
    org: "Host community, Western Region",
  },
  {
    quote:
      "Working with CorpNation Foundation gives us a steady, clean stream of plastic that we can actually recycle into new products.",
    who: "Recycling partner",
    org: "Eco Employ Africa",
  },
];

export function Endorsements() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <SectionHeading center eyebrow="Social endorsements" title="What our community says" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {endorsements.map((e) => (
            <li key={e.who} className="flex flex-col gap-6 rounded-xl bg-background p-8">
              <Quote className="size-6 text-primary" aria-hidden="true" />
              <blockquote className="flex-1 leading-relaxed">{e.quote}</blockquote>
              <p className="text-sm">
                <span className="font-semibold">{e.who}</span>
                <span className="block text-muted-foreground">{e.org}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-xl font-heading text-3xl font-bold leading-tight text-balance">
          Every bottle recovered is a step toward a cleaner Ghana.
        </h2>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={donateUrl} target="_blank" rel="noopener noreferrer" variant="light">
            Donate Now
          </ButtonLink>
          <ButtonLink href="/get-involved#volunteer" variant="ghost-light">
            Volunteer
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
