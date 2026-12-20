"use client";

import type { MouseEvent, ReactNode } from "react";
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
  function openCategory(event: MouseEvent<HTMLAnchorElement>) {
    window.dispatchEvent(new CustomEvent<CategoryId>(MENU_CATEGORY_EVENT, { detail: category }));

    // On the home page, scroll ourselves: a Next.js Link to the hash the URL
    // already has (e.g. after using the "Menu" nav link) doesn't scroll at all.
    const menu = document.getElementById("menu");
    if (!menu) return; // Elsewhere, let the link navigate to /#menu.
    event.preventDefault();
    menu.scrollIntoView(); // Follows the page's CSS smooth/reduced-motion scrolling.
    if (window.location.hash !== "#menu") window.history.pushState(null, "", "#menu");
  }

  return (
    <PillButton asChild scale="xl" className={cn("shadow-pink", className)}>
      <Link href="/#menu" onClick={openCategory}>
        {children}
      </Link>
    </PillButton>
  );
}
