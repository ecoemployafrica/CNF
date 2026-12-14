"use client";

import { openMail } from "@/lib/mailto";
import { Button } from "@/components/ui";
import { Field, Select, TextArea } from "@/components/forms/field";

export function VolunteerForm() {
  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const get = (k: string) => String(d.get(k) ?? "");
        openMail("Volunteer sign-up", {
          Name: get("v-name"),
          Email: get("v-email"),
          Phone: get("v-phone"),
          Region: get("v-region"),
          Interest: get("v-interest"),
          "About me": get("v-about"),
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="v-name" required autoComplete="name" />
        <Field label="Email" id="v-email" type="email" required autoComplete="email" />
        <Field label="Phone" id="v-phone" type="tel" autoComplete="tel" />
        <Select
          label="Region"
          id="v-region"
          options={["Greater Accra", "Ashanti", "Western", "Central", "Volta", "Northern", "Other"]}
        />
      </div>
      <Select
        label="I'd like to help with"
        id="v-interest"
        options={["Community cleanups", "Plastic collection & sorting", "Tree planting", "School environmental clubs", "Yaga Rave events"]}
      />
      <TextArea label="Tell us a little about yourself" id="v-about" rows={4} maxLength={1500} />
      <Button type="submit" variant="outline" className="self-start px-8">
        Sign Up to Volunteer
      </Button>
    </form>
  );
}
