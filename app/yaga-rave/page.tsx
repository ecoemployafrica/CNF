import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui";
import { InstagramIcon } from "@/components/social-icons";
import { socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yaga Rave",
  description: "Yaga Rave is the event arm of CorpNation Foundation, bringing young people together through music for a cleaner Ghana.",
};

const pillars = [
  { title: "Music with a mission", text: "Every event raises funds and awareness for plastic recovery and climate action." },
  { title: "Low-waste events", text: "Segregation bins, plastic collection and cleanup crews are part of every show." },
  { title: "Youth at the centre", text: "A stage for young Ghanaian talent, ambassadors and changemakers." },
];

export default function YagaRavePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <Image src="/images/yaga-rave.png" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink/70" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-28 md:py-40">
          <Eyebrow light>Event arm of CorpNation Foundation</Eyebrow>
          <h1 className="rise font-heading text-5xl font-extrabold uppercase tracking-tight md:text-8xl">Yaga Rave</h1>
          <p className="rise max-w-xl text-lg leading-relaxed text-ink-foreground/80 [animation-delay:120ms]">
            Nights of music, culture and community that power a cleaner Ghana.
          </p>
          <a
            href={socials.yagaInstagram}
            target="_blank"
            rel="noopener noreferrer"
            className="rise inline-flex items-center gap-2 self-start rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground [animation-delay:200ms] hover:bg-primary/90"
          >
            <InstagramIcon className="size-4" /> Follow @yagarave_official <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <ul className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <li key={p.title} className="flex flex-col gap-3 rounded-xl border border-border p-8">
              <h2 className="font-heading text-xl font-bold">{p.title}</h2>
              <p className="leading-relaxed text-muted-foreground">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
