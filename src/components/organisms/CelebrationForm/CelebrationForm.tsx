"use client";

import { useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { PillButton } from "@/components/atoms";
import { FormField, fieldControlClassName } from "@/components/molecules";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const OCCASIONS = ["Birthday", "Wedding", "Engagement", "Office celebration", "Just because"];

const TREATS = [
  "an assorted brownie box",
  "loaded cookies",
  "a savoury pastry selection",
  "a mix of sweet and savoury treats",
  "custom celebration treats",
];

export function CelebrationForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  // Next.js keeps visited pages mounted but hidden, so start fresh on the next visit.
  useLayoutEffect(() => {
    const form = formRef.current;
    return () => {
      form?.reset();
      setSummary("");
      setCopied(false);
    };
  }, []);

  function createEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: string) => String(data.get(field) ?? "").trim();
    const note = read("note");

    setSummary(
      `Hi Cookiora! I’m ${read("name")}. I’m planning a ${read("occasion")} on ${read("date")} for about ${read("guests")} guests. I’m interested in ${read("treats")}.${note ? ` A little more about it: ${note}` : ""} Could you help me plan the treats?`,
    );
    setCopied(false);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success("Enquiry copied — ready for Instagram");
    } catch {
      toast.error("Couldn’t copy that. Please select the text and copy it yourself.");
    }
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={createEnquiry}
        className="mt-8 grid gap-4 rounded-[2rem] border border-border bg-card p-6 soft-shadow sm:grid-cols-2"
      >
        <FormField label="Your name" htmlFor="celebration-name">
          <Input
            id="celebration-name"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldControlClassName}
          />
        </FormField>
        <FormField label="Occasion" htmlFor="celebration-occasion">
          <NativeSelect
            id="celebration-occasion"
            name="occasion"
            required
            defaultValue=""
            className={fieldControlClassName}
          >
            <NativeSelectOption value="" disabled>
              Choose one
            </NativeSelectOption>
            {OCCASIONS.map((occasion) => (
              <NativeSelectOption key={occasion}>{occasion}</NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
        <FormField label="Celebration date" htmlFor="celebration-date">
          <Input
            id="celebration-date"
            name="date"
            type="date"
            required
            className={fieldControlClassName}
          />
        </FormField>
        <FormField label="Number of guests" htmlFor="celebration-guests">
          <Input
            id="celebration-guests"
            name="guests"
            type="number"
            min="1"
            required
            placeholder="20"
            className={fieldControlClassName}
          />
        </FormField>
        <FormField
          label="What are you craving?"
          htmlFor="celebration-treats"
          className="sm:col-span-2"
        >
          <NativeSelect
            id="celebration-treats"
            name="treats"
            required
            defaultValue=""
            className={fieldControlClassName}
          >
            <NativeSelectOption value="" disabled>
              Pick a treat selection
            </NativeSelectOption>
            {TREATS.map((treat) => (
              <NativeSelectOption key={treat}>{treat}</NativeSelectOption>
            ))}
          </NativeSelect>
        </FormField>
        <FormField
          label="Anything else?"
          htmlFor="celebration-note"
          optional
          className="sm:col-span-2"
        >
          <Textarea
            id="celebration-note"
            name="note"
            rows={3}
            placeholder="Colours, flavours, budget or a fun idea…"
            className={cn(fieldControlClassName, "min-h-24 resize-none")}
          />
        </FormField>
        <PillButton type="submit" scale="lg" className="sm:col-span-2">
          Create my enquiry
        </PillButton>
      </form>

      {summary && (
        <div className="mt-5 rounded-2xl border-2 border-primary bg-background p-5 motion-safe:animate-hero">
          <p className="text-sm leading-relaxed break-words">{summary}</p>
          <p className="mt-3 text-xs text-muted-foreground">
            Nothing is sent automatically. Copy this note and send it to {SITE.instagramHandle} on
            Instagram.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <PillButton type="button" tone="dark" scale="sm" onClick={copySummary}>
              {copied ? <Check /> : <Copy />} {copied ? "Copied" : "Copy enquiry"}
            </PillButton>
            <PillButton asChild tone="outline" scale="sm" className="border bg-transparent">
              <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
                Open Instagram <ArrowUpRight />
              </a>
            </PillButton>
          </div>
        </div>
      )}
    </>
  );
}
