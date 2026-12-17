"use client";

import { useEffect } from "react";
import Link from "next/link";
import { PillButton, StatusMessage } from "@/components";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusMessage
      title="This page didn’t load"
      description="Something went wrong on our end. You can try refreshing or head back home."
    >
      <PillButton type="button" onClick={() => retry()}>
        Try again
      </PillButton>
      <PillButton asChild tone="outline">
        <Link href="/">Go home</Link>
      </PillButton>
    </StatusMessage>
  );
}
