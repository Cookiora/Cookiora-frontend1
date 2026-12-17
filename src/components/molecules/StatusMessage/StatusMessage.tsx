import type { ReactNode } from "react";

type StatusMessageProps = {
  code?: string;
  title: string;
  description: string;
  children: ReactNode;
};

/** Full-page message used by the 404 and error screens. */
export function StatusMessage({ code, title, description, children }: StatusMessageProps) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        {code && (
          <p className="mb-4 font-display text-7xl text-primary" aria-hidden="true">
            {code}
          </p>
        )}
        <h1 className="font-display text-3xl text-foreground">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">{children}</div>
      </div>
    </main>
  );
}
