"use client";

import { MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { PillButton } from "@/components/atoms";
import { SITE } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <PillButton
      type="button"
      tone="outline"
      onClick={() =>
        toast(
          `WhatsApp isn’t connected yet. Message ${SITE.instagramHandle} on Instagram instead.`,
        )
      }
      className="fixed right-5 bottom-5 z-30 bg-butter px-4 font-black text-cocoa sticker-shadow sm:right-7 sm:bottom-7"
      aria-label={`WhatsApp ${SITE.name} (coming soon)`}
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">WhatsApp us</span>
    </PillButton>
  );
}
