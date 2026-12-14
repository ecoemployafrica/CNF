import type { Metadata } from "next";
import { PageHero, SectionHeading } from "@/components/ui";
import { DonateForm } from "@/components/forms/donate-form";
import { VolunteerForm } from "@/components/forms/volunteer-form";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Donate or volunteer with CorpNation Foundation and help keep plastic out of Ghana's environment.",
};

export default function GetInvolvedPage() {
  return (
    <>
      <PageHero
        eyebrow="Get involved"
        title="Give, volunteer, or both"
        description="Donations fund collection, school clubs and community payments. Volunteers make every cleanup and event possible."
      />
      <section id="donate" className="mx-auto grid max-w-6xl scroll-mt-24 gap-10 px-5 py-20 lg:grid-cols-2">
        <SectionHeading
          eyebrow="Donate"
          title="Fund the 4R+ Climate Project"
          description="$10 helps equip a cleanup volunteer. $50 supports a school environmental club. $100 helps pay a community for the plastic it recovers."
        />
        <div className="rounded-xl border border-border p-6 md:p-10">
          <DonateForm />
        </div>
      </section>
      <section id="volunteer" className="scroll-mt-24 bg-muted">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Volunteer"
            title="Join our cause"
            description="Help at cleanups, collection points, school clubs or Yaga Rave events. Tell us where you are and what you'd like to do."
          />
          <div className="rounded-xl bg-background p-6 md:p-10">
            <VolunteerForm />
          </div>
        </div>
      </section>
    </>
  );
}
