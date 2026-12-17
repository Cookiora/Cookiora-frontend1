# CLAUDE.md

This file provides strict architectural rules, UI conventions, and workflow guidelines for Claude Code when working in this Next.js repository.

---

## 1. Commands & Verification
Before writing code or installing dependencies, always inspect `package.json` and `components.json` to respect installed package versions (e.g., Next.js 15/16+, React 19, Tailwind CSS v3 vs. v4) and path aliases.

- **Dev server:** `npm run dev`
- **Build check:** `npm run build`
- **Type check:** `npx tsc --noEmit`
- **Lint check:** `npm run lint`
- **Add shadcn/ui component:** `npx shadcn@latest add <component-name>`

**Mandatory Verification:** After creating or modifying multiple files, run `npx tsc --noEmit` and `npm run lint` to verify there are no TypeScript, barrel-export, or Server/Client boundary errors.

---

## 2. UI, Styling & shadcn/ui Rules
- **shadcn/ui First:** Always check if a component exists in **shadcn/ui** before creating anything custom.
  1. If a shadcn/ui component fits, install it (`npx shadcn@latest add <name>`) and use it directly.
  2. If a custom UI element is needed, compose it using existing shadcn/ui primitives (`Button`, `Card`, `Dialog`, `Input`, `Popover`, etc.) whenever possible.
  3. Only write raw custom UI from scratch when no shadcn/ui primitive covers the requirement.
- **Strict Theme Adherence:** Always use the existing theme tokens and CSS variables configured in `globals.css` / Tailwind config (e.g., `bg-background`, `text-foreground`, `bg-primary`, `text-primary-foreground`, `bg-muted`, `text-muted-foreground`, `border-border`).
- **No Hardcoded Colors:** Never use arbitrary hex codes (`#123456`) or raw Tailwind color palettes (`bg-blue-500`, `text-gray-700`) unless explicitly requested.

---

## 3. Atomic Component Architecture & Barrel Exports
All custom UI components must reside under `src/components/` using **Atomic Design** (`atoms`, `molecules`, `organisms`) with strict nested barrel exports (`index.ts`).

### Required Directory Structure
```text
src/components/
├── ui/                         # Raw shadcn/ui components (managed by shadcn CLI)
├── atoms/
│   ├── <ComponentName>/
│   │   ├── <ComponentName>.tsx
│   │   └── index.ts            # export * from './<ComponentName>';
│   └── index.ts                # Re-exports all atoms
├── molecules/
│   ├── <ComponentName>/
│   │   ├── <ComponentName>.tsx
│   │   └── index.ts            # export * from './<ComponentName>';
│   └── index.ts                # Re-exports all molecules
├── organisms/
│   ├── <ComponentName>/
│   │   ├── <ComponentName>.tsx
│   │   └── index.ts            # export * from './<ComponentName>';
│   └── index.ts                # Re-exports all organisms
└── index.ts                    # Master barrel file exporting atoms, molecules, & organisms
```

### Component & Import Rules
1. **Component Folder Rule:** Every component must have its own PascalCase folder containing `<ComponentName>.tsx` and an `index.ts` exporting it.
2. **Layer Barrel Rule:** Every atomic folder (`atoms/`, `molecules/`, `organisms/`) must have an `index.ts` re-exporting all its components up to `src/components/index.ts`.
3. **Consumer Barrel Import Rule:** Pages, layouts, and external files **must** import components via the top-level `@/components` barrel file:
   - ✅ **DO:** `import { Navbar, SearchBar, PrimaryButton } from '@/components';`
   - ❌ **DON'T:** `import { Navbar } from '@/components/organisms/Navbar/Navbar';`

---

## 4. Next.js 15/16+ & App Router Rules
- **App Router Only:** Strictly use `src/app/`. Never use `pages/` router patterns (`getServerSideProps`, `getStaticProps`).
- **Await Dynamic Request APIs (Critical):** `params`, `searchParams`, `cookies()`, `headers()`, and `draftMode()` are Promises. Always `await` them before accessing properties:
  ```tsx
  export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    // ...
  }
  ```
- **Explicit Caching:** `fetch()` is uncached by default. Explicitly specify caching (`cache: 'force-cache'`, `next: { revalidate: 3600 }`) or `'use cache'` when caching is desired.
- **Built-in Next.js Components:** Use `next/image` (with explicit `width`/`height` or `fill`), `next/link` for internal routes, and `next/font` for fonts.
- **Resilience Files:** Pair async data routes with `loading.tsx` (or `<Suspense>`) and `error.tsx` (`'use client'`).

---

## 5. Server vs. Client Boundaries
- **Server-First Default:** Keep `page.tsx`, `layout.tsx`, and data-fetching components as **React Server Components (RSC)** by default.
- **Push `'use client'` Down:** Only add `'use client'` to small, interactive leaf components (typically atoms or specific molecules) that require browser APIs, event handlers (`onClick`, `onChange`), or hooks (`useState`, `useEffect`).
- **Barrel Export Safety with RSC:** Keep `'use client'` strictly at the top of the specific client component files (`<ComponentName>.tsx`), never inside `index.ts` barrel files, so server components can safely import server-compatible components from `@/components`.
- **Protect Server Secrets:** Never import server-only modules, database clients, or non-`NEXT_PUBLIC_` environment variables into Client Components.

---

## 6. Data Fetching, Mutations & Security
- **Server-Side Fetching:** Query databases or services directly in Server Components instead of creating redundant `/api` routes just for internal UI data.
- **Server Actions:** Use `'use server'` functions for all form submissions and data mutations.
- **Validation & Revalidation:** Validate every Server Action input on the server using **Zod** before mutating data, and trigger `revalidatePath()` or `revalidateTag()` afterward.
- **Action-Level Auth:** Never rely solely on `middleware.ts` for security. Always verify user authentication and authorization inside every Server Action and Route Handler.
- **Strict TypeScript:** Never use `any`. Reuse inferred types from Zod schemas or database schemas across server and client layers.
