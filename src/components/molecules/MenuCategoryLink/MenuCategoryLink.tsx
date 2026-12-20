"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { PillButton } from "@/components/atoms";
import { MENU_CATEGORY_EVENT, type CategoryId } from "@/lib/menu";
import { cn } from "@/lib/utils";

type MenuCategoryLinkProps = {
  category: CategoryId;
  children: ReactNode;
  className?: string;
};

/** Scrolls to the menu and opens it on the given category tab. */
export function MenuCategoryLink({ category, children, className }: MenuCategoryLinkProps) {
  return (
    <PillButton asChild scale="xl" className={cn("shadow-pink", className)}>
      <Link
        href="/#menu"
        onClick={() =>
          window.dispatchEvent(new CustomEvent<CategoryId>(MENU_CATEGORY_EVENT, { detail: category }))
        }
      >
        {children}
      </Link>
    </PillButton>
  );
}
