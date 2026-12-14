"use client";

import { openMail } from "@/lib/mailto";
import { Button } from "@/components/ui";
import { Field, TextArea } from "@/components/forms/field";

export function ContactForm() {
  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const get = (k: string) => String(d.get(k) ?? "");
        openMail(get("subject") || "Website enquiry", {
          Name: get("name"),
          Email: get("email"),
          Message: get("message"),
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" required autoComplete="name" maxLength={100} />
        <Field label="Email" id="email" type="email" required autoComplete="email" />
      </div>
      <Field label="Subject" id="subject" required maxLength={150} />
      <TextArea label="Message" id="message" required maxLength={3000} />
      <Button type="submit" className="self-start px-8">
        Submit
      </Button>
      <p className="text-xs text-muted-foreground">Submitting opens your email app with your message ready to send.</p>
    </form>
  );
}
