import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui";
import { ContactForm } from "@/components/forms/contact-form";
import { contact } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with CorpNation Foundation about partnerships, volunteering or media.",
};

export default function ContactPage() {
  const items = [
    { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { Icon: Phone, label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { Icon: MapPin, label: "Office", value: contact.address },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's work together"
        description="Partnerships, school clubs, media enquiries or a community cleanup in your area. We'd love to hear from you."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-3">
        <ul className="flex flex-col gap-6">
          {items.map(({ Icon, label, value, href }) => (
            <li key={label} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-muted-foreground">{label}</span>
                {href ? (
                  <a href={href} className="font-medium hover:text-primary">
                    {value}
                  </a>
                ) : (
                  <span className="font-medium">{value}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-border p-6 md:p-10 lg:col-span-2">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
