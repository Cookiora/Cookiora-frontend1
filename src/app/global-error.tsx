"use client";

import { useEffect } from "react";
import { PillButton, StatusMessage } from "@/components";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

/** Shown only when the root layout itself fails, so it has to render its own document. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en" className={`${fontVariables} antialiased`}>
      <body>
        <title>This page didn’t load | Cookiora</title>
        <StatusMessage
          title="This page didn’t load"
          description="Something went wrong on our end. Please try again in a moment."
        >
          <PillButton type="button" onClick={() => retry()}>
            Try again
          </PillButton>
        </StatusMessage>
      </body>
    </html>
  );
}
