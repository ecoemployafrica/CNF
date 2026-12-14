import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, SectionHeading } from "@/components/ui";
import { CtaBand, Partners } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about CorpNation Foundation, our mission, values and the 4R+ Climate Project.",
};

const values = [
  { title: "Reduce", text: "Cutting plastic use at the source in homes, schools and businesses." },
  { title: "Reuse", text: "Giving materials a second life before they become waste." },
  { title: "Recycle", text: "Routing segregated plastic to trusted recycling partners." },
  { title: "Recover", text: "Recovering value from waste and returning it to communities." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Caring for society, one community at a time"
        description="CorpNation Foundation is an environmental conservation NGO and the social impact arm of CorpNation Holdings, working across Ghana to tackle plastic pollution and climate change."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:py-28 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6">
          <SectionHeading eyebrow="Our mission" title="Make plastic waste work for people, not against them" />
          <p className="leading-relaxed text-muted-foreground">
            Burning and dumping plastic pollutes the air, chokes drains and damages our coastline. Our 4R+ Climate
            Project changes that by helping communities segregate waste at source, connecting them to collection and
            recycling partners, and paying them for the plastic they recover.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            In 2024 alone, the project kept 34 tons of plastic out of the environment, prevented an estimated 94 tons
            of CO{"\u2082"} emissions, and paid GH{"\u20B5"}70,000 directly to community members.
          </p>
        </div>
        <Image
          src="/images/ambassador.png"
          alt="A 4R+ Climate Project ambassador speaking to a community"
          width={1200}
          height={900}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      </section>

      <section className="bg-muted">
        <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <SectionHeading eyebrow="The 4R+ approach" title="Four principles, plus a community at the centre" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <li key={v.title} className="flex flex-col gap-3 rounded-xl bg-background p-6">
                <h3 className="font-heading text-2xl font-bold text-primary">{v.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Partners />
      <CtaBand />
    </>
  );
}
