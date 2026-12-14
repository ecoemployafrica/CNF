import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { ButtonLink, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Member Login",
  description: "Member portal for CorpNation Foundation volunteers, donors and partners.",
};

export default function LoginPage() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center gap-6 px-5 py-28 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-muted text-primary">
        <Lock className="size-6" aria-hidden="true" />
      </span>
      <Eyebrow>Member portal</Eyebrow>
      <h1 className="font-heading text-3xl font-bold text-balance md:text-4xl">The member portal is coming soon</h1>
      <p className="leading-relaxed text-muted-foreground">
        Volunteers, donors and partners will soon be able to sign in to track their impact. In the meantime, reach out
        and we&apos;ll keep you updated.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <ButtonLink href="/get-involved#volunteer">Become a Volunteer</ButtonLink>
        <ButtonLink href="/contact" variant="outline">
          Contact Us
        </ButtonLink>
      </div>
    </section>
  );
}
