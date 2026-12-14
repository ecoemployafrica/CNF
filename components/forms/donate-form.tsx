"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { donateMessageUrl } from "@/lib/site";
import { Button } from "@/components/ui";
import { Field } from "@/components/forms/field";

const presets = [10, 50, 100];

export function DonateForm() {
  const [amount, setAmount] = useState<number | "custom">(50);
  const [custom, setCustom] = useState("");

  return (
    <form
      className="flex flex-col gap-6"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const value = amount === "custom" ? custom : String(amount);
        const message = [
          "Hello CorpNation Foundation, I would like to donate.",
          `Amount: $${value}`,
          `Name: ${String(d.get("donor-name") ?? "")}`,
          `Email: ${String(d.get("donor-email") ?? "")}`,
        ].join("\n");
        window.open(donateMessageUrl(message), "_blank", "noopener,noreferrer");
      }}
    >
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">Choose an amount (USD)</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {presets.map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={amount === p}
              onClick={() => setAmount(p)}
              className={`rounded-full border-2 px-4 py-3 font-heading text-lg font-bold transition-colors ${
                amount === p ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
              }`}
            >
              ${p}
            </button>
          ))}
          <button
            type="button"
            aria-pressed={amount === "custom"}
            onClick={() => setAmount("custom")}
            className={`rounded-full border-2 px-4 py-3 font-heading text-lg font-bold transition-colors ${
              amount === "custom" ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-primary"
            }`}
          >
            Custom
          </button>
        </div>
      </fieldset>
      {amount === "custom" ? (
        <Field
          label="Custom amount (USD)"
          id="custom-amount"
          type="number"
          min={1}
          max={100000}
          step={1}
          required
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
        />
      ) : null}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" id="donor-name" required autoComplete="name" />
        <Field label="Email" id="donor-email" type="email" required autoComplete="email" />
      </div>
      <Button type="submit" className="px-10 py-4 text-base sm:self-start">
        <Heart className="size-5" /> Donate Now
      </Button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        This opens WhatsApp with your pledge details so our team can share secure payment details (Mobile Money or
        bank transfer).
      </p>
    </form>
  );
}
